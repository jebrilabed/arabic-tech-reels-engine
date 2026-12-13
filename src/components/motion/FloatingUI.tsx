import React from "react";
import { useCurrentFrame, useVideoConfig } from "remotion";
import {
  floatOffset,
  SPRING_ENTRY,
  springEntrance,
} from "../../utils/motionUtils";

export type FloatingUIProps = {
  readonly startFrame?: number;
  readonly entrance?: "bottom" | "top" | "left" | "right" | "scale" | "fade";
  readonly distance?: number;
  /** Vertical floating amplitude in px (0 disables float) */
  readonly floatDepth?: number;
  /** Floating cycles speed multiplier */
  readonly floatSpeed?: number;
  /** Subtle 3D tilt X/Y in degrees */
  readonly tiltX?: number;
  readonly tiltY?: number;
  readonly perspective?: number;
  readonly dir?: "rtl" | "ltr";
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
};

/**
 * Reusable floating widget / micro-card container with spring entrance,
 * gentle deterministic sine-wave hover, and optional 3D perspective tilt.
 */
export const FloatingUI: React.FC<FloatingUIProps> = ({
  startFrame = 0,
  entrance = "bottom",
  distance = 28,
  floatDepth = 6,
  floatSpeed = 0.65,
  tiltX = 0,
  tiltY = 0,
  perspective = 1000,
  dir,
  style,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const { opacity, transform: entranceTransform } = springEntrance(
    frame,
    fps,
    startFrame,
    entrance,
    SPRING_ENTRY,
    distance,
  );

  const bobY =
    floatDepth > 0 && frame >= startFrame
      ? floatOffset(frame - startFrame, fps, floatDepth, floatSpeed)
      : 0;

  const tiltTransform =
    tiltX !== 0 || tiltY !== 0
      ? `perspective(${perspective}px) rotateX(${tiltX}deg) rotateY(${tiltY}deg)`
      : "";

  const combinedTransform = [
    tiltTransform,
    entranceTransform !== "none" ? entranceTransform : "",
    bobY !== 0 ? `translateY(${bobY}px)` : "",
  ]
    .filter(Boolean)
    .join(" ");

  return (
    <div
      dir={dir}
      style={{
        opacity,
        transform: combinedTransform || undefined,
        ...style,
      }}
    >
      {children}
    </div>
  );
};
