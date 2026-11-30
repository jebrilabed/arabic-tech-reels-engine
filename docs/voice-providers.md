# Voice Provider Comparison — Milestone 8 Hybrid Voice System

> Last updated: Milestone 8 · Project: Arabic Tech Reels

---

## Overview

This document compares voice enhancement and voice cloning providers for the hybrid voice workflow. The goal is **natural-sounding Palestinian Arabic narration** with correct English pronunciation for technical terms.

Two workflows are supported:

| Mode | Description | When to use |
|------|-------------|-------------|
| **Mode A** | Record your own voice → AI-enhance locally | Primary. Full control, no uploads, your real voice |
| **Mode B** | AI voice clone (your voice) | When you can't record. Needs 1–5 min training audio |
| **Mode C** | edge-tts multilingual (existing) | Quick AI drafts, no recording needed, robotic quality |

---

## Mode A — Voice Enhancement Providers

### 1. ✅ Local ffmpeg (System Install) — **RECOMMENDED, NO COST**

| Attribute | Value |
|-----------|-------|
| Cost | Free |
| Privacy | 100% local — nothing leaves your machine |
| Arabic support | N/A (processes audio, not language-aware) |
| Quality | Good for clean recordings; excellent with arnndn neural denoiser |
| Accent preservation | 100% — your original voice, just cleaned |
| Offline | ✅ Fully offline |
| Integration | `scripts/process-voice.mjs` (built in this project) |

**Filters available (system ffmpeg v9.1):**
- `arnndn` — Neural speech denoiser (removes hiss, background noise)
- `acompressor` — Dynamic compression (evens volume, tames peaks)
- `loudnorm` — EBU R128 normalization to -16 LUFS
- `highpass` / `lowpass` — Frequency filtering (removes rumble)
- `anlmdn` — Non-local means broadband noise reduction

**Best for:** Recordings made in a quiet room or closet. Removes moderate background noise while preserving voice character and Palestinian accent.

**Limitations:** Cannot remove loud intermittent noises (typing, traffic bursts), reverb, or clipping. If the room is very reverberant, the output will still sound slightly roomy.

---

### 2. Adobe Podcast — Enhance Speech

| Attribute | Value |
|-----------|-------|
| Cost | Free (1 hour/day on web) |
| Privacy | ⚠️ Files uploaded to Adobe servers |
| Arabic support | ✅ Language-agnostic (processes audio) |
| Quality | Excellent — industry-leading noise/reverb removal |
| Accent preservation | Very high — just audio cleanup |
| Offline | ❌ Web-only (podcast.adobe.com) |
| API | ❌ No public API — browser upload only |

**Workflow:**
1. Go to [podcast.adobe.com](https://podcast.adobe.com)
2. Upload your WAV/MP3 recording
3. Download the enhanced version
4. Run `process-voice.mjs` on the result for final loudnorm

**Best for:** Recordings with significant background noise, echo, or room reverb where local ffmpeg alone isn't sufficient. Use as a pre-processing step before local normalization.

**Privacy note:** Do not upload recordings containing sensitive personal information. Adobe's terms allow them to process your audio for the service.

---

### 3. NVIDIA RTX Voice / NVIDIA Broadcast

| Attribute | Value |
|-----------|-------|
| Cost | Free |
| Privacy | ✅ Local GPU processing |
| Arabic support | ✅ Language-agnostic |
| Quality | Excellent real-time denoising |
| Accent preservation | High |
| Offline | ✅ |
| Requirement | NVIDIA RTX GPU |

**Best for:** Real-time noise suppression during recording. Set as a virtual microphone in OBS or recording software. Eliminates the need for post-processing noise reduction.

---

## Mode B — AI Voice Cloning Providers

### 1. ElevenLabs Voice Cloning

| Attribute | Value |
|-----------|-------|
| Cost | Starter \$5/mo (10,000 chars), Creator \$22/mo |
| Privacy | ⚠️ Voice sample uploaded to ElevenLabs servers |
| Arabic support | ✅ Arabic + English in same generation |
| Palestinian dialect | ⚠️ Unknown — MSA-trained, may neutralize dialect |
| Clone training | 1 min minimum clean audio; 5 min recommended |
| Accent fidelity | Moderate — usually smooths regional accents |
| API | ✅ REST API |
| Offline | ❌ |

**Workflow (requires explicit user approval before use):**
1. Record 5 minutes of clean speech
2. Upload to ElevenLabs Voice Library (requires account)
3. Use API to generate narration from script
4. Download and place in `public/audio/recorded/`

**Key limitation for this project:** ElevenLabs voice cloning is trained primarily on MSA (Modern Standard Arabic). Palestinian dialect features (specific vowel sounds, intonation, word-final glottal stops) may be smoothed out. Test with a short clip before committing.

**Do NOT use without explicit user approval.** Voice cloning requires uploading recordings to their servers.

---

### 2. Microsoft Azure Custom Neural Voice

| Attribute | Value |
|-----------|-------|
| Cost | Custom Neural Voice: \$500 setup + per-char costs |
| Privacy | ⚠️ Azure cloud processing |
| Arabic support | ✅ Arabic, mixed |
| Palestinian dialect | ⚠️ Limited — MSA base models |
| Training data | 2,000+ utterances required |
| Quality | High (broadcast-grade) |
| API | ✅ SSML REST API |

**Not recommended** for this project due to cost and training data requirements.

---

### 3. Coqui TTS (Local, Open Source)

| Attribute | Value |
|-----------|-------|
| Cost | Free (open source) |
| Privacy | ✅ 100% local |
| Arabic support | ⚠️ Limited — XTTS v2 has basic Arabic support |
| Dialect fidelity | ⚠️ MSA only in most models |
| Clone training | Zero-shot cloning from 3-second reference clip |
| Quality | Moderate — below commercial services |
| Offline | ✅ |
| GPU required | Recommended (CUDA) |

**Interesting for experimentation** but not production-ready for Palestinian Arabic dialect content.

---

## Recommendation Matrix

| Priority | Recommended Approach |
|----------|---------------------|
| Best quality + privacy | **Record + local ffmpeg** (Mode A with process-voice.mjs) |
| Record + best noise removal | **Record + Adobe Podcast** → local loudnorm |
| AI clone, no upload | **Coqui XTTS v2** (zero-shot, local, test first) |
| AI clone, best quality | **ElevenLabs** (requires explicit approval + uploads) |
| Quick draft, no recording | **edge-tts** Mode C (robotic but instant) |

---

## Current Project Status

| Component | Status |
|-----------|--------|
| `scripts/process-voice.mjs` | ✅ Built and ready |
| `scripts/pronunciation-dict.json` | ✅ 50+ terms |
| `scripts/generate-multilingual-tts.mjs` | ✅ Mode C (edge-tts) |
| `public/audio/recorded/` | 📂 Ready for imported recordings |
| ElevenLabs integration | ⏳ Pending user approval |
| Coqui TTS integration | ⏳ Not started |
| Adobe Podcast | 📋 Manual workflow only (no API) |

---

## Cost Summary

| Provider | Monthly Cost | Per-video Cost | Notes |
|----------|-------------|----------------|-------|
| Local ffmpeg | \$0 | \$0 | Unlimited |
| Adobe Podcast Enhance | \$0 | \$0 | 1hr/day limit, web upload |
| ElevenLabs Starter | \$5 | ~\$0.05–0.20 | Per character |
| ElevenLabs Creator | \$22 | ~\$0.01–0.05 | Better voices |
| Azure Custom Neural | \$500+ | Variable | Overkill for solo content |
| Coqui TTS | \$0 | \$0 | Local GPU, quality varies |
