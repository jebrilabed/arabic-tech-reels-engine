import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CUES, R71_DURATION_FRAMES, SCENES } from "./timeline";
import {
  BackdropGrid,
  MinimalCaptionPill,
  TopProgressPill,
} from "./components/ReelChrome";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Usage } from "./scenes/Scene2Usage";
import { Scene3LongChat } from "./scenes/Scene3LongChat";
import { Scene4Messages } from "./scenes/Scene4Messages";
import { Scene5Projects } from "./scenes/Scene5Projects";
import { Scene6Effort } from "./scenes/Scene6Effort";
import { Scene7Connectors } from "./scenes/Scene7Connectors";
import { Scene8SharedUsage } from "./scenes/Scene8SharedUsage";
import { Scene9Ending } from "./scenes/Scene9Ending";

/**
 * R7.1 — 5 عادات بتحرق ليمت Claude
 * 1080x1920 @ 30fps, 2188 frames (72.93s matching untouched 72.91s voiceover).
 */
export const R71Reel: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle ambient music bed ducked gently beneath the primary voiceover
  const musicVolume = interpolate(
    frame,
    [0, 20, R71_DURATION_FRAMES - 20, R71_DURATION_FRAMES],
    [0.02, 0.10, 0.10, 0.02],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      <BackdropGrid />
      <TopProgressPill />

      {/* 9 Voiceover-Synchronized Scenes */}
      {frame < SCENES.hook.end + 4 ? <Scene1Hook /> : null}
      {frame >= SCENES.usage.start && frame < SCENES.usage.end + 4 ? (
        <Scene2Usage />
      ) : null}
      {frame >= SCENES.longChat.start && frame < SCENES.longChat.end + 4 ? (
        <Scene3LongChat />
      ) : null}
      {frame >= SCENES.messages.start && frame < SCENES.messages.end + 4 ? (
        <Scene4Messages />
      ) : null}
      {frame >= SCENES.projects.start && frame < SCENES.projects.end + 4 ? (
        <Scene5Projects />
      ) : null}
      {frame >= SCENES.effort.start && frame < SCENES.effort.end + 4 ? (
        <Scene6Effort />
      ) : null}
      {frame >= SCENES.connectors.start && frame < SCENES.connectors.end + 4 ? (
        <Scene7Connectors />
      ) : null}
      {frame >= SCENES.shared.start && frame < SCENES.shared.end + 4 ? (
        <Scene8SharedUsage />
      ) : null}
      {frame >= SCENES.ending.start ? <Scene9Ending /> : null}

      <MinimalCaptionPill />

      {/* Primary Voiceover — 100% preserved, untouched */}
      <Audio
        src={staticFile("projects/R7.1-Claude-Usage-Limits/voiceover.mp3")}
        volume={1}
      />

      {/* Subtle ambient tech bed */}
      <Audio
        src={staticFile("audio/music/tech-cinematic-ambient.wav")}
        volume={musicVolume}
        loop
      />

      {/* Purposeful SFX synced to key narrative events */}
      <Sequence from={CUES.hookBurn} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/impact.wav")} volume={0.32} />
      </Sequence>
      <Sequence from={SCENES.usage.start} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.20} />
      </Sequence>
      <Sequence from={CUES.longNewChat} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.msgCombined} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/notify.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={SCENES.projects.start} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.20} />
      </Sequence>
      <Sequence from={CUES.effortLower} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/click.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.connNeeded} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/click.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.sharedPool} durationInFrames={35}>
        <Audio src={staticFile("audio/sfx/dataflow.wav")} volume={0.25} />
      </Sequence>
      <Sequence from={SCENES.ending.start} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/notify.wav")} volume={0.22} />
      </Sequence>
    </AbsoluteFill>
  );
};
