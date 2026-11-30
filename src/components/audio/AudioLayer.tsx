import React from "react";
import { Audio } from "@remotion/media";
import { interpolate, staticFile, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AudioConfig,
  DEFAULT_AUDIO_CONFIG,
  SFX_URLS,
} from "../../config/audio";

/**
 * Composable audio layer that handles:
 *  - Voiceover segments (frame-synced, provider-agnostic)
 *  - Optional looping background music with automatic volume ducking
 *  - SFX events tied to frame-exact visual events
 *
 * Drop it as a sibling of your scene content inside any composition.
 * Never includes API keys — all audio files are pre-generated assets.
 */
export const AudioLayer: React.FC<AudioConfig> = ({
  voiceoverSegments = [],
  musicSrc = null,
  musicVolume = DEFAULT_AUDIO_CONFIG.musicVolume,
  duckVolume = DEFAULT_AUDIO_CONFIG.duckVolume,
  duckFadeFrames = DEFAULT_AUDIO_CONFIG.duckFadeFrames,
  voiceoverVolume = DEFAULT_AUDIO_CONFIG.voiceoverVolume,
  sfxVolume = DEFAULT_AUDIO_CONFIG.sfxVolume,
  sfxEvents = [],
  musicFadeInFrames = DEFAULT_AUDIO_CONFIG.musicFadeInFrames,
  musicFadeOutFrames = DEFAULT_AUDIO_CONFIG.musicFadeOutFrames,
  duckOnSfx = DEFAULT_AUDIO_CONFIG.duckOnSfx,
  silent = false,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();

  if (silent) {
    return null;
  }

  // ── Music ducking & fade envelope ──────────────────────────────────────────
  const computeMusicVolume = (): number => {
    if (!musicSrc) {
      return 0;
    }

    let baseVol = musicVolume;

    if (voiceoverSegments.length > 0) {
      // Build sorted event list: each segment contributes a duck-down and duck-up pair
      const events: { frame: number; vol: number }[] = [
        { frame: 0, vol: musicVolume },
      ];

      for (const seg of voiceoverSegments) {
        const segEnd =
          seg.startFrame + (seg.durationInFrames ?? durationInFrames);
        events.push({ frame: seg.startFrame, vol: duckVolume });
        events.push({ frame: segEnd, vol: musicVolume });
      }

      events.push({ frame: durationInFrames, vol: musicVolume });
      events.sort((a, b) => a.frame - b.frame);

      const keyFrames: number[] = [];
      const keyVols: number[] = [];

      for (const ev of events) {
        const rampStart = Math.max(0, ev.frame - duckFadeFrames);
        if (keyFrames.length > 0 && rampStart > keyFrames[keyFrames.length - 1]) {
          keyFrames.push(rampStart);
          keyVols.push(keyVols[keyVols.length - 1] ?? musicVolume);
        }
        if (keyFrames.length > 0 && ev.frame === keyFrames[keyFrames.length - 1]) {
          keyVols[keyVols.length - 1] = ev.vol;
        } else if (keyFrames.length === 0 || ev.frame > keyFrames[keyFrames.length - 1]) {
          keyFrames.push(ev.frame);
          keyVols.push(ev.vol);
        }
      }

      if (keyFrames.length >= 2) {
        baseVol = interpolate(frame, keyFrames, keyVols, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });
      }
    } else if (duckOnSfx && sfxEvents.length > 0) {
      // Subtle 30% dip around key accent SFX (impact, notify, click)
      let sfxDuckFactor = 1.0;
      for (const ev of sfxEvents) {
        if (ev.type === "impact" || ev.type === "notify" || ev.type === "click") {
          const dist = frame - ev.frame;
          if (dist >= -4 && dist <= 14) {
            const dip = interpolate(dist, [-4, 1, 14], [1, 0.68, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
            sfxDuckFactor = Math.min(sfxDuckFactor, dip);
          }
        }
      }
      baseVol *= sfxDuckFactor;
    }

    // Smooth fade-in and fade-out
    const fadeIn =
      musicFadeInFrames > 0
        ? interpolate(frame, [0, musicFadeInFrames], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
          })
        : 1;
    const fadeOut =
      musicFadeOutFrames > 0
        ? interpolate(
            frame,
            [Math.max(0, durationInFrames - musicFadeOutFrames), durationInFrames],
            [1, 0],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        : 1;

    return baseVol * fadeIn * fadeOut;
  };

  const currentMusicVolume = computeMusicVolume();

  return (
    <>
      {/* ── Background Music ──────────────────────────────────────────────── */}
      {musicSrc && (
        <Audio
          name="Background Music"
          src={staticFile(musicSrc)}
          loop
          volume={currentMusicVolume}
        />
      )}

      {/* ── Voiceover Segments ────────────────────────────────────────────── */}
      {voiceoverSegments.map((seg, i) => {
        const src = seg.src.startsWith("http")
          ? seg.src
          : staticFile(seg.src);

        return (
          <Audio
            key={i}
            name={`Voiceover ${i + 1}`}
            src={src}
            from={seg.startFrame}
            durationInFrames={seg.durationInFrames}
            volume={seg.volume ?? voiceoverVolume}
          />
        );
      })}

      {/* ── SFX Events ────────────────────────────────────────────────────── */}
      {sfxEvents.map((ev, i) => {
        const sfxPath = SFX_URLS[ev.type];
        const sfxSrc = sfxPath.startsWith("http")
          ? sfxPath
          : staticFile(sfxPath);

        return (
          <Audio
            key={i}
            name={`SFX ${ev.type}`}
            src={sfxSrc}
            from={ev.frame}
            durationInFrames={Math.round(0.95 * fps)}
            volume={ev.volume ?? sfxVolume}
          />
        );
      })}
    </>
  );
};
