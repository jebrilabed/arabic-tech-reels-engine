import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { staggerDelay } from "../../utils/motionUtils";
import { ArabicText } from "../typography/ArabicText";

export type StatItem = {
  readonly value: number;
  /** e.g. "%" | "x" | "M+" | "k" */
  readonly unit?: string;
  readonly label: string;
  readonly accentColor?: "cyan" | "orange";
};

export type StatCounterCardProps = {
  readonly stats: readonly StatItem[];
  readonly heading?: string;
  readonly width?: number;
  readonly animate?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Animated stat counter — spring-eased count-up with card glow on completion.
 */
export const StatCounterCard: React.FC<StatCounterCardProps> = ({
  stats,
  heading,
  width = 920,
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const countDuration = Math.round(1.5 * fps);

  // Heading spring entrance
  const headingSpring = animate
    ? spring({ frame, fps, config: { damping: 18, stiffness: 130 } })
    : 1;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        gap: 22,
        ...style,
      }}
    >
      {heading && (
        <ArabicText
          size={42}
          weight={700}
          color={BRAND_COLORS.offWhite}
          align="center"
          style={{
            opacity: animate ? Math.min(1, headingSpring * 1.4) : 1,
            transform: animate ? `translateY(${(1 - headingSpring) * 18}px)` : undefined,
          }}
        >
          {heading}
        </ArabicText>
      )}

      <div
        style={{
          display: "flex",
          flexWrap: "wrap",
          gap: 20,
          justifyContent: "center",
        }}
      >
        {stats.map((stat, i) => {
          const accent =
            stat.accentColor === "orange" ? BRAND_COLORS.orange : BRAND_COLORS.cyan;
          const delay = staggerDelay(i, 8);

          // Spring-eased card entrance
          const cardSpring = animate
            ? spring({
                frame: Math.max(0, frame - delay),
                fps,
                config: { damping: 18, stiffness: 150, mass: 0.9 },
              })
            : 1;
          const cardOpacity = animate ? Math.min(1, cardSpring * 1.6) : 1;
          const cardScale = animate ? 0.75 + cardSpring * 0.25 : 1;

          // Spring-eased count-up (not linear)
          const countSpring = animate
            ? spring({
                frame: Math.max(0, frame - delay),
                fps,
                config: { damping: 25, stiffness: 60, mass: 1.2 },
              })
            : 1;
          const count = animate
            ? Math.round(Math.min(1, countSpring) * stat.value)
            : stat.value;

          // Glow pulse after count completes
          const countComplete = frame > delay + countDuration;
          const glowPulse = countComplete
            ? 0.3 + (Math.sin(((frame - delay - countDuration) / fps) * Math.PI * 2 * 0.9) + 1) / 2 * 0.35
            : 0;

          return (
            <div
              key={i}
              style={{
                flex: "1 1 220px",
                borderRadius: 24,
                border: `1.5px solid ${accent}${Math.round((0.4 + glowPulse) * 255).toString(16).padStart(2, "0")}`,
                backgroundColor: "rgba(11, 16, 32, 0.80)",
                boxShadow: countComplete
                  ? `0 0 ${Math.round(glowPulse * 60)}px ${accent}${Math.round(glowPulse * 100).toString(16).padStart(2, "0")}`
                  : "none",
                padding: "36px 24px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 14,
                opacity: cardOpacity,
                transform: `scale(${cardScale})`,
              }}
            >
              {/* Spring-eased count-up number */}
              <div
                dir="ltr"
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 72,
                  fontWeight: 700,
                  color: accent,
                  lineHeight: 1,
                }}
              >
                {count.toLocaleString()}
                <span style={{ fontSize: 44 }}>{stat.unit ?? ""}</span>
              </div>

              {/* Label */}
              <ArabicText
                size={28}
                weight={500}
                color={BRAND_COLORS.mutedGray}
                align="center"
              >
                {stat.label}
              </ArabicText>
            </div>
          );
        })}
      </div>
    </div>
  );
};
