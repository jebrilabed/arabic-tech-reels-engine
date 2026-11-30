import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { staggerDelay } from "../../utils/motionUtils";
import { ArabicText } from "../typography/ArabicText";

export type Step = {
  readonly number?: number;
  readonly title: string;
  readonly description?: string;
};

export type StepListCardProps = {
  readonly heading?: string;
  readonly steps: readonly Step[];
  readonly accentColor?: "cyan" | "orange";
  readonly width?: number;
  readonly staggerFrames?: number;
  readonly animate?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Numbered step list for tutorials, workflows, and how-to guides.
 * Each step springs in from the right (RTL-aware) with a staggered delay.
 */
export const StepListCard: React.FC<StepListCardProps> = ({
  heading,
  steps,
  accentColor = "cyan",
  width = 920,
  staggerFrames = 7,
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const accent = accentColor === "orange" ? BRAND_COLORS.orange : BRAND_COLORS.cyan;

  // Heading spring entrance
  const headingSpring = animate
    ? spring({ frame, fps, config: { damping: 18, stiffness: 130, mass: 1 } })
    : 1;
  const headingOpacity = animate ? Math.min(1, headingSpring * 1.4) : 1;
  const headingY = animate ? (1 - headingSpring) * 20 : 0;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        width,
        display: "flex",
        flexDirection: "column",
        gap: 18,
        ...style,
      }}
    >
      {heading && (
        <ArabicText
          size={42}
          weight={700}
          color={BRAND_COLORS.offWhite}
          align="right"
          style={{
            opacity: headingOpacity,
            transform: `translateY(${headingY}px)`,
          }}
        >
          {heading}
        </ArabicText>
      )}

      {steps.map((step, i) => {
        const delay = staggerDelay(i, staggerFrames);

        // Row slide spring — RTL: slides from positive X (right edge)
        const rowSpring = animate
          ? spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: { damping: 20, stiffness: 140, mass: 1 },
            })
          : 1;
        const rowOpacity = animate ? Math.min(1, rowSpring * 1.5) : 1;
        const rowSlideX = animate ? (1 - rowSpring) * 48 : 0; // positive = from right

        // Number badge: scale pop with slight extra delay
        const badgeDelay = delay + 2;
        const badgeSpring = animate
          ? spring({
              frame: Math.max(0, frame - badgeDelay),
              fps,
              config: { damping: 12, stiffness: 220, mass: 0.7 },
            })
          : 1;
        const badgeScale = animate ? 0.3 + badgeSpring * 0.7 : 1;

        return (
          <div
            key={i}
            style={{
              display: "flex",
              flexDirection: "row",
              alignItems: "flex-start",
              gap: 20,
              backgroundColor: "rgba(11, 16, 32, 0.80)",
              border: `1.5px solid ${accent}35`,
              borderRadius: 22,
              padding: "24px 28px",
              opacity: rowOpacity,
              transform: `translateX(${rowSlideX}px)`,
            }}
          >
            {/* Number badge — LTR numerals, pops in with spring scale */}
            <div
              dir="ltr"
              style={{
                width: 56,
                height: 56,
                borderRadius: 16,
                backgroundColor: `${accent}22`,
                border: `2px solid ${accent}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: BRAND_FONTS.code,
                fontSize: 28,
                fontWeight: 700,
                color: accent,
                flexShrink: 0,
                transform: `scale(${badgeScale})`,
              }}
            >
              {step.number ?? i + 1}
            </div>

            {/* Text content */}
            <div
              style={{
                display: "flex",
                flexDirection: "column",
                gap: 8,
                flex: 1,
              }}
            >
              <ArabicText size={32} weight={600} color={BRAND_COLORS.offWhite} align="right">
                {step.title}
              </ArabicText>
              {step.description && (
                <ArabicText size={26} weight={400} color={BRAND_COLORS.mutedGray} align="right">
                  {step.description}
                </ArabicText>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
