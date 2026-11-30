/**
 * Reusable motion design utilities for professional Reel animations.
 * All helpers are pure functions — safe to call inside Remotion component renders.
 */
import { Easing, interpolate, spring } from "remotion";

// ─── Spring Presets ──────────────────────────────────────────────────────────

export const SPRING_GENTLE = {
  damping: 16,
  stiffness: 90,
  mass: 1,
} as const;

export const SPRING_SNAPPY = {
  damping: 22,
  stiffness: 200,
  mass: 0.8,
} as const;

export const SPRING_BOUNCY = {
  damping: 10,
  stiffness: 180,
  mass: 1,
} as const;

export const SPRING_ENTRY = {
  damping: 18,
  stiffness: 140,
  mass: 1,
} as const;

/** Smooth editorial spring with zero overshoot bounce */
export const SPRING_SMOOTH = {
  damping: 26,
  stiffness: 120,
  mass: 1,
} as const;

/** Quintic-out editorial easing curve for modern motion design */
export const EASE_CINEMATIC = Easing.bezier(0.22, 1, 0.36, 1);

/**
 * Subtle multi-axis camera drift for living compositions.
 * Returns CSS transform values `{ scale, x, y }`.
 */
export function cameraDrift(
  frame: number,
  durationInFrames: number,
  options?: {
    startScale?: number;
    endScale?: number;
    panX?: number;
    panY?: number;
  },
): { scale: number; x: number; y: number } {
  const {
    startScale = 1.0,
    endScale = 1.04,
    panX = 0,
    panY = -10,
  } = options ?? {};

  const progress = interpolate(frame, [0, Math.max(1, durationInFrames)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMATIC,
  });

  return {
    scale: startScale + (endScale - startScale) * progress,
    x: panX * progress,
    y: panY * progress,
  };
}

/**
 * Controlled parallax offset between background, midground, and foreground layers.
 */
export function parallaxOffset(
  progress: number,
  depth: "background" | "midground" | "foreground",
  rangePx = 40,
): number {
  const multiplier = depth === "background" ? 0.35 : depth === "midground" ? 0.7 : 1.0;
  return (1 - progress) * rangePx * multiplier;
}

// ─── Entrance Animations ─────────────────────────────────────────────────────

type EntranceDirection = "bottom" | "top" | "left" | "right" | "scale" | "fade";

type EntranceResult = {
  opacity: number;
  transform: string;
};

/**
 * Returns `{opacity, transform}` for a spring-based entrance.
 * `startFrame` is the first frame the element should start entering.
 */
export function springEntrance(
  frame: number,
  fps: number,
  startFrame: number,
  direction: EntranceDirection = "bottom",
  config: { damping?: number; stiffness?: number; mass?: number } = SPRING_ENTRY,
  distance = 32,
): EntranceResult {
  const sp = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config,
  });

  const opacity = interpolate(
    frame,
    [startFrame, startFrame + Math.round(0.25 * fps)],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) },
  );

  let transform = "";
  switch (direction) {
    case "bottom":
      transform = `translateY(${(1 - sp) * distance}px)`;
      break;
    case "top":
      transform = `translateY(${(sp - 1) * distance}px)`;
      break;
    case "left":
      transform = `translateX(${(sp - 1) * distance}px)`;
      break;
    case "right":
      transform = `translateX(${(1 - sp) * distance}px)`;
      break;
    case "scale":
      transform = `scale(${0.7 + sp * 0.3})`;
      break;
    case "fade":
    default:
      transform = "none";
  }

  return { opacity: direction === "scale" ? Math.min(1, opacity * 1.5) : opacity, transform };
}

// ─── Stagger ─────────────────────────────────────────────────────────────────

/**
 * Returns the frame offset for the i-th item in a staggered list.
 */
export function staggerDelay(index: number, perItemFrames = 6): number {
  return index * perItemFrames;
}

// ─── Parallax / Float ────────────────────────────────────────────────────────

/**
 * Sine-wave vertical offset for a subtle floating / breathing animation.
 * depth controls amplitude (px), speed controls cycle frequency.
 */
export function floatOffset(frame: number, fps: number, depth = 6, speed = 0.7): number {
  return Math.sin((frame / fps) * Math.PI * speed) * depth;
}

/**
 * Subtle zoom from scale 1 to `maxScale` using a spring, for background parallax.
 */
export function backgroundZoom(frame: number, fps: number, maxScale = 1.03): number {
  const sp = spring({ frame, fps, config: SPRING_GENTLE });
  return 1 + (maxScale - 1) * Math.min(sp, 1);
}

// ─── Pulse / Glow ────────────────────────────────────────────────────────────

/**
 * Oscillating opacity between `min` and `max` — useful for glow pulse or CTA blink.
 */
export function pulseOpacity(
  frame: number,
  fps: number,
  min = 0.5,
  max = 1.0,
  speed = 1.2,
): number {
  return min + ((Math.sin((frame / fps) * Math.PI * 2 * speed) + 1) / 2) * (max - min);
}

// ─── Exit Animations ─────────────────────────────────────────────────────────

/**
 * Returns `{opacity, transform}` for a smooth fade-out exit starting at `exitFrame`.
 */
export function springExit(
  frame: number,
  fps: number,
  exitFrame: number,
  direction: EntranceDirection = "top",
  distance = 24,
): EntranceResult {
  const elapsed = frame - exitFrame;
  const duration = Math.round(0.3 * fps);

  const opacity = interpolate(frame, [exitFrame, exitFrame + duration], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  const t = interpolate(elapsed, [0, duration], [0, distance], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.in(Easing.quad),
  });

  let transform = "";
  switch (direction) {
    case "top":
      transform = `translateY(${-t}px)`;
      break;
    case "bottom":
      transform = `translateY(${t}px)`;
      break;
    case "scale":
      transform = `scale(${1 - (1 - 0.85) * (elapsed / duration)})`;
      break;
    default:
      transform = "none";
  }

  return { opacity, transform };
}
