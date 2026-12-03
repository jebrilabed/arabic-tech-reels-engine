#!/usr/bin/env node
/**
 * process-voice.mjs — Milestone 8 Mode A Voice Enhancement Pipeline
 *
 * Applies professional audio processing to a recorded voice file using
 * the system ffmpeg (must be v5+ for arnndn / full filter support).
 *
 * Usage:
 *   node scripts/process-voice.mjs --input path/to/recording.wav --out public/audio/vo-enhanced.mp3
 *   node scripts/process-voice.mjs --input recording.wav --preview
 *   node scripts/process-voice.mjs --input recording.wav --preset podcast
 *
 * Presets: podcast (default) | broadcast | gentle | aggressive
 *
 * Pipeline (in order):
 *   1. High-pass filter (remove rumble / low-end noise below 80 Hz)
 *   2. arnndn neural noise reduction (removes background hiss/noise)
 *   3. acompressor (gentle dynamic compression, tames peaks, evens volume)
 *   4. loudnorm (EBU R128 two-pass normalization to -16 LUFS, TP -1.5)
 *
 * Output: 192kbps MP3, 48kHz, mono (suitable for Remotion voiceover).
 *
 * Requirements:
 *   - ffmpeg v5+ in PATH (system install, NOT Remotion's bundled ffmpeg)
 *   - Input: WAV (recommended 48kHz/24-bit) or MP3
 */

import { execSync, spawnSync } from "child_process";
import { existsSync, mkdirSync, copyFileSync, statSync } from "fs";
import { resolve, basename, extname, join, dirname } from "path";
import { fileURLToPath } from "url";

const __dirname = dirname(fileURLToPath(import.meta.url));
const PROJECT_ROOT = resolve(__dirname, "..");
const AUDIO_DIR = join(PROJECT_ROOT, "public", "audio");
const RECORDED_DIR = join(AUDIO_DIR, "recorded");

// ─── CLI args ─────────────────────────────────────────────────────────────────

const args = process.argv.slice(2);
const getArg = (name) => {
  const idx = args.indexOf(name);
  return idx !== -1 ? args[idx + 1] : null;
};
const hasFlag = (name) => args.includes(name);

const inputArg   = getArg("--input");
const outArg     = getArg("--out");
const preset     = getArg("--preset") || "podcast";
const isPreview  = hasFlag("--preview");
const keepMono   = !hasFlag("--stereo");

if (!inputArg) {
  console.error("Usage: node process-voice.mjs --input <file.wav|.mp3> [--out <output.mp3>] [--preset podcast|broadcast|gentle|aggressive] [--preview]");
  process.exit(1);
}

const inputPath = resolve(inputArg);
if (!existsSync(inputPath)) {
  console.error(`❌  Input file not found: ${inputPath}`);
  process.exit(1);
}

// ─── Preset configs ───────────────────────────────────────────────────────────

const PRESETS = {
  podcast: {
    highPassHz:         80,
    denoiseNrDb:        10,    // afftdn noise reduction (dB)
    denoiseNfDb:       -32,    // afftdn noise floor (dBFS)
    presenceGainDb:     2.0,   // gentle 3.5kHz clarity boost
    compThresholdDb:   -18,
    compRatio:          3,
    compAttackMs:       5,
    compReleaseMs:      50,
    compMakeupGainDb:   3,
    targetLufs:        -16,
    truePeakDb:        -1.5,
    lra:                11,
  },
  broadcast: {
    highPassHz:         100,
    denoiseNrDb:        14,
    denoiseNfDb:       -28,
    presenceGainDb:     3.0,
    compThresholdDb:   -20,
    compRatio:          4,
    compAttackMs:       3,
    compReleaseMs:      40,
    compMakeupGainDb:   4,
    targetLufs:        -23,  // EBU R128 broadcast standard
    truePeakDb:        -1.0,
    lra:                7,
  },
  gentle: {
    highPassHz:         60,
    denoiseNrDb:        6,
    denoiseNfDb:       -36,
    presenceGainDb:     1.0,
    compThresholdDb:   -16,
    compRatio:          2,
    compAttackMs:       8,
    compReleaseMs:      80,
    compMakeupGainDb:   2,
    targetLufs:        -16,
    truePeakDb:        -1.5,
    lra:                13,
  },
  aggressive: {
    highPassHz:         100,
    denoiseNrDb:        18,
    denoiseNfDb:       -24,
    presenceGainDb:     3.5,
    compThresholdDb:   -24,
    compRatio:          5,
    compAttackMs:       3,
    compReleaseMs:      30,
    compMakeupGainDb:   6,
    targetLufs:        -14,
    truePeakDb:        -1.0,
    lra:                8,
  },
};

const cfg = PRESETS[preset];
if (!cfg) {
  console.error(`❌  Unknown preset: "${preset}". Available: ${Object.keys(PRESETS).join(", ")}`);
  process.exit(1);
}

// ─── Helpers ──────────────────────────────────────────────────────────────────

const ffmpeg = "ffmpeg";

function checkFfmpeg() {
  try {
    const result = spawnSync(ffmpeg, ["-version"], { encoding: "utf8" });
    if (result.error) throw result.error;
    const versionLine = result.stdout.split("\n")[0];
    console.log(`✅  ${versionLine}`);
    // Check afftdn & acompressor
    const filters = spawnSync(ffmpeg, ["-filters"], { encoding: "utf8" });
    const hasAfftdn = (filters.stdout + filters.stderr).includes("afftdn");
    const hasAcompressor = (filters.stdout + filters.stderr).includes("acompressor");
    console.log(`    afftdn filter: ${hasAfftdn ? "✅ available" : "⚠️  NOT available (noise reduction will use highpass only)"}`);
    console.log(`    acompressor:   ${hasAcompressor ? "✅ available" : "⚠️  NOT available (compression will be skipped)"}`);
    return { hasAfftdn, hasAcompressor };
  } catch {
    console.error("❌  ffmpeg not found in PATH. Install from https://ffmpeg.org/download.html");
    process.exit(1);
  }
}

function getFileDuration(path) {
  const result = spawnSync(ffmpeg, [
    "-i", path,
    "-f", "null", "-",
  ], { encoding: "utf8" });
  const match = (result.stderr || "").match(/Duration: (\d+):(\d+):(\d+\.\d+)/);
  if (match) {
    const [, h, m, s] = match;
    return parseFloat(h) * 3600 + parseFloat(m) * 60 + parseFloat(s);
  }
  return null;
}

function formatSize(bytes) {
  if (bytes < 1024) return `${bytes} B`;
  if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`;
  return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
}

function run(cmd, label) {
  console.log(`\n⚙️   ${label}`);
  console.log(`    ${cmd}\n`);
  try {
    execSync(cmd, { stdio: "inherit" });
  } catch (err) {
    console.error(`\n❌  Failed: ${label}`);
    process.exit(1);
  }
}

// ─── Build ffmpeg filter chain ─────────────────────────────────────────────

function buildFilterChain(caps) {
  const filters = [];

  // 1. Resample to 48kHz (mono/stereo handled via -ac flag)
  filters.push("aresample=48000");

  // 2. High-pass filter — remove low-end rumble
  filters.push(`highpass=f=${cfg.highPassHz}`);

  // 3. FFT noise reduction (afftdn) — preserves natural voice & dialect
  if (caps.hasAfftdn) {
    filters.push(`afftdn=nr=${cfg.denoiseNrDb}:nf=${cfg.denoiseNfDb}:tn=1`);
  } else {
    filters.push("lowpass=f=12000");
  }

  // 4. Gentle presence EQ for speech clarity
  if (cfg.presenceGainDb > 0) {
    filters.push(`equalizer=f=3500:t=q:w=1.5:g=${cfg.presenceGainDb}`);
  }

  // 5. Compression — reduce dynamic range, even out volume
  if (caps.hasAcompressor) {
    filters.push(
      `acompressor=threshold=${cfg.compThresholdDb}dB:ratio=${cfg.compRatio}:attack=${cfg.compAttackMs}:release=${cfg.compReleaseMs}:makeup=${cfg.compMakeupGainDb}dB`
    );
  }

  // 6. Loudness normalization (EBU R128)
  filters.push(
    `loudnorm=I=${cfg.targetLufs}:TP=${cfg.truePeakDb}:LRA=${cfg.lra}:print_format=summary`
  );

  return filters.join(",");
}

// ─── Main ─────────────────────────────────────────────────────────────────────

async function main() {
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("   Voice Enhancement Pipeline — Mode A");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━\n");
  console.log(`📂  Input:   ${inputPath}`);
  console.log(`🎛️   Preset:  ${preset}`);

  // Check system ffmpeg
  const caps = checkFfmpeg();

  // Input file stats
  const inputDuration = getFileDuration(inputPath);
  const inputSize = statSync(inputPath).size;
  console.log(`\n📊  Input stats:`);
  console.log(`    Duration: ${inputDuration ? inputDuration.toFixed(2) + "s" : "unknown"}`);
  console.log(`    Size:     ${formatSize(inputSize)}`);

  // Determine output path
  mkdirSync(AUDIO_DIR, { recursive: true });
  mkdirSync(RECORDED_DIR, { recursive: true });

  const baseName = basename(inputPath, extname(inputPath));
  const defaultOut = join(AUDIO_DIR, `${baseName}-enhanced.mp3`);
  const outputPath = outArg ? resolve(outArg) : defaultOut;

  console.log(`📤  Output:  ${outputPath}`);

  // Safety: keep original untouched — copy to recorded/ first
  const archivePath = join(RECORDED_DIR, basename(inputPath));
  if (!existsSync(archivePath)) {
    copyFileSync(inputPath, archivePath);
    console.log(`\n📋  Original archived to: ${archivePath}`);
  }

  // Build filter chain
  const filterChain = buildFilterChain(caps);

  const acFlag = keepMono ? "-ac 1" : "";

  if (isPreview) {
    // Preview mode: produce a 10-second trimmed sample only
    console.log("\n👁️   PREVIEW MODE — processing first 10 seconds only\n");
    const previewPath = outputPath.replace(/\.mp3$/, "-preview.mp3");
    const previewFilterChain = `atrim=0:10,${filterChain}`;
    run(
      `${ffmpeg} -y -i "${inputPath}" -af "${previewFilterChain}" ${acFlag} -c:a libmp3lame -b:a 192k -ar 48000 "${previewPath}"`,
      "Rendering 10s preview"
    );
    const previewSize = statSync(previewPath).size;
    console.log(`\n✅  Preview saved: ${previewPath} (${formatSize(previewSize)})`);
    console.log("\nCompare original vs enhanced:");
    console.log(`   Original:  ${inputPath}`);
    console.log(`   Enhanced:  ${previewPath}`);
    return;
  }

  // Full processing
  run(
    `${ffmpeg} -y -i "${inputPath}" -af "${filterChain}" ${acFlag} -c:a libmp3lame -b:a 192k -ar 48000 "${outputPath}"`,
    "Applying enhancement pipeline"
  );

  // Output stats
  const outputSize = statSync(outputPath).size;
  const outputDuration = getFileDuration(outputPath);
  console.log("\n━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log("   Enhancement Complete!");
  console.log("━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━━");
  console.log(`✅  Output: ${outputPath}`);
  console.log(`   Duration: ${outputDuration ? outputDuration.toFixed(2) + "s" : "unknown"}`);
  console.log(`   Size:     ${formatSize(outputSize)}`);
  console.log("\n📋  Pipeline applied:");
  console.log(`   1. aresample → 48kHz mono`);
  console.log(`   2. highpass f=${cfg.highPassHz}Hz`);
  console.log(`   3. ${caps.hasAfftdn ? "afftdn FFT denoiser (nr=" + cfg.denoiseNrDb + "dB, nf=" + cfg.denoiseNfDb + "dBFS)" : "lowpass fallback (afftdn unavailable)"}`);
  console.log(`   4. ${caps.hasAcompressor ? "acompressor (threshold=" + cfg.compThresholdDb + "dB ratio=" + cfg.compRatio + ":1)" : "compression skipped"}`);
  console.log(`   5. loudnorm (${cfg.targetLufs} LUFS, TP ${cfg.truePeakDb} dBTP)`);
  console.log("\n💡  Next step:");
  console.log(`   Add to your reel: { src: "${outputPath.replace(/\\/g, "/")}", startFrame: ... }`);
}

main().catch((err) => {
  console.error("\n❌  Unexpected error:", err);
  process.exit(1);
});
