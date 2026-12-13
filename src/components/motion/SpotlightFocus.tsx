import React, { useId } from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { EASE_CINEMATIC } from "../../utils/motionUtils";

export type SpotlightTarget = {
  /** Frame when the spotlight locks onto this rectangle */
  readonly frame: number;
  readonly x: number;
  readonly y: number;
  readonly width: number;
  readonly height: number;
  readonly borderRadius?: number;
};

export type SpotlightFocusProps = {
  readonly targets: readonly SpotlightTarget[];
  readonly dimOpacity?: number;
  readonly dimColor?: string;
  readonly borderColor?: string;
  readonly showBorder?: boolean;
  readonly canvasWidth?: number;
  readonly canvasHeight?: number;
  readonly fadeInFrames?: number;
  readonly children?: React.ReactNode;
};

function interpolateTargetProp(
  frame: number,
  sorted: readonly SpotlightTarget[],
  pick: (t: SpotlightTarget) => number,
): number {
  if (sorted.length === 1 || frame <= sorted[0].frame) {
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
 * SVG-masked spotlight overlay that dims surrounding UI/docs while keeping
 * a crisp animated focus rectangle bright (powers Style C & Style I callouts).
 */
export const SpotlightFocus: React.FC<SpotlightFocusProps> = ({
  targets,
  dimOpacity = 0.68,
  dimColor = "#050814",
  borderColor = BRAND_COLORS.cyan,
  showBorder = true,
  canvasWidth = 1080,
  canvasHeight = 1920,
  fadeInFrames = 10,
  children,
}) => {
  const frame = useCurrentFrame();
  const rawMaskId = useId();
  const maskId = `spotlight-${rawMaskId.replace(/:/g, "")}`;

  if (targets.length === 0) {
    return null;
  }

  const sorted = [...targets].sort((a, b) => a.frame - b.frame);
  const startFrame = sorted[0].frame;

  const opacity =
    fadeInFrames > 0
      ? interpolate(frame, [startFrame, startFrame + fadeInFrames], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: EASE_CINEMATIC,
        })
      : frame >= startFrame
        ? 1
        : 0;

  if (opacity <= 0.01) {
    return null;
  }

  const x = interpolateTargetProp(frame, sorted, (t) => t.x);
  const y = interpolateTargetProp(frame, sorted, (t) => t.y);
  const width = interpolateTargetProp(frame, sorted, (t) => t.width);
  const height = interpolateTargetProp(frame, sorted, (t) => t.height);
  const borderRadius = interpolateTargetProp(
    frame,
    sorted,
    (t) => t.borderRadius ?? 14,
  );

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        pointerEvents: "none",
        opacity,
      }}
    >
      <svg
        width={canvasWidth}
        height={canvasHeight}
        style={{ position: "absolute", inset: 0 }}
      >
        <defs>
          <mask id={maskId}>
            <rect width={canvasWidth} height={canvasHeight} fill="white" />
            <rect
              x={x}
              y={y}
              width={Math.max(1, width)}
              height={Math.max(1, height)}
              rx={borderRadius}
              ry={borderRadius}
              fill="black"
            />
          </mask>
        </defs>
        <rect
          width={canvasWidth}
          height={canvasHeight}
          fill={dimColor}
          fillOpacity={dimOpacity}
          mask={`url(#${maskId})`}
        />
      </svg>

      {showBorder && (
        <div
          style={{
            position: "absolute",
            left: x,
            top: y,
            width,
            height,
            borderRadius,
            border: `2px solid ${borderColor}`,
            boxShadow: `0 0 28px ${borderColor}44`,
          }}
        />
      )}

      {children}
    </div>
  );
};
