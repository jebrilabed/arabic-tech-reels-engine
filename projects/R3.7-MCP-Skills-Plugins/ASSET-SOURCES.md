# R3.7 — MCP vs Skills vs Plugins: Asset Sources & Licenses

All visual motion graphics, icons, UI cards, and terminal frames are custom-built in React + SVG inside `projects/R3.7-MCP-Skills-Plugins/src/`.

## Audio Assets

| Asset | Path | Source | License / Usage Notes |
|---|---|---|---|
| **Primary Voiceover** | `projects/R3.7-MCP-Skills-Plugins/assets/ElevenLabs_2026-12-07T15_24_29_Majdi - life style_pvc_s50_sim75_v4.mp3` (copied to `public/projects/R3.7-MCP-Skills-Plugins/voiceover.mp3` for Remotion `staticFile`) | User-provided original Palestinian/Levantine Arabic voiceover | Original project asset (`54.36s`), preserved untouched |
| **Ambient Background Music** | `public/audio/music/tech-cinematic-ambient.wav` | Existing project audio library (`scripts/generate-music.py`) | Project-owned generated audio |
| **Sound Effects (SFX)** | `public/audio/sfx/click.wav`, `dataflow.wav`, `impact.wav`, `notify.wav`, `pop.wav`, `whoosh.wav` | Existing project audio library (`scripts/generate-sfx.py`) | Project-owned generated SFX |

## Typography

| Font | Source | Usage |
|---|---|---|
| **IBM Plex Sans Arabic** (`400`, `500`, `600`, `700`) | `@remotion/google-fonts/IBMPlexSansArabic` (via `src/config/fonts.ts`) | Arabic headings, labels, and captions (SIL Open Font License 1.1) |
| **JetBrains Mono** (`400`, `500`, `700`) | `@remotion/google-fonts/JetBrainsMono` (via `src/config/fonts.ts`) | Terminal prompts, file paths, and English technical tags (SIL Open Font License 1.1) |
