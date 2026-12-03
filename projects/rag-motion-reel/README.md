# RAG Motion Graphics Test Reel

This independent project renders a 38-second vertical explainer with Remotion and locally generated original instrumental music and sound effects. It contains no voiceover, TTS, narration, or spoken dialogue.

## Render

From the repository root:

1. Run: python projects/rag-motion-reel/tools/generate_audio.py
2. Check registration: npx remotion compositions projects/rag-motion-reel/src/index.ts
3. Preview: npx remotion studio projects/rag-motion-reel/src/index.ts --no-open --port=3018
4. Render the visual master:
   npx remotion render projects/rag-motion-reel/src/index.ts RagMotionReel projects/rag-motion-reel/renders/visual-master-v2.mp4 --public-dir projects/rag-motion-reel/public --codec=h264 --pixel-format=yuv420p --muted --crf=18
5. Mix audio and create the final export:
   python projects/rag-motion-reel/tools/mix_audio.py

The Remotion timeline has five 8-second scenes and four 15-frame transitions. It includes kinetic Arabic type, indexing cards and counter, semantic retrieval, network search, and a type-on prompt code line. The resulting duration is 1,140 frames (38 seconds) at 30 FPS. The current final export is `exports/rag-motion-reel-final.mp4`.

## Audio provenance and mix

The repository's existing music and SFX files have no source/license record, so this reel does not reuse them. The audio generator synthesizes original non-vocal tones and noise sweeps using only the Python standard library. It does not call external services or download audio. The audio plan records the source, event timings, sample format, and no-voice policy.

The final mix places the music bed below the effects, applies a master limiter and loudness normalization, fades the music and master mix at the end, and encodes AAC. The visual master is muted. The only audio sources passed to FFmpeg are the local music bed and the five generated SFX stems.

The answer date is a fictional example that appears in a visible “مثال توضيحي” card and matches the fictional “دليل التسجيل” source card.

## Review artifacts

storyboard.json records the five scenes, start frames, text, visuals, and sound events. The final export, FFprobe report, audio QC report, and representative frame checks are stored in this project directory.
