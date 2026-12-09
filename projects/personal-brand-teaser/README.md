# Jebril Aabed — Personal Brand Teaser

Independent 15-second (450-frame @ 30 fps), 1080×1920 vertical Instagram Reel teaser (`PersonalBrandTeaser`) designed to build curiosity ahead of the personal brand intro video on `12 / 12 / 2026`.

## Structure

- `references/reference-video.mp4` — Audio-only reference source.
- `references/reference-music.mp3` — Extracted original soundtrack (`15.16s` decoded, natural silence after `14.8s`).
- `assets/eye-shot.mp4` — Supplied macro eye footage (`1280×720`, 24 fps, 4.0s).
- `src/PersonalBrandTeaser.tsx` — 9-scene composition synced to the measured soundtrack beats and pauses.
- `src/entry-teaser.tsx` — Standalone Remotion entry point for CLI rendering.

## Render

```powershell
node .\node_modules\@remotion\cli\remotion-cli.js render projects/personal-brand-teaser/src/entry-teaser.tsx PersonalBrandTeaser out/personal-brand-teaser-v1.mp4 --codec=h264 --audio-codec=aac
```
