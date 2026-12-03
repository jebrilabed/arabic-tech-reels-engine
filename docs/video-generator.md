# Local first Arabic reel generator

This CLI adds a reusable voice-led workflow alongside the existing Remotion compositions. The existing `src/Root.tsx`, examples, visual components, `motion-graphics/` starter, and `scripts/process-voice.mjs` remain intact. Rendering the generated composition uses a separate Remotion entry file.

## Pipeline

```mermaid
flowchart LR
  A[Topic + Arabic script + user's recording] --> B[Project copy + FFprobe inspection]
  B --> C[FFmpeg lossless working WAV]
  C --> D[Local Whisper Arabic transcription]
  D --> E[Editable transcript + SRT/VTT]
  A --> F[Local director + script/transcript alignment]
  E --> F
  F --> G[Reviewable storyboard + validated scene JSON]
  G --> H[Remotion visuals + independent RTL subtitle track]
  I[Optional HyperFrames alpha overlay] --> J[FFmpeg composite and audio mix]
  H --> J
  C --> J
  K[Optional user-selected local music/SFX] --> J
  J --> L[H.264/AAC export + QC report]
```

The director never invents dialogue, and word timestamps are not spread evenly across scenes. Each scene uses the matching Whisper word times; uncertain alignment leaves timing blank and blocks final rendering. Whisper's built-in word timing is estimated DTW alignment, so subtitle and scene times still need a human listen-through for production accuracy.

## Create and review a reel

General command:

```powershell
npm run video -- create rag-intro --topic "كيف تعمل تقنية RAG؟" --script "النص العربي الكامل هنا" --voice "public/audio/recorded/my-take.wav"
```

The first implementation's demonstration input is already available in the repository:

```powershell
npm run video -- create rag-demo --demo
```

To open the new composition in Remotion Studio, run `npx remotion studio src/video-index.ts`. The existing `npm run dev` continues to open the project's original composition root.

Supported voice inputs are WAV, MP3, and M4A. `create` copies the recording into `projects/<id>/input/voice-original.<ext>`, verifies its SHA-256, and never edits the source. Inspection creates a separate mono 48 kHz working WAV. Default processing does not denoise, EQ, normalize, replace, or synthesize speech.

The default pipeline is local: inspection, Arabic `task=transcribe`, editable transcript, subtitles, and a draft storyboard. Review the plan:

```powershell
npm run video -- storyboard rag-intro
```

Open `projects/rag-intro/transcript/edited.json`, `planning/storyboard.json`, and `planning/scene-plan.json` to correct text or visuals. Then regenerate generated plans with an explicit backup and review again:

```powershell
npm run video -- plan rag-intro --force
npm run video -- subtitles rag-intro --force
```

After script and transcript match, run `approve`, or render a preview while the storyboard is still a draft:

```powershell
npm run video -- approve rag-intro
npm run video -- preview rag-intro
npm run video -- render rag-intro
npm run video -- export rag-intro
npm run video -- check rag-intro
```

`--auto` bypasses storyboard approval only when timing and script/transcript alignment pass. It never bypasses missing or ambiguous timings. `resume <id>` reuses stages whose input/output hashes are unchanged. `--dry-run` previews operations. Generated outputs refuse collisions by default; `--force` backs up generated artifacts before replacement. The original recording, imported assets, and downloaded references remain immutable even with `--force`.

## Project files

```text
projects/<id>/
  input/        project.json, script.txt, voice-original.*, inspection.json
  transcript/   raw.json, edited.json, subtitles.srt, subtitles.vtt
  planning/     scene-plan.json, storyboard.json, assets-plan.json, approval.json
  assets/       images/, graphics/, audio/
  audio/        working/, processed/, final/
  intermediate/ remotion/, hyperframes/, ffmpeg/, tmp/
  renders/      previews/
  exports/      final delivery MP4s
  reports/      timestamped QC JSON and representative QC frames
  manifest.json stage state and hashes for resuming
```

The Remotion base render contains visuals and speech-timed RTL subtitles, but no audio. FFmpeg makes the final MP4 by combining that visual intermediate with the original (or explicitly selected processed copy), optional alpha overlay, and optional local music/SFX. Previews use smaller Remotion renders and a separate preview export location. Intermediates and final delivery exports are kept in different folders.

## Editing transcription and subtitles

`transcript/raw.json` records local Whisper output, model, input hash, and word times. `edited.json` is the correction copy. Fix a word by editing its text and keep its timestamps if they still match the recording. If a correction changes speech boundaries, update the affected word times by listening to the recording; do not guess. SRT/VTT files are derived from the edited segment list. The subtitle timeline is independent of scene boundaries, so captions may cross visual cuts.

Whisper runs only when its cached model file is available in `%USERPROFILE%\.cache\whisper`. The CLI will not download a model. Arabic is selected with `task=transcribe`; translation is off. The installed small model may misrecognize Palestinian colloquial speech, English technical words, and acronym pronunciation. Correct the editable transcript before planning. Whisper timing is marked estimated; no forced aligner is installed in this project.

Transcript captions default to five words per cue and use the available word timestamps. Set a different limit from one to twelve with: npm run video -- subtitles rag-intro --words-per-caption 4. Add --force when replacing SRT/VTT files that already exist. The project setting is saved and used by Remotion's on-screen caption track.

## Director and providers

The local director is deterministic. It splits script clauses, aligns words using normalized text, recognizes common Arabic question, comparison, and process cues plus numbers and technical terms, and writes Zod-validated JSON. Its reusable Remotion graphics include kinetic Arabic word reveals, document search, number emphasis, abstract process/data-flow diagrams, comparison panels, code-window motifs, network maps, and database stacks. Graphics use exact spoken text or unlabeled abstract shapes; they do not fabricate code, data, or technical claims. Scene text reveals and highlights against Whisper word times, while the independent caption track remains synchronized to transcript segments. The local planner is rule-based and conservative; Gemini can suggest treatments when explicitly selected, but the local scene library controls rendering.

Gemini is opt-in. Choose it with `--provider gemini` or explicitly set `VIDEO_AI_PROVIDER=gemini` in a private `.env`, and configure `GEMINI_API_KEY` plus `GEMINI_MODEL`. This sends the script and timestamped transcript text to Google's Gemini API for visual suggestions. It never sends the audio file. API use may incur charges under the configured account. The request uses Google's documented `generateContent` endpoint and API-key header ([Gemini API getting started](https://ai.google.dev/gemini-api/docs/get-started), [REST API reference](https://ai.google.dev/api)). The response is validated and can only change allowed visual labels/purpose/emphasis; the local transcript timings and spoken words remain unchanged. If the service is unavailable, the deterministic plan is retained and the report records the fallback.

No voice cloning, TTS, synthetic narration, Azure/ElevenLabs calls, or cloud audio processing is part of this CLI. Existing legacy scripts are not called.

## HyperFrames overlays

Use HyperFrames for separately authored complex motion graphics. The CLI pins the installed launcher to version `0.10.6`, copies the provided source project into the per-reel `intermediate/hyperframes/` folder, runs `check --json`, and renders an MOV overlay. It does not edit the source project. The rendered overlay is registered only after FFprobe verifies alpha. For a finished overlay file, use:

```powershell
npm run video -- hyperframes import rag-intro --path "C:\path\to\overlay.mov"
```

ProRes 4444 MOV is the recommended production interchange. VP9 WebM alpha is a lighter option where color is acceptable. PNG sequences remain a lossless fallback for the proof of concept; render a sequence to ProRes/WebM with HyperFrames before using the project import command. The project CLI rejects unverified alpha by default. The previous alpha POC verified ProRes 4444, WebM VP9 alpha, and PNG sequences against Remotion/FFmpeg; this workflow prefers ProRes for final integration.

## Music, SFX, and audio processing

Music and SFX are opt-in and must be local files you have the right to use:

```powershell
npm run video -- music rag-intro --path "public/audio/music/example.mp3"
npm run video -- sfx rag-intro --path "public/audio/sfx/example.wav" --at 3.8 --volume 0.2
npm run video -- audio process rag-intro --denoise --normalize
npm run video -- audio process rag-intro --normalize --use-processed
```

The first processing command creates a separate working derivative but continues exporting the original by default. `--use-processed` explicitly selects the derivative for export. FFmpeg loudness normalization is applied to a new final mix file; source audio is never written. No music or SFX is selected automatically.

## Reference media

Metadata-only collection is the default. `--download` opts into a single-video download; playlist expansion is disabled. Files and provenance go to `references/<extractor>/<video-id>/`, never `public/` or the reel asset directory:

```powershell
npm run video -- reference "https://example.com/watch?v=VIDEO_ID"
npm run video -- reference "https://example.com/watch?v=VIDEO_ID" --download
```

`source.json` records the original URL, source metadata, download date, reported filename, and actual downloaded filename. Existing reference folders are never overwritten.

## QC and limitations

`check` verifies MP4 video/audio streams, H.264/AAC, 1080×1920, 30 fps, duration, scene schema, and script/transcript alignment. It flags long black intervals, produces representative PNG frames, and marks visual checks for manual review. Inspect the QC frames for RTL order, readability, safe zones, color, and missing assets; automated metadata cannot establish visual quality. Audio inspection reports format, duration, sample rate, channels, peak, and silence intervals. A final delivery is not called complete when required checks fail.

Current limitations: the local director is rule-based rather than a local generative model; Whisper small can be inaccurate for Palestinian Arabic; its word timing is estimated, not forced alignment; generated native visuals are limited to the current scene treatment set; IBM Plex Sans Arabic and JetBrains Mono are not installed locally, so this composition uses Windows UI fonts and a system monospace fallback; sequence PNGs should be encoded to an alpha video before FFmpeg import; no end-to-end final render should proceed when the spoken recording and provided script differ.
