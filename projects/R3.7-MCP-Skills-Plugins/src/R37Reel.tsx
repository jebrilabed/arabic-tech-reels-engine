import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";
import { CUES, R37_DURATION_FRAMES, SCENES } from "./timeline";
import {
  BackdropGrid,
  MinimalCaptionPill,
  TopProgressPill,
} from "./components/ReelChrome";
import { Scene1Hook } from "./scenes/Scene1Hook";
import { Scene2Concepts } from "./scenes/Scene2Concepts";
import { Scene3Mcp } from "./scenes/Scene3Mcp";
import { Scene4Skills } from "./scenes/Scene4Skills";
import { Scene5Plugins } from "./scenes/Scene5Plugins";
import { Scene6Rule } from "./scenes/Scene6Rule";
import { Scene7Ending } from "./scenes/Scene7Ending";

/**
 * R3.7 — MCP vs Skills vs Plugins
 * 1080x1920 @ 30fps, 1631 frames (54.367s), seamless visual & audio loop.
 */
export const R37Reel: React.FC = () => {
  const frame = useCurrentFrame();

  // Subtle ambient music bed ducked well under voiceover + smooth loop fades
  const musicVolume = interpolate(
    frame,
    [0, 20, R37_DURATION_FRAMES - 20, R37_DURATION_FRAMES],
    [0.02, 0.11, 0.11, 0.02],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill>
      {/* Seamless background grid & controlled radial lighting */}
      <BackdropGrid />

      {/* Top 3-segment concept indicator */}
      <TopProgressPill />

      {/* 7 Voiceover-Synchronized Scenes */}
      {frame < SCENES.hook.end + 4 ? <Scene1Hook /> : null}
      {frame >= SCENES.concepts.start && frame < SCENES.concepts.end + 4 ? (
        <Scene2Concepts />
      ) : null}
      {frame >= SCENES.mcp.start && frame < SCENES.mcp.end + 4 ? (
        <Scene3Mcp />
      ) : null}
      {frame >= SCENES.skills.start && frame < SCENES.skills.end + 4 ? (
        <Scene4Skills />
      ) : null}
      {frame >= SCENES.plugins.start && frame < SCENES.plugins.end + 4 ? (
        <Scene5Plugins />
      ) : null}
      {frame >= SCENES.rule.start && frame < SCENES.rule.end + 4 ? (
        <Scene6Rule />
      ) : null}
      {frame >= SCENES.ending.start ? <Scene7Ending /> : null}

      {/* Minimal key-phrase caption pill */}
      <MinimalCaptionPill />

      {/* Primary Voiceover — 100% preserved, untouched */}
      <Audio
        src={staticFile("projects/R3.7-MCP-Skills-Plugins/voiceover.mp3")}
        volume={1}
      />

      {/* Subtle ambient tech bed */}
      <Audio
        src={staticFile("audio/music/tech-cinematic-ambient.wav")}
        volume={musicVolume}
        loop
      />

      {/* Targeted, purposeful SFX synced to key narrative events */}
      <Sequence from={CUES.hookFailed} durationInFrames={30}>
        <Audio src={staticFile("audio/sfx/impact.wav")} volume={0.35} />
      </Sequence>
      <Sequence from={SCENES.concepts.start} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.mcpBadge} durationInFrames={35}>
        <Audio src={staticFile("audio/sfx/dataflow.wav")} volume={0.25} />
      </Sequence>
      <Sequence from={SCENES.skills.start} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.2} />
      </Sequence>
      <Sequence from={CUES.pluginBundle} durationInFrames={25}>
        <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.24} />
      </Sequence>
      <Sequence from={CUES.ruleMcp} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/click.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.ruleSkill} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/click.wav")} volume={0.22} />
      </Sequence>
      <Sequence from={CUES.rulePlugin} durationInFrames={20}>
        <Audio src={staticFile("audio/sfx/notify.wav")} volume={0.24} />
      </Sequence>
    </AbsoluteFill>
  );
};
