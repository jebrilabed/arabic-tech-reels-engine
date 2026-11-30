import React from "react";
import { AbsoluteFill, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { EASE_CINEMATIC } from "../../utils/motionUtils";

export type SceneTransitionProps = {
  /** Total duration of this scene in frames */
  readonly durationInFrames: number;
  /** Frames for entrance transition (default 12) */
  readonly enterFrames?: number;
  /** Frames for exit transition (default 12) */
  readonly exitFrames?: number;
  /** Visual style of transition */
  readonly styleType?: "zoom-fade" | "slide-up" | "slide-left" | "reveal";
  readonly children: React.ReactNode;
};

/**
 * Smooth editorial scene wrapper that coordinates entrance and exit motion
 * without abrupt hard cuts or overlapping visual jumps.
 */
export const SceneTransition: React.FC<SceneTransitionProps> = ({
  durationInFrames,
  enterFrames = 12,
  exitFrames = 12,
  styleType = "zoom-fade",
  children,
}) => {
  const frame = useCurrentFrame();
  useVideoConfig();

  const enterProgress =
    enterFrames > 0
      ? interpolate(frame, [0, enterFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CINEMATIC,
        })
      : 1;

  const exitStart = Math.max(enterFrames, durationInFrames - exitFrames);
  const exitProgress =
    exitFrames > 0
      ? interpolate(frame, [exitStart, durationInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CINEMATIC,
        })
      : 0;

  const opacity = enterProgress * (1 - exitProgress);

  let transform = "none";
  if (styleType === "zoom-fade") {
    const scale = 0.96 + enterProgress * 0.04 + exitProgress * 0.03;
    const translateY = (1 - enterProgress) * 18 - exitProgress * 16;
    transform = `translateY(${translateY}px) scale(${scale})`;
  } else if (styleType === "slide-up") {
    const translateY = (1 - enterProgress) * 44 - exitProgress * 36;
    transform = `translateY(${translateY}px)`;
  } else if (styleType === "slide-left") {
    const translateX = (1 - enterProgress) * 56 - exitProgress * 48;
    transform = `translateX(${translateX}px)`;
  } else if (styleType === "reveal") {
    const scale = 1.03 - enterProgress * 0.03 - exitProgress * 0.02;
    transform = `scale(${scale})`;
  }

  return (
    <AbsoluteFill
      style={{
        opacity,
        transform,
        transformOrigin: "50% 50%",
      }}
    >
      {children}
    </AbsoluteFill>
  );
};
