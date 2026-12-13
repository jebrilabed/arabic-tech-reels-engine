import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { EASE_CINEMATIC } from "../../utils/motionUtils";

export type CameraKeyframe = {
  /** Frame number (relative to current Sequence) for this camera pose */
  readonly frame: number;
  /** Horizontal canvas pan offset in px (default 0) */
  readonly x?: number;
  /** Vertical canvas pan offset in px (default 0) */
  readonly y?: number;
  /** Camera zoom factor (default 1) */
  readonly scale?: number;
  /** Optional subtle camera roll in degrees (default 0) */
  readonly rotate?: number;
};

export type SpatialCameraProps = {
  readonly keyframes: readonly CameraKeyframe[];
  readonly origin?: string;
  readonly width?: number;
  readonly height?: number;
  readonly style?: React.CSSProperties;
  readonly children: React.ReactNode;
};

function interpolateSegment(
  frame: number,
  sorted: readonly CameraKeyframe[],
  pick: (kf: CameraKeyframe) => number,
): number {
  if (sorted.length === 1) {
    return pick(sorted[0]);
  }
  if (frame <= sorted[0].frame) {
    return pick(sorted[0]);
  }
  const last = sorted[sorted.length - 1];
  if (frame >= last.frame) {
    return pick(last);
  }

  for (let i = 0; i < sorted.length - 1; i++) {
    const a = sorted[i];
    const b = sorted[i + 1];
    if (frame >= a.frame && frame <= b.frame) {
      if (b.frame <= a.frame) {
        return pick(b);
      }
      return interpolate(frame, [a.frame, b.frame], [pick(a), pick(b)], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: EASE_CINEMATIC,
      });
    }
  }
  return pick(last);
}

/**
 * Virtual spatial camera rig for continuous canvas panning, zooming, and subtle roll.
 * Supports Style B (spatial camera-pan), Style C (doc zoom), and Style H transitions.
 */
export const SpatialCamera: React.FC<SpatialCameraProps> = ({
  keyframes,
  origin = "50% 50%",
  width = 1080,
  height = 1920,
  style,
  children,
}) => {
  const frame = useCurrentFrame();

  if (keyframes.length === 0) {
    return (
      <div style={{ width, height, position: "relative", ...style }}>
        {children}
      </div>
    );
  }

  const sorted = [...keyframes].sort((a, b) => a.frame - b.frame);
  const x = interpolateSegment(frame, sorted, (k) => k.x ?? 0);
  const y = interpolateSegment(frame, sorted, (k) => k.y ?? 0);
  const scale = interpolateSegment(frame, sorted, (k) => k.scale ?? 1);
  const rotate = interpolateSegment(frame, sorted, (k) => k.rotate ?? 0);

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        overflow: "hidden",
        ...style,
      }}
    >
      <div
        style={{
          width: "100%",
          height: "100%",
          position: "relative",
          transformOrigin: origin,
          transform: `translate3d(${x}px, ${y}px, 0) scale(${scale}) rotate(${rotate}deg)`,
        }}
      >
        {children}
      </div>
    </div>
  );
};
