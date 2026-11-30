import React from "react";
import { spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { staggerDelay } from "../../utils/motionUtils";
import { ArabicText } from "../typography/ArabicText";

export type ComparisonSide = {
  readonly label: string;
  readonly items: readonly string[];
  readonly accent?: "cyan" | "orange" | "muted";
};

export type ComparisonSplitProps = {
  readonly title?: string;
  readonly leftSide: ComparisonSide;
  readonly rightSide: ComparisonSide;
  /** Layout orientation for the split */
  readonly layout?: "side-by-side" | "top-bottom";
  readonly width?: number;
  readonly height?: number;
  readonly animate?: boolean;
  /** Optional winning/recommended side to emphasize with subtle glow after reveal */
  readonly winnerSide?: "left" | "right" | null;
  readonly style?: React.CSSProperties;
};

const ACCENT_COLOR: Record<"cyan" | "orange" | "muted", string> = {
  cyan: BRAND_COLORS.cyan,
  orange: BRAND_COLORS.orange,
  muted: BRAND_COLORS.mutedGray,
};

/**
 * A/B or Before/After comparison card for educational and tool-review scenes.
 * Cards spring in from their respective sides; items stagger in top-to-bottom.
 */
export const ComparisonSplit: React.FC<ComparisonSplitProps> = ({
  title,
  leftSide,
  rightSide,
  layout = "side-by-side",
  width = 920,
  height,
  animate = true,
  winnerSide = null,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Title entrance
  const titleSpring = animate
    ? spring({ frame, fps, config: { damping: 18, stiffness: 130 } })
    : 1;

  // Left card springs from left; right card from right
  const leftSpring = animate
    ? spring({ frame: Math.max(0, frame - 2), fps, config: { damping: 20, stiffness: 140 } })
    : 1;
  const rightSpring = animate
    ? spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 20, stiffness: 140 } })
    : 1;

  const leftSlide = animate ? (1 - leftSpring) * -52 : 0;  // from left
  const rightSlide = animate ? (1 - rightSpring) * 52 : 0;  // from right

  const renderSide = (
    side: ComparisonSide,
    slideX: number,
    slideSpring: number,
    itemBaseDelay: number,
    sideKey: "left" | "right",
  ) => {
    const accent = ACCENT_COLOR[side.accent ?? "muted"];
    const isWinner = winnerSide === sideKey;
    const winnerGlow =
      isWinner && frame > itemBaseDelay + 14
        ? 0.22 + ((Math.sin((frame / fps) * Math.PI * 2 * 0.9) + 1) / 2) * 0.16
        : 0;
    return (
      <div
        style={{
          flex: 1,
          borderRadius: 22,
          border: `1.5px solid ${isWinner ? accent : `${accent}45`}`,
          backgroundColor: isWinner
            ? "rgba(15, 24, 46, 0.9)"
            : "rgba(11, 16, 32, 0.82)",
          boxShadow: isWinner
            ? `0 0 36px rgba(41, 221, 224, ${winnerGlow})`
            : undefined,
          padding: "34px 30px",
          display: "flex",
          flexDirection: "column",
          justifyContent: "flex-start",
          gap: 20,
          transform: `translateX(${slideX}px) scale(${isWinner && frame > itemBaseDelay + 14 ? 1.015 : 1})`,
          opacity: animate ? Math.min(1, slideSpring * 1.4) : 1,
        }}
      >
        {/* Label pill */}
        <div
          dir="rtl"
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
          }}
        >
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: accent,
              flexShrink: 0,
            }}
          />
          <span
            style={{
              fontFamily: BRAND_FONTS.arabic,
              fontSize: 30,
              fontWeight: 700,
              color: accent,
            }}
            dir="rtl"
            lang="ar"
          >
            {side.label}
          </span>
        </div>

        <div
          style={{
            width: "100%",
            height: 1.5,
            backgroundColor: `${accent}50`,
            borderRadius: 1,
          }}
        />

        {side.items.map((item, i) => {
          const delay = itemBaseDelay + staggerDelay(i, 5);
          const itemSpring = animate
            ? spring({
                frame: Math.max(0, frame - delay),
                fps,
                config: { damping: 18, stiffness: 150 },
              })
            : 1;
          const itemOpacity = animate ? Math.min(1, itemSpring * 1.5) : 1;
          const itemY = animate ? (1 - itemSpring) * 16 : 0;

          return (
            <div
              key={i}
              dir="rtl"
              lang="ar"
              style={{
                display: "flex",
                alignItems: "flex-start",
                gap: 14,
                opacity: itemOpacity,
                transform: `translateY(${itemY}px)`,
              }}
            >
              <span
                style={{
                  color: accent,
                  fontFamily: BRAND_FONTS.arabic,
                  fontSize: 26,
                  lineHeight: 1.6,
                  flexShrink: 0,
                  marginTop: 2,
                }}
              >
                {side.accent === "muted" ? "–" : "✓"}
              </span>
              <ArabicText size={28} color={BRAND_COLORS.offWhite} align="right">
                {item}
              </ArabicText>
            </div>
          );
        })}
      </div>
    );
  };

  return (
    <div
      style={{
        width,
        height,
        display: "flex",
        flexDirection: "column",
        gap: 22,
        ...style,
      }}
    >
      {title && (
        <ArabicText
          size={38}
          weight={700}
          color={BRAND_COLORS.offWhite}
          align="center"
          style={{
            opacity: animate ? Math.min(1, titleSpring * 1.4) : 1,
            transform: animate ? `translateY(${(1 - titleSpring) * 16}px)` : undefined,
          }}
        >
          {title}
        </ArabicText>
      )}
      <div
        style={{
          flex: 1,
          display: "flex",
          flexDirection: layout === "side-by-side" ? "row" : "column",
          gap: 20,
        }}
      >
        {renderSide(leftSide, leftSlide, leftSpring, 8, "left")}
        {renderSide(rightSide, rightSlide, rightSpring, 12, "right")}
      </div>
    </div>
  );
};
