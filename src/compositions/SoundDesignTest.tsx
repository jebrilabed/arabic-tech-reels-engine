/**
 * SoundDesignTest — Dedicated Sound Effects (SFX) Sync Test (18s / 540 frames)
 *
 * Uses the exact approved visuals and timeline of MotionQualityTest,
 * with ONLY synchronized sound effects (no voiceover, no background music).
 *
 * Every SFX event is frame-aligned to its corresponding visual trigger:
 *   - `riser`    -> Hook (0) & Outro (467) swells
 *   - `impact`   -> Main title reveals (14, 83)
 *   - `whoosh`   -> Scene transitions (75, 150, 235, 315, 395, 465) & scroll (257)
 *   - `pop`      -> Tech pills (103, 109, 115), code focus shifts (172, 196, 218),
 *                   diagram start (330), comparison cards (403, 409), CTA handle (489)
 *   - `type`     -> Gentle keystrokes during code reveal (156, 164, 172, 180, 188)
 *   - `click`    -> Exact cursor click on `Enable Motion` button (295)
 *   - `notify`   -> Success states: `✓ Active` (297), diagram output (387), winner card (421)
 *   - `dataflow` -> Animated diagram connection pulses (346, 368)
 */

import React from "react";
import { AbsoluteFill } from "remotion";
import { SfxEvent } from "../config/audio";
import { AudioLayer } from "../components/audio/AudioLayer";
import { MotionQualityTest } from "./MotionQualityTest";

export const SOUND_DESIGN_SFX_EVENTS: readonly SfxEvent[] = [
  // Scene 1: Hook (0-85)
  { frame: 0, type: "riser", volume: 0.30 },
  { frame: 14, type: "impact", volume: 0.45 },

  // Scene 2: Kinetic Typography (75-160)
  { frame: 75, type: "whoosh", volume: 0.36 },
  { frame: 83, type: "impact", volume: 0.38 },
  { frame: 103, type: "pop", volume: 0.32 },
  { frame: 109, type: "pop", volume: 0.32 },
  { frame: 115, type: "pop", volume: 0.34 },

  // Scene 3: Dynamic Code (150-245)
  { frame: 150, type: "whoosh", volume: 0.36 },
  { frame: 156, type: "type", volume: 0.24 },
  { frame: 164, type: "type", volume: 0.24 },
  { frame: 172, type: "type", volume: 0.22 },
  { frame: 172, type: "pop", volume: 0.26 },
  { frame: 180, type: "type", volume: 0.24 },
  { frame: 188, type: "type", volume: 0.24 },
  { frame: 196, type: "pop", volume: 0.28 },
  { frame: 218, type: "pop", volume: 0.28 },

  // Scene 4: Browser / UI Interaction (235-325)
  { frame: 235, type: "whoosh", volume: 0.36 },
  { frame: 257, type: "whoosh", volume: 0.22 },
  { frame: 295, type: "click", volume: 0.55 },
  { frame: 297, type: "notify", volume: 0.45 },

  // Scene 5: Animated Concept Diagram (315-405)
  { frame: 315, type: "whoosh", volume: 0.36 },
  { frame: 330, type: "pop", volume: 0.30 },
  { frame: 346, type: "dataflow", volume: 0.35 },
  { frame: 368, type: "dataflow", volume: 0.35 },
  { frame: 387, type: "notify", volume: 0.38 },

  // Scene 6: Comparison Scene (395-475)
  { frame: 395, type: "whoosh", volume: 0.36 },
  { frame: 403, type: "pop", volume: 0.30 },
  { frame: 409, type: "pop", volume: 0.32 },
  { frame: 421, type: "notify", volume: 0.38 },

  // Scene 7: Polished Outro (465-540)
  { frame: 465, type: "whoosh", volume: 0.34 },
  { frame: 467, type: "riser", volume: 0.28 },
  { frame: 489, type: "pop", volume: 0.36 },
];

export const SoundDesignTest: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Approved MotionQualityTest visuals (unchanged) */}
      <MotionQualityTest />

      {/* SFX-only audio layer (no voiceover, no background music) */}
      <AudioLayer
        voiceoverSegments={[]}
        musicSrc={null}
        sfxEvents={SOUND_DESIGN_SFX_EVENTS}
        sfxVolume={0.45}
      />
    </AbsoluteFill>
  );
};
