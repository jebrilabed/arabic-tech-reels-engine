import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { backgroundZoom, floatOffset } from "../../utils/motionUtils";

export type ReelBackgroundProps = {
  /** Show subtle cyan editorial grid overlay */
  readonly showGrid?: boolean;
  /** Optional subtle radial accent glow position */
  readonly accentGlow?: "top" | "center" | "bottom" | "none";
  /** Enable subtle background zoom-in (scale 1→1.03) for depth */
  readonly subtleZoom?: boolean;
  /** Enable floating glow Y-axis sine animation */
  readonly floatingGlow?: boolean;
  /** Enable subtle deterministic ambient light particles */
  readonly ambientParticles?: boolean;
  /** Enable secondary moving orange/cyan gradient orb for depth */
  readonly dualGradientLight?: boolean;
};

const GLOW_POSITION: Record<
  Exclude<ReelBackgroundProps["accentGlow"], undefined | "none">,
  { x: string; baseY: number }
> = {
  top: { x: "50%", baseY: 18 },
  center: { x: "50%", baseY: 48 },
  bottom: { x: "50%", baseY: 78 },
};

type ParticleSpec = {
  readonly baseX: number;
  readonly baseY: number;
  readonly size: number;
  readonly speed: number;
  readonly phase: number;
  readonly driftX: number;
  readonly color: string;
  readonly baseOpacity: number;
};

// Deterministic ambient particles (pure, no Math.random)
const PARTICLES: readonly ParticleSpec[] = Array.from({ length: 16 }, (_, i) => ({
  baseX: ((i * 73 + 17) % 92) + 4,
  baseY: ((i * 137 + 29) % 88) + 6,
  size: (i % 3) * 1.5 + 2.5,
  speed: 0.25 + (i % 4) * 0.12,
  phase: i * 1.1,
  driftX: (i % 2 === 0 ? 1 : -1) * (10 + (i % 5) * 4),
  color: i % 4 === 0 ? BRAND_COLORS.orange : BRAND_COLORS.cyan,
  baseOpacity: 0.16 + (i % 3) * 0.09,
}));

/**
 * Shared Dark Navy (#0B1020) editorial backdrop for all Reel categories.
 * Supports subtle zoom parallax, floating gradient lights, and deterministic ambient particles.
 */
export const ReelBackground: React.FC<ReelBackgroundProps> = ({
  showGrid = true,
  accentGlow = "center",
  subtleZoom = true,
  floatingGlow = true,
  ambientParticles = false,
  dualGradientLight = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const zoom = subtleZoom ? backgroundZoom(frame, fps, 1.035) : 1;
  const glowFloat =
    floatingGlow && accentGlow !== "none"
      ? floatOffset(frame, fps, 28, 0.35)
      : 0;

  const glowPos = accentGlow !== "none" ? GLOW_POSITION[accentGlow] : null;
  const glowY = glowPos ? glowPos.baseY + (glowFloat / 1920) * 100 : 0;
  const glowX = glowPos ? glowPos.x : "50%";

  // Secondary orbital gradient light
  const t = frame / fps;
  const orb1X = 24 + Math.sin(t * 0.45) * 14;
  const orb1Y = 22 + Math.cos(t * 0.35) * 8;
  const orb2X = 76 + Math.cos(t * 0.4) * 12;
  const orb2Y = 74 + Math.sin(t * 0.3) * 9;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_COLORS.darkNavy,
        overflow: "hidden",
      }}
    >
      {/* Grid layer — scales with background for depth */}
      {showGrid && (
        <div
          style={{
            position: "absolute",
            inset: "-4%",
            backgroundImage: `linear-gradient(to right, rgba(41, 221, 224, 0.045) 1px, transparent 1px),
              linear-gradient(to bottom, rgba(41, 221, 224, 0.045) 1px, transparent 1px)`,
            backgroundSize: "72px 72px",
            maskImage:
              "radial-gradient(circle at 50% 45%, black 35%, transparent 85%)",
            WebkitMaskImage:
              "radial-gradient(circle at 50% 45%, black 35%, transparent 85%)",
            transform: `scale(${zoom})`,
            transformOrigin: "50% 50%",
          }}
        />
      )}

      {/* Dual moving ambient gradient lights */}
      {dualGradientLight && (
        <>
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(circle at ${orb1X}% ${orb1Y}%, rgba(41, 221, 224, 0.085) 0%, rgba(11, 16, 32, 0) 48%)`,
              pointerEvents: "none",
            }}
          />
          <div
            style={{
              position: "absolute",
              inset: 0,
              background: `radial-gradient(circle at ${orb2X}% ${orb2Y}%, rgba(255, 173, 36, 0.055) 0%, rgba(11, 16, 32, 0) 44%)`,
              pointerEvents: "none",
            }}
          />
        </>
      )}

      {/* Primary floating accent glow */}
      {accentGlow !== "none" && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            background: `radial-gradient(circle at ${glowX} ${glowY}%, rgba(41, 221, 224, 0.11) 0%, rgba(11, 16, 32, 0) 60%)`,
            pointerEvents: "none",
          }}
        />
      )}

      {/* Deterministic ambient particles */}
      {ambientParticles &&
        PARTICLES.map((p, i) => {
          const yOffset = Math.sin(t * p.speed + p.phase) * 26;
          const xOffset = Math.cos(t * p.speed * 0.8 + p.phase) * p.driftX;
          const alpha =
            p.baseOpacity * (0.65 + 0.35 * Math.sin(t * p.speed * 1.4 + p.phase));

          return (
            <div
              key={i}
              style={{
                position: "absolute",
                left: `${p.baseX}%`,
                top: `${p.baseY}%`,
                width: p.size,
                height: p.size,
                borderRadius: "50%",
                backgroundColor: p.color,
                opacity: alpha,
                transform: `translate(${xOffset}px, ${yOffset}px)`,
                boxShadow: `0 0 ${p.size * 3}px ${p.color}`,
                pointerEvents: "none",
              }}
            />
          );
        })}
    </AbsoluteFill>
  );
};
