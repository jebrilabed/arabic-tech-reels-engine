import React from "react";
import {
  AbsoluteFill,
  Audio,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { R41_DURATION_FRAMES, SCENES } from "./timeline";
import { BackdropGrid, MinimalCaptionPill, TopProgressPill } from "./components/ReelChrome";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2TextGrain } from "./scenes/Scene2TextGrain";
import { Scene3SynthId } from "./scenes/Scene3SynthId";
import { Scene4Rollout } from "./scenes/Scene4Rollout";
import { Scene5Limits } from "./scenes/Scene5Limits";
import { Scene6Detectors } from "./scenes/Scene6Detectors";
import { Scene7Closing } from "./scenes/Scene7Closing";

const SFX_EVENTS: readonly {
  readonly file: string;
  readonly from: number;
  readonly duration: number;
  readonly volume: number;
}[] = [
  { file: "audio/sfx/impact.wav", from: 217, duration: 28, volume: 0.28 },
  { file: "audio/sfx/whoosh.wav", from: 289, duration: 22, volume: 0.18 },
  { file: "audio/sfx/pop.wav", from: 415, duration: 20, volume: 0.2 },
  { file: "audio/sfx/whoosh.wav", from: 601, duration: 22, volume: 0.18 },
  { file: "audio/sfx/dataflow.wav", from: 786, duration: 32, volume: 0.22 },
  { file: "audio/sfx/pop.wav", from: 958, duration: 20, volume: 0.2 },
  { file: "audio/sfx/click.wav", from: 1047, duration: 18, volume: 0.16 },
  { file: "audio/sfx/dataflow.wav", from: 1192, duration: 32, volume: 0.22 },
  { file: "audio/sfx/impact.wav", from: 1359, duration: 28, volume: 0.28 },
  { file: "audio/sfx/click.wav", from: 1474, duration: 18, volume: 0.16 },
  { file: "audio/sfx/click.wav", from: 1561, duration: 18, volume: 0.18 },
  { file: "audio/sfx/whoosh.wav", from: 1673, duration: 22, volume: 0.18 },
  { file: "audio/sfx/pop.wav", from: 1784, duration: 20, volume: 0.16 },
  { file: "audio/sfx/pop.wav", from: 1924, duration: 20, volume: 0.16 },
  { file: "audio/sfx/click.wav", from: 2045, duration: 18, volume: 0.18 },
  { file: "audio/sfx/click.wav", from: 2112, duration: 18, volume: 0.15 },
  { file: "audio/sfx/click.wav", from: 2154, duration: 18, volume: 0.15 },
  { file: "audio/sfx/notify.wav", from: 2226, duration: 24, volume: 0.22 },
];

export const R41Reel: React.FC = () => {
  const frame = useCurrentFrame();

  return (
    <AbsoluteFill style={{ backgroundColor: "#0B1020" }}>
      <BackdropGrid />

      {/* Untouched primary voiceover (100% original speed & audio) */}
      <Audio
        src={staticFile("projects/R4.1-AI-Text-Watermarks/voiceover.mp3")}
        volume={1}
      />

      {/* Looped subtle ambient background music bed */}
      <Audio
        src={staticFile("audio/music/tech-cinematic-ambient.wav")}
        loop
        volume={(f) =>
          interpolate(
            f,
            [0, 20, R41_DURATION_FRAMES - 20, R41_DURATION_FRAMES],
            [0.02, 0.1, 0.1, 0.02],
            { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
          )
        }
      />

      {/* Event-based SFX aligned to visual beats and voiceover pauses */}
      {SFX_EVENTS.map((sfx, idx) => (
        <Sequence
          key={`${sfx.file}-${sfx.from}-${idx}`}
          from={sfx.from}
          durationInFrames={sfx.duration}
        >
          <Audio src={staticFile(sfx.file)} volume={sfx.volume} />
        </Sequence>
      ))}

      {/* Seven Motion Graphics Scenes with 4-frame overlap cross-fades */}
      {frame < SCENES.hook.end + 4 ? <Scene1Hook /> : null}
      {frame >= SCENES.textGrain.start && frame < SCENES.textGrain.end + 4 ? (
        <Scene2TextGrain />
      ) : null}
      {frame >= SCENES.synthId.start && frame < SCENES.synthId.end + 4 ? (
        <Scene3SynthId />
      ) : null}
      {frame >= SCENES.rollout.start && frame < SCENES.rollout.end + 4 ? (
        <Scene4Rollout />
      ) : null}
      {frame >= SCENES.limits.start && frame < SCENES.limits.end + 4 ? (
        <Scene5Limits />
      ) : null}
      {frame >= SCENES.detectors.start && frame < SCENES.detectors.end + 4 ? (
        <Scene6Detectors />
      ) : null}
      {frame >= SCENES.closing.start ? <Scene7Closing /> : null}

      {/* Top Progression Pill & Bottom Synchronized Captions */}
      <TopProgressPill />
      <MinimalCaptionPill />
    </AbsoluteFill>
  );
};
