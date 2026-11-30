import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BRAND_COLORS } from "../../config/brand";

export type CursorWaypoint = {
  readonly frame: number;
  readonly x: number;
  readonly y: number;
  /** Trigger a click press + ripple starting at this frame */
  readonly click?: boolean;
};

export type AnimatedCursorProps = {
  readonly waypoints: readonly CursorWaypoint[];
  readonly accentColor?: string;
  readonly size?: number;
};

/**
 * Animated pointer with smooth eased movement between waypoints
 * and a visual click ripple effect.
 */
export const AnimatedCursor: React.FC<AnimatedCursorProps> = ({
  waypoints,
  accentColor = BRAND_COLORS.cyan,
  size = 42,
}) => {
  const frame = useCurrentFrame();

  if (waypoints.length === 0) {
    return null;
  }

  const frames = waypoints.map((w) => w.frame);
  const xs = waypoints.map((w) => w.x);
  const ys = waypoints.map((w) => w.y);

  const x =
    waypoints.length === 1
      ? xs[0]
      : interpolate(frame, frames, xs, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });

  const y =
    waypoints.length === 1
      ? ys[0]
      : interpolate(frame, frames, ys, {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.inOut(Easing.cubic),
        });

  // Find the most recent click waypoint within a 16-frame ripple window
  const activeClick = waypoints.find(
    (w) => w.click && frame >= w.frame && frame <= w.frame + 16,
  );

  const rippleProgress = activeClick
    ? interpolate(frame, [activeClick.frame, activeClick.frame + 16], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.out(Easing.cubic),
      })
    : 0;

  const pressScale = activeClick
    ? interpolate(
        frame,
        [activeClick.frame, activeClick.frame + 4, activeClick.frame + 10],
        [1, 0.82, 1],
        { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
      )
    : 1;

  return (
    <div
      style={{
        position: "absolute",
        left: x,
        top: y,
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      {activeClick && (
        <div
          style={{
            position: "absolute",
            left: -26,
            top: -26,
            width: 52,
            height: 52,
            borderRadius: "50%",
            border: `3px solid ${accentColor}`,
            opacity: 1 - rippleProgress,
            scale: `${0.35 + rippleProgress * 1.45}`,
          }}
        />
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 24 24"
        style={{
          scale: `${pressScale}`,
          filter: "drop-shadow(0 6px 12px rgba(0,0,0,0.55))",
        }}
      >
        <path
          d="M4 2L20 12.5L12.6 14.3L15.6 20.8L12.7 22L9.7 15.5L4 19.5V2Z"
          fill={BRAND_COLORS.offWhite}
          stroke={BRAND_COLORS.darkNavy}
          strokeWidth={1.8}
          strokeLinejoin="round"
        />
      </svg>
    </div>
  );
};
