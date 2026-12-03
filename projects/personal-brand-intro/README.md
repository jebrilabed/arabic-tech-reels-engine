# Jebril Aabed Personal Brand Intro

## Current revision

The current revision is an **11-second, 9:16 Remotion composition** with exactly 330 frames at 30 fps. It keeps the original reference sequence and coordinates the reveals to measured accents in the supplied soundtrack.

- Composition: `JebrilPersonalBrandIntro11s`
- Final MP4: `exports/jebril-personal-brand-intro-11s.mp4`
- Low-resolution preview: `preview/jebril-personal-brand-intro-11s-preview.mp4`
- Contact sheet: `analysis/11s-contact-sheet.png`
- Keyframe review sheet: `analysis/11s-keyframes.png`
- Scene timing: `analysis/scene-timing-11s.json`
- Beat and event map: `analysis/music-sync-timeline.json`
- Audio measurements: `analysis/music-analysis.json`
- Audio waveform plate: `analysis/music-waveform.svg`
- Final technical and visual QC: `reports/11s-qc.json`
- Reference comparison: `analysis/revision-comparison.md`

The final brand displays **JEBRIL AABED**, **Frontend Developer**, and **MERN Stack Developer**.

## Previous version retained

The previous 15-second render remains at `exports/jebril-personal-brand-intro.mp4`, with its 15-second preview and original composition source unchanged. Its original code and assets remain available for comparison; the new revision uses a separate composition ID and output name.

## Reference and motion

The source reference is 720×1280, 30 fps, 333 frames, and 11.1 seconds. The revised sequence is HELLO, a left-facing profile shadow and name reveal, eye and professional titles, portrait, and final signature. The crossfades overlap by a few frames to avoid hard scene cuts.

The profile path traces the shadow form shown in the supplied reference. A moving field light and independently offset, blurred cast shadow accompany the figure's reference-matched pull-back. The supplied eye image remains unchanged; motion comes from its aperture, camera framing, and a restrained reflection sweep rather than a fabricated iris movement. The portrait still is used directly with a circular reveal and slow camera ease. Both approved source images were verified byte-identical to their public copies.

## Soundtrack analysis and sync

`audio/original-soundtrack-48k.wav` is the decoded 24-bit, 48 kHz stereo soundtrack. The analysis measured a mean level of −15.07 dBFS and a peak of −0.85 dBFS. Onset strength uses positive spectral flux from a Hann-windowed 2048-sample STFT with 480-sample hops; a separate 10 ms RMS/peak envelope documents the waveform. Autocorrelation suggests a pulse near 114 BPM, but the short clip leaves a close 111 BPM candidate and half/double-time ambiguity, so the actual accent map drives visual cues.

The mix begins with moderate rhythmic accents, drops into a measured quiet pocket around 3.3–3.8 seconds, builds through the eye and portrait, and reaches its last strong onset at 9.55 seconds. The final name begins on that onset; the two titles follow while the source music fades naturally. The 11-second cut omits only the last 120.9 ms of source, which is already near silent at the cut; it does not loop or replace the music. The source track is a single mixed stream with any effects embedded.

## Render

From the repository root:

```powershell
node .\node_modules\@remotion\cli\remotion-cli.js render JebrilPersonalBrandIntro11s projects\personal-brand-intro\exports\jebril-personal-brand-intro-11s.mp4 --codec=h264 --audio-codec=aac
```

The export is configured for 1080×1920, 30 fps, H.264, and AAC stereo at 48 kHz. The QC report records the actual stream metadata and checks all 330 video frames.
