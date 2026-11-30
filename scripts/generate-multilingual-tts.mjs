#!/usr/bin/env node
/**
 * Multilingual Arabic + English Voiceover Pipeline
 * =================================================
 * Generates natural bilingual voiceover audio where:
 *   - Arabic runs are spoken by an Arabic neural voice
 *   - English words & technical terms (React, Next.js, TypeScript, RAG, LLM, API, AI)
 *     are spoken by an English neural voice (never Arabic phonetics)
 *   - Leading/trailing TTS padding is trimmed via ffmpeg silencedetect + atrim
 *   - Controlled pauses are inserted at punctuation
 *   - Segments are concatenated in exact order with matched sample rate & loudness
 *   - Optional timing JSON is exported for frame-accurate subtitle synchronization
 *
 * Modular Providers:
 *   --provider edge   (default, free via python edge-tts)
 *   --provider azure  (uses AZURE_TTS_KEY + multi-voice SSML when configured in .env)
 *
 * Usage:
 *   node scripts/generate-multilingual-tts.mjs --text "تعلّم React و Next.js مع الذكاء الاصطناعي." --out public/audio/test.mp3
 *   node scripts/generate-multilingual-tts.mjs --file script.txt --out public/audio/vo.mp3 --timing public/audio/vo.timing.json
 *   node scripts/generate-multilingual-tts.mjs --segments segments.json --out public/audio/vo.mp3
 */

import { spawnSync } from "child_process";
import {
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  unlinkSync,
  writeFileSync,
} from "fs";
import { dirname, join, resolve } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, "..");

// Load .env if present (credentials stay server-side only)
try {
  const envPath = join(PROJECT_ROOT, ".env");
  if (existsSync(envPath)) {
    const env = readFileSync(envPath, "utf8");
    for (const line of env.split("\n")) {
      const [key, ...rest] = line.split("=");
      if (key && rest.length && !key.trim().startsWith("#")) {
        process.env[key.trim()] = rest.join("=").trim().replace(/^["']|["']$/g, "");
      }
    }
  }
} catch {
  // Optional .env
}

// ─── Voice & Pacing Config ───────────────────────────────────────────────────

const VOICE_PRESETS = {
  ar: "ar-SA-HamedNeural",
  "ar-eg": "ar-EG-ShakirNeural",
  "ar-female": "ar-SA-ZariyahNeural",
  "ar-eg-female": "ar-EG-SalmaNeural",
  en: "en-US-AndrewNeural",
  "en-guy": "en-US-GuyNeural",
  "en-uk": "en-GB-RyanNeural",
  "en-female": "en-US-AvaNeural",
};

const SPEECH_RATES = {
  ar: "+0%",
  en: "-2%",
};

const PAUSE_MS = {
  switch: 25,    // subtle breath when switching languages
  comma: 180,    // pause after Arabic/English comma
  sentence: 340, // pause after period / question / exclamation
};

// Common Arabic-phonetic-avoidance lexicon: ensure standalone tech acronyms
// or dotted names stay crisp in English voice.
// Extended by loading pronunciation-dict.json from the scripts folder.
const BASE_TECH_TERM_MAP = {
  "Next.js": "Next JS",
  "Node.js": "Node JS",
  "Vue.js": "Vue JS",
  "Nuxt.js": "Nuxt JS",
  "React.js": "React JS",
  "RAG": "R A G",
};

// Load external pronunciation dictionary (non-fatal if missing)
let EXTERNAL_DICT = {};
try {
  const dictPath = join(__dirname, "pronunciation-dict.json");
  if (existsSync(dictPath)) {
    EXTERNAL_DICT = JSON.parse(readFileSync(dictPath, "utf8"));
  }
} catch {
  // Dictionary is optional
}

const TECH_TERM_SPOKEN_MAP = { ...BASE_TECH_TERM_MAP, ...EXTERNAL_DICT };

// ─── CLI Args ────────────────────────────────────────────────────────────────

function parseArgs() {
  const args = process.argv.slice(2);
  const opts = {
    text: null,
    file: null,
    segments: null,
    out: "public/audio/vo-multilingual.mp3",
    timing: null,
    provider: process.env.TTS_PROVIDER || "edge",
    arVoice: "ar",
    enVoice: "en",
    arRate: SPEECH_RATES.ar,
    enRate: SPEECH_RATES.en,
    fps: 30,
    dryRun: false,
    expandAcronyms: false,
  };

  for (let i = 0; i < args.length; i++) {
    const a = args[i];
    switch (a) {
      case "--text": opts.text = args[++i]; break;
      case "--file": opts.file = args[++i]; break;
      case "--segments": opts.segments = args[++i]; break;
      case "--out": opts.out = args[++i]; break;
      case "--timing": opts.timing = args[++i]; break;
      case "--provider": opts.provider = args[++i]; break;
      case "--ar-voice": opts.arVoice = args[++i]; break;
      case "--en-voice": opts.enVoice = args[++i]; break;
      case "--ar-rate": opts.arRate = args[++i]; break;
      case "--en-rate": opts.enRate = args[++i]; break;
      case "--fps": opts.fps = Number(args[++i]) || 30; break;
      case "--female":
        opts.arVoice = "ar-female";
        opts.enVoice = "en-female";
        break;
      case "--dry-run": opts.dryRun = true; break;
    }
  }
  return opts;
}

// ─── Language Detection & Punctuation Segmentation ───────────────────────────

/**
 * Splits text into ordered spoken segments ({ text, lang, pauseAfterMs }).
 * Preserves dotted/technical tokens (e.g. Next.js, Node.js, C++, GPT-4o)
 * and splits cleanly on sentence/clause punctuation for natural pacing.
 */
export function segmentMultilingualText(inputText) {
  const normalized = inputText
    .replace(/\u200f|\u200e/g, "")
    .replace(/[•·]/g, "، ")
    .replace(/\s+/g, " ")
    .trim();

  if (!normalized) return [];

  // Step 1: Split into clause chunks at major punctuation while retaining delimiter
  const rawTokens = normalized.split(/\s+/);
  const segments = [];

  let currentLang = null;
  let buffer = [];

  const flush = (pauseAfterMs = 0) => {
    const joined = buffer.join(" ").trim();
    buffer = [];
    if (!joined) return;
    // Strip trailing punctuation-only artifacts if we already captured pause
    const cleanText = joined.replace(/^[،,;:.!?؟]+|[،,;:.!?؟]+$/g, "").trim();
    if (!cleanText) return;
    segments.push({
      text: cleanText,
      lang: currentLang || "ar",
      pauseAfterMs,
    });
  };

  for (const rawWord of rawTokens) {
    // Check trailing punctuation (but NOT inside "Next.js" or "v2.0")
    const trailingMatch = rawWord.match(/^(.+?)([،,؛;:.!?؟]+)$/);
    let coreWord = rawWord;
    let trailingPunct = "";

    // Don't strip trailing period if it's part of an abbreviation with internal dots unless sentence end
    if (trailingMatch) {
      coreWord = trailingMatch[1];
      trailingPunct = trailingMatch[2];
    }

    const hasArabic = /[\u0600-\u06FF]/.test(coreWord);
    const hasLatin = /[a-zA-Z]/.test(coreWord);

    // Handle edge case like "الـRAG" or "للـAPI" (Arabic prefix attached to English term)
    const arPrefixEnMatch = coreWord.match(/^([\u0600-\u06FF]+[-ـ]?)([a-zA-Z][a-zA-Z0-9._+-]*)$/);
    if (arPrefixEnMatch) {
      const [, arPart, enPart] = arPrefixEnMatch;
      if (currentLang && currentLang !== "ar") flush(PAUSE_MS.switch);
      currentLang = "ar";
      // Strip tatweel if "الـ"
      const cleanAr = arPart.replace(/ـ$/, "");
      if (cleanAr) buffer.push(cleanAr);
      flush(PAUSE_MS.switch);
      currentLang = "en";
      buffer.push(enPart);
    } else {
      let wordLang = currentLang || "ar";
      if (hasArabic && !hasLatin) {
        wordLang = "ar";
      } else if (hasLatin && !hasArabic) {
        wordLang = "en";
      } else if (hasArabic && hasLatin) {
        wordLang = "ar";
      }

      if (currentLang && wordLang !== currentLang && buffer.length > 0) {
        flush(PAUSE_MS.switch);
      }
      currentLang = wordLang;
      buffer.push(coreWord);
    }

    if (trailingPunct) {
      const isSentenceEnd = /[.!?؟]/.test(trailingPunct);
      const isComma = /[،,؛;]/.test(trailingPunct);
      const pause = isSentenceEnd ? PAUSE_MS.sentence : isComma ? PAUSE_MS.comma : 0;
      flush(pause);
    }
  }

  flush(0);
  return segments;
}

function resolveSpokenText(text, lang) {
  if (lang !== "en") return text;
  // Smoothly pronounce common ".js" framework names in English TTS
  return text.replace(/\b(Next|Node|Vue|Nuxt|React|Express|Nest)\.js\b/gi, "$1 JS");
}

// ─── Binary Discovery (Python & Bundled FFmpeg) ───────────────────────────────

function findPython() {
  for (const cmd of ["python", "python3", "py"]) {
    const res = spawnSync(cmd, ["--version"], { encoding: "utf8", stdio: "pipe" });
    if (res.status === 0) return cmd;
  }
  throw new Error("Python 3 not found in PATH.");
}

function findFfmpeg() {
  // Check Remotion's bundled compositor ffmpeg
  const remotionDir = join(PROJECT_ROOT, "node_modules", "@remotion");
  if (existsSync(remotionDir)) {
    for (const entry of readdirSync(remotionDir)) {
      if (entry.startsWith("compositor-")) {
        const candidateWin = join(remotionDir, entry, "ffmpeg.exe");
        const candidatePosix = join(remotionDir, entry, "ffmpeg");
        if (existsSync(candidateWin)) return candidateWin;
        if (existsSync(candidatePosix)) return candidatePosix;
      }
    }
  }

  const res = spawnSync("ffmpeg", ["-version"], { encoding: "utf8", stdio: "pipe" });
  if (res.status === 0) return "ffmpeg";

  throw new Error("ffmpeg binary not found in @remotion/compositor-* or PATH.");
}

// ─── Provider 1: Edge Neural TTS (Free, no key required) ──────────────────────

function generateEdgeSegmentsBatch(items, python) {
  // Run a single Python process with asyncio to synthesize all segments cleanly
  const scriptContent = `
import asyncio
import json
import sys
import edge_tts

async def synth_one(item):
    last_err = None
    for attempt in range(4):
        try:
            comm = edge_tts.Communicate(
                text=item["spokenText"],
                voice=item["voice"],
                rate=item["rate"],
            )
            await comm.save(item["rawPath"])
            return
        except Exception as exc:
            last_err = exc
            await asyncio.sleep(0.8 * (attempt + 1))
    raise last_err

async def main():
    items = json.loads(open(sys.argv[1], encoding="utf-8").read())
    for idx, item in enumerate(items):
        await synth_one(item)
        if idx < len(items) - 1:
            await asyncio.sleep(0.15)

asyncio.run(main())
`;
  const manifestPath = items[0].rawPath + ".manifest.json";
  const pyPath = items[0].rawPath + ".batch.py";
  writeFileSync(manifestPath, JSON.stringify(items, null, 2), "utf8");
  writeFileSync(pyPath, scriptContent, "utf8");

  try {
    const res = spawnSync(python, [pyPath, manifestPath], {
      encoding: "utf8",
      stdio: ["ignore", "pipe", "pipe"],
      timeout: 120000,
    });
    if (res.status !== 0) {
      throw new Error(`edge-tts batch failed:\n${res.stderr || res.stdout}`);
    }
  } finally {
    try { unlinkSync(manifestPath); } catch {}
    try { unlinkSync(pyPath); } catch {}
  }
}

// ─── Provider 2: Azure Neural TTS (Multi-Voice SSML, when AZURE_TTS_KEY set) ─

function buildAzureMultilingualSSML(segments, arVoice, enVoice, arRate, enRate) {
  const escapeXml = (s) =>
    s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");

  const voiceBlocks = segments.map((seg) => {
    const voice = seg.lang === "en" ? enVoice : arVoice;
    const rate = seg.lang === "en" ? enRate : arRate;
    const xmlLang = seg.lang === "en" ? "en-US" : "ar-SA";
    const spoken = escapeXml(resolveSpokenText(seg.text, seg.lang));
    const pauseTag = seg.pauseAfterMs > 0 ? `<break time="${seg.pauseAfterMs}ms"/>` : "";
    return `<voice xml:lang="${xmlLang}" name="${voice}"><prosody rate="${rate}">${spoken}</prosody>${pauseTag}</voice>`;
  });

  return `<speak version="1.0" xmlns="http://www.w3.org/2001/10/synthesis" xml:lang="ar-SA">${voiceBlocks.join("")}</speak>`;
}

async function generateAzureMultilingual(segments, arVoice, enVoice, arRate, enRate, outPath) {
  const key = process.env.AZURE_TTS_KEY;
  const region = process.env.AZURE_TTS_REGION || "eastus";
  if (!key) {
    throw new Error(
      "AZURE_TTS_KEY not set in .env or environment. Use --provider edge (free) or add AZURE_TTS_KEY to .env."
    );
  }

  const ssml = buildAzureMultilingualSSML(segments, arVoice, enVoice, arRate, enRate);
  const url = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": "audio-48khz-192kbitrate-mono-mp3",
      "User-Agent": "arabic-reels-multilingual-tts/1.0",
    },
    body: ssml,
  });

  if (!res.ok) {
    throw new Error(`Azure TTS error ${res.status}: ${await res.text()}`);
  }

  const buf = Buffer.from(await res.arrayBuffer());
  writeFileSync(outPath, buf);
}

// ─── Audio Processing (Silence Trimming, Pauses, Normalization) ──────────────

function detectSpeechBounds(ffmpeg, audioPath) {
  // Detect duration & silence intervals to trim leading/trailing dead air safely
  const res = spawnSync(
    ffmpeg,
    ["-i", audioPath, "-af", "silencedetect=noise=-42dB:d=0.04", "-f", "null", "-"],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );
  const log = res.stderr || "";

  const durMatch = log.match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/);
  const totalDur = durMatch
    ? Number(durMatch[1]) * 3600 + Number(durMatch[2]) * 60 + Number(durMatch[3])
    : 1.0;

  let trimStart = 0;
  let trimEnd = totalDur;

  // Find leading silence starting near 0
  const silences = [];
  const startRegex = /silence_start:\s*([\d.]+)/g;
  const endRegex = /silence_end:\s*([\d.]+)/g;
  const starts = [...log.matchAll(startRegex)].map((m) => Number(m[1]));
  const ends = [...log.matchAll(endRegex)].map((m) => Number(m[1]));

  for (let i = 0; i < starts.length; i++) {
    silences.push({ start: starts[i], end: ends[i] ?? totalDur });
  }

  // Keep a small 15ms safety margin so consonants are never clipped
  if (silences.length > 0 && silences[0].start < 0.05) {
    trimStart = Math.max(0, silences[0].end - 0.015);
  }
  const last = silences[silences.length - 1];
  if (last && totalDur - last.end < 0.05 && last.start > trimStart + 0.05) {
    trimEnd = Math.min(totalDur, last.start + 0.025);
  }

  return { totalDur, trimStart, trimEnd, clippedDur: Math.max(0.05, trimEnd - trimStart) };
}

function getAudioDurationSec(ffmpeg, audioPath) {
  const res = spawnSync(ffmpeg, ["-i", audioPath, "-f", "null", "-"], {
    encoding: "utf8",
    stdio: ["ignore", "pipe", "pipe"],
  });
  const m = (res.stderr || "").match(/Duration:\s*(\d+):(\d+):(\d+\.\d+)/);
  if (!m) return 0;
  return Number(m[1]) * 3600 + Number(m[2]) * 60 + Number(m[3]);
}

function assembleTrimmedAudio(ffmpeg, segmentMeta, outPath) {
  const inputs = [];
  const filterParts = [];
  const concatInputs = [];
  let inputIdx = 0;

  const segmentTimings = [];
  let cursorSec = 0;

  for (let i = 0; i < segmentMeta.length; i++) {
    const seg = segmentMeta[i];
    const bounds = detectSpeechBounds(ffmpeg, seg.rawPath);

    inputs.push("-i", seg.rawPath);
    // Trim leading/trailing dead air, resample uniformly to 48kHz stereo
    filterParts.push(
      `[${inputIdx}:a]atrim=start=${bounds.trimStart.toFixed(4)}:end=${bounds.trimEnd.toFixed(4)},asetpts=PTS-STARTPTS,aresample=48000,aformat=sample_fmts=fltp:channel_layouts=stereo[s${i}]`
    );
    concatInputs.push(`[s${i}]`);
    inputIdx++;

    const segStart = cursorSec;
    const segEnd = segStart + bounds.clippedDur;
    segmentTimings.push({
      text: seg.text,
      lang: seg.lang,
      startSec: Number(segStart.toFixed(3)),
      endSec: Number(segEnd.toFixed(3)),
    });
    cursorSec = segEnd;

    // Insert controlled silence pause if requested
    if (seg.pauseAfterMs > 0 && i < segmentMeta.length - 1) {
      const pauseSec = seg.pauseAfterMs / 1000;
      filterParts.push(
        `anullsrc=r=48000:cl=stereo,atrim=duration=${pauseSec.toFixed(4)}[p${i}]`
      );
      concatInputs.push(`[p${i}]`);
      cursorSec += pauseSec;
    }
  }

  const filterGraph =
    filterParts.join(";") +
    `;${concatInputs.join("")}concat=n=${concatInputs.length}:v=0:a=1[joined];[joined]loudnorm=I=-16:TP=-1.5:LRA=11[out]`;

  const res = spawnSync(
    ffmpeg,
    [
      "-y",
      ...inputs,
      "-filter_complex",
      filterGraph,
      "-map",
      "[out]",
      "-c:a",
      "libmp3lame",
      "-b:a",
      "192k",
      outPath,
    ],
    { encoding: "utf8", stdio: ["ignore", "pipe", "pipe"] },
  );

  if (res.status !== 0) {
    throw new Error(`ffmpeg assembly failed:\n${res.stderr}`);
  }

  return segmentTimings;
}

// ─── Main ────────────────────────────────────────────────────────────────────

async function main() {
  const opts = parseArgs();
  const outPath = resolve(PROJECT_ROOT, opts.out);
  mkdirSync(dirname(outPath), { recursive: true });

  let segments;
  if (opts.segments) {
    const raw = JSON.parse(readFileSync(resolve(PROJECT_ROOT, opts.segments), "utf8"));
    segments = raw.map((s) => ({
      text: s.text,
      lang: s.lang || (/[\u0600-\u06FF]/.test(s.text) ? "ar" : "en"),
      pauseAfterMs: s.pauseAfterMs ?? PAUSE_MS.switch,
    }));
  } else if (opts.file) {
    segments = segmentMultilingualText(readFileSync(resolve(PROJECT_ROOT, opts.file), "utf8"));
  } else if (opts.text) {
    segments = segmentMultilingualText(opts.text);
  } else {
    console.error("Error: provide --text, --file, or --segments");
    process.exit(1);
  }

  const arVoice = VOICE_PRESETS[opts.arVoice] || opts.arVoice;
  const enVoice = VOICE_PRESETS[opts.enVoice] || opts.enVoice;

  console.log(`\n🎙  Multilingual TTS Pipeline (provider=${opts.provider})`);
  console.log(`   Arabic voice:  ${arVoice} (rate=${opts.arRate})`);
  console.log(`   English voice: ${enVoice} (rate=${opts.enRate})`);
  console.log(`   Segments:      ${segments.length}\n`);

  segments.forEach((s, i) => {
    const v = s.lang === "en" ? enVoice : arVoice;
    const spoken = resolveSpokenText(s.text, s.lang);
    console.log(
      `  [${String(i + 1).padStart(2, "0")}] [${s.lang.toUpperCase()}] "${s.text}"` +
        (spoken !== s.text ? ` (spoken: "${spoken}")` : "") +
        ` -> ${v}` +
        (s.pauseAfterMs ? ` (+${s.pauseAfterMs}ms)` : ""),
    );
  });

  if (opts.dryRun) {
    console.log("\n[DRY RUN] Exiting before synthesis.");
    return;
  }

  let segmentTimings = [];

  if (opts.provider === "azure") {
    await generateAzureMultilingual(segments, arVoice, enVoice, opts.arRate, opts.enRate, outPath);
  } else if (opts.provider === "edge") {
    const python = findPython();
    const ffmpeg = findFfmpeg();
    const tmpDir = join(dirname(outPath), `_tts_tmp_${Date.now()}`);
    mkdirSync(tmpDir, { recursive: true });

    try {
      const batchItems = segments.map((seg, idx) => ({
        ...seg,
        spokenText: resolveSpokenText(seg.text, seg.lang),
        voice: seg.lang === "en" ? enVoice : arVoice,
        rate: seg.lang === "en" ? opts.enRate : opts.arRate,
        rawPath: join(tmpDir, `seg_${String(idx).padStart(3, "0")}.mp3`),
      }));

      console.log("\n⏳ Synthesizing segments via edge-tts...");
      generateEdgeSegmentsBatch(batchItems, python);

      console.log("✂️  Trimming dead air & normalizing loudness via ffmpeg...");
      segmentTimings = assembleTrimmedAudio(ffmpeg, batchItems, outPath);
    } finally {
      try { rmSync(tmpDir, { recursive: true, force: true }); } catch {}
    }
  } else {
    throw new Error(`Unknown provider "${opts.provider}". Valid: edge, azure`);
  }

  const ffmpeg = findFfmpeg();
  const totalSec = getAudioDurationSec(ffmpeg, outPath);
  const totalFrames = Math.ceil(totalSec * opts.fps);

  console.log(`\n✅ Saved: ${outPath}`);
  console.log(`⏱  Duration: ${totalSec.toFixed(2)}s (${totalFrames} frames @ ${opts.fps}fps)`);

  if (opts.timing) {
    const timingPath = resolve(PROJECT_ROOT, opts.timing);
    const timingData = {
      audioFile: opts.out,
      fps: opts.fps,
      durationSec: Number(totalSec.toFixed(3)),
      durationFrames: totalFrames,
      segments: segmentTimings.map((st) => ({
        ...st,
        startFrame: Math.round(st.startSec * opts.fps),
        endFrame: Math.round(st.endSec * opts.fps),
      })),
    };
    writeFileSync(timingPath, JSON.stringify(timingData, null, 2), "utf8");
    console.log(`📋 Timing JSON: ${timingPath}`);
  }
}

const isMain = process.argv[1] && resolve(process.argv[1]) === fileURLToPath(import.meta.url);
if (isMain) {
  main().catch((err) => {
    console.error("❌ Error:", err.message);
    process.exit(1);
  });
}
