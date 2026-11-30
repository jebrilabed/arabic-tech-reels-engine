/**
 * MusicDesignTest — Dedicated Background Music + SFX Balance Test (18s / 540 frames)
 *
 * Uses the exact approved MotionQualityTest visuals and SoundDesignTest SFX events,
 * adding minimal cinematic electronic/tech background music (`tech-cinematic-ambient.wav`)
 * with smooth fade-in/fade-out and subtle ducking around key accent SFX.
 *
 * ZERO VOICEOVER: voiceoverSegments is empty.
 */

import React from "react";
import { AbsoluteFill } from "remotion";
import { AudioLayer } from "../components/audio/AudioLayer";
import { MotionQualityTest } from "./MotionQualityTest";
import { SOUND_DESIGN_SFX_EVENTS } from "./SoundDesignTest";

export const MusicDesignTest: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Approved MotionQualityTest visuals (unchanged) */}
      <MotionQualityTest />

      {/* Background music + approved SFX (no voiceover) */}
      <AudioLayer
        voiceoverSegments={[]}
        musicSrc="audio/music/tech-cinematic-ambient.wav"
        musicVolume={0.32}
        musicFadeInFrames={24}
        musicFadeOutFrames={36}
        duckOnSfx
        sfxEvents={SOUND_DESIGN_SFX_EVENTS}
        sfxVolume={0.48}
      />
    </AbsoluteFill>
  );
};
