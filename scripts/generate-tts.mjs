#!/usr/bin/env node
/**
 * Arabic Text-to-Speech Generator — Server-Side Script
 * =====================================================
 * Generates Arabic voiceover MP3 files using Microsoft Azure Neural TTS.
 * 
 * API credentials are NEVER in Remotion source code (src/).
 * They are read from environment variables or a local .env file.
 * 
 * USAGE:
 *   node scripts/generate-tts.mjs --text "مرحباً بك في دورة الذكاء الاصطناعي" --out public/audio/voiceover.mp3
 *   node scripts/generate-tts.mjs --file scripts/scripts/episode-01.txt --out public/audio/ep01-vo.mp3
 * 
 * ENVIRONMENT VARIABLES (in .env at project root):
 *   AZURE_TTS_KEY=your_azure_cognitive_services_key
 *   AZURE_TTS_REGION=eastus   (or any Azure region, e.g. westeurope)
 *   AZURE_TTS_VOICE=ar-EG-ShakirNeural  (see AVAILABLE_VOICES below)
 * 
 * AVAILABLE AZURE ARABIC VOICES (all Neural, free F0 quota):
 *   ar-EG-ShakirNeural    — Egyptian, Male   (recommended for tech/educational)
 *   ar-EG-SalmaNeural     — Egyptian, Female
 *   ar-SA-HamedNeural     — Saudi, Male
 *   ar-SA-ZariyahNeural   — Saudi, Female
 *   ar-AE-HamdanNeural    — UAE, Male
 *   ar-AE-FatimaNeural    — UAE, Female
 *   ar-JO-TaimNeural      — Jordanian, Male
 *   ar-IQ-BasselNeural    — Iraqi, Male
 * 
 * HOW TO GET FREE AZURE CREDENTIALS:
 *   1. Go to portal.azure.com
 *   2. Create a "Speech service" resource (F0 free tier)
 *   3. Copy "Key 1" and "Location/Region"
 *   4. Add to your .env file (never commit .env to git)
 * 
 * FREE F0 QUOTA:
 *   - 500,000 characters/month for Neural TTS
 *   - A 60-second Arabic Reel is typically 500–800 characters
 *   - That's roughly 625–1000 Reels per month on the free quota
 * 
 * SWITCHING PROVIDERS:
 *   Set TTS_PROVIDER=elevenlabs and add ELEVENLABS_API_KEY to .env.
 *   The --provider flag overrides the env variable.
 */

import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { dirname } from "path";

// ── Load .env if present (no external dependency needed) ─────────────────────
try {
  const env = readFileSync(".env", "utf8");
  for (const line of env.split("\n")) {
    const [key, ...rest] = line.split("=");
    if (key && rest.length && !key.startsWith("#")) {
      process.env[key.trim()] = rest.join("=").trim().replace(/^["']|["']$/g, "");
    }
  }
} catch {
  // .env not found — credentials must come from shell environment
}

// ── Parse CLI args ────────────────────────────────────────────────────────────
const args = process.argv.slice(2);
const getArg = (flag) => {
  const i = args.indexOf(flag);
  return i !== -1 ? args[i + 1] : null;
};

const textArg = getArg("--text");
const fileArg = getArg("--file");
const outPath = getArg("--out") ?? "public/audio/voiceover.mp3";
const providerArg = getArg("--provider") ?? process.env.TTS_PROVIDER ?? "azure";
const voiceArg = getArg("--voice");

if (!textArg && !fileArg) {
  console.error("Error: Provide --text 'Arabic text' or --file path/to/script.txt");
  process.exit(1);
}

const arabicText = textArg ?? readFileSync(fileArg, "utf8").trim();

// ── Azure Neural TTS ──────────────────────────────────────────────────────────
async function generateAzureTTS(text, outputPath) {
  const key = process.env.AZURE_TTS_KEY;
  const region = process.env.AZURE_TTS_REGION ?? "eastus";
  const voice = voiceArg ?? process.env.AZURE_TTS_VOICE ?? "ar-EG-ShakirNeural";

  if (!key) {
    console.error([
      "❌  AZURE_TTS_KEY not set.",
      "",
      "To configure Azure credentials:",
      "  1. Create a Speech resource at portal.azure.com (F0 free tier)",
      "  2. Add to your .env file at the project root:",
      "       AZURE_TTS_KEY=your_key_here",
      "       AZURE_TTS_REGION=eastus",
      "  3. Run this script again.",
      "",
      "Free quota: 500,000 chars/month (~625+ Reels/month)",
    ].join("\n"));
    process.exit(1);
  }

  const ssml = `
<speak version='1.0' xml:lang='ar-EG'>
  <voice xml:lang='ar-EG' xml:gender='Male' name='${voice}'>
    ${text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")}
  </voice>
</speak>`.trim();

  const url = `https://${region}.tts.speech.microsoft.com/cognitiveservices/v1`;
  
  console.log(`🎙  Generating Arabic TTS: voice=${voice}, chars=${text.length}`);
  
  const res = await fetch(url, {
    method: "POST",
    headers: {
      "Ocp-Apim-Subscription-Key": key,
      "Content-Type": "application/ssml+xml",
      "X-Microsoft-OutputFormat": "audio-48khz-96kbitrate-mono-mp3",
      "User-Agent": "arabic-reels-tts/1.0",
    },
    body: ssml,
  });

  if (!res.ok) {
    const body = await res.text();
    console.error(`❌  Azure TTS error ${res.status}: ${body}`);
    process.exit(1);
  }

  const buffer = Buffer.from(await res.arrayBuffer());
  mkdirSync(dirname(outputPath), { recursive: true });
  writeFileSync(outputPath, buffer);

  const durationEstimate = (text.length / 4.5).toFixed(1); // rough chars/sec for Arabic
  console.log(`✅  Saved ${buffer.length} bytes → ${outputPath}`);
  console.log(`⏱   Estimated duration: ~${durationEstimate}s`);
  console.log(`📋  Add to your composition voiceoverSegments:`);
  console.log(`    { src: "${outputPath.replace("public/", "")}", startFrame: 0 }`);
}

// ── ElevenLabs (future provider) ─────────────────────────────────────────────
async function generateElevenLabsTTS(_text, _outputPath) {
  const key = process.env.ELEVENLABS_API_KEY;
  if (!key) {
    console.error("❌  ELEVENLABS_API_KEY not set in .env");
    process.exit(1);
  }
  console.error("ℹ️  ElevenLabs provider not yet implemented. Use --provider azure.");
  process.exit(1);
}

// ── Dispatch ──────────────────────────────────────────────────────────────────
const providers = { azure: generateAzureTTS, elevenlabs: generateElevenLabsTTS };
const generate = providers[providerArg];

if (!generate) {
  console.error(`❌  Unknown provider: ${providerArg}. Valid: azure, elevenlabs`);
  process.exit(1);
}

generate(arabicText, outPath).catch((err) => {
  console.error("❌  Unexpected error:", err.message);
  process.exit(1);
});
