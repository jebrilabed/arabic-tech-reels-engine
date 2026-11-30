import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { detectRtl, tokenizeBidiText } from "./ArabicText";

export type KineticTitleProps = {
  readonly text: string;
  /** Optional list of words/phrases to highlight in Cyan or Orange */
  readonly highlightTerms?: readonly string[];
  readonly highlightColor?: "cyan" | "orange";
  readonly size?: number;
  readonly delayFrames?: number;
  readonly staggerFrames?: number;
  readonly align?: "right" | "center" | "left";
  /** Draw an animated accent underline beneath highlighted terms */
  readonly highlightUnderline?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Word-level kinetic Arabic title.
 * Animates by bidi-safe word/phrase token (never splitting Arabic letters)
 * so ligatures and mixed English/URLs render accurately.
 */
export const KineticTitle: React.FC<KineticTitleProps> = ({
  text,
  highlightTerms = [],
  highlightColor = "cyan",
  size = 70,
  delayFrames = 0,
  staggerFrames = 3,
  align = "center",
  highlightUnderline = false,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const isRtl = detectRtl(text);
  const tokens = tokenizeBidiText(text);
  const accentHex =
    highlightColor === "orange" ? BRAND_COLORS.orange : BRAND_COLORS.cyan;

  const justifyContent =
    align === "center"
      ? "center"
      : align === "right"
        ? isRtl
          ? "flex-start"
          : "flex-end"
        : isRtl
          ? "flex-end"
          : "flex-start";

  return (
    <div
      dir={isRtl ? "rtl" : "ltr"}
      lang={isRtl ? "ar" : "en"}
      style={{
        display: "flex",
        flexWrap: "wrap",
        justifyContent,
        columnGap: 18,
        rowGap: 10,
        fontFamily: BRAND_FONTS.arabic,
        fontSize: size,
        fontWeight: 700,
        lineHeight: 1.28,
        color: BRAND_COLORS.offWhite,
        ...style,
      }}
    >
      {tokens.map((token, idx) => {
        const start = delayFrames + idx * staggerFrames;
        const end = start + Math.round(0.42 * fps);

        const opacity = interpolate(frame, [start, end], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        });

        const translateY = interpolate(frame, [start, end], [28, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });

        const wordScale = interpolate(frame, [start, end], [0.92, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.22, 1, 0.36, 1),
        });

        const isHighlighted = highlightTerms.some((term) =>
          token.text.toLowerCase().includes(term.toLowerCase()),
        );

        const underlineProgress =
          highlightUnderline && isHighlighted
            ? interpolate(frame, [start + 4, end + 6], [0, 1], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.bezier(0.22, 1, 0.36, 1),
              })
            : 0;

        return (
          <span
            key={`${token.text}-${idx}`}
            dir={token.isLtr ? "ltr" : undefined}
            style={{
              position: "relative",
              display: "inline-block",
              unicodeBidi: token.isLtr ? "isolate" : undefined,
              fontFamily: token.isUrl ? BRAND_FONTS.code : BRAND_FONTS.arabic,
              color: isHighlighted
                ? accentHex
                : token.isUrl
                  ? BRAND_COLORS.cyan
                  : BRAND_COLORS.offWhite,
              opacity,
              transform: `translateY(${translateY}px) scale(${wordScale})`,
            }}
          >
            {token.text}
            {highlightUnderline && isHighlighted && (
              <span
                style={{
                  position: "absolute",
                  left: 0,
                  right: 0,
                  bottom: -4,
                  height: 4,
                  borderRadius: 2,
                  backgroundColor: accentHex,
                  transform: `scaleX(${underlineProgress})`,
                  transformOrigin: token.isLtr ? "left" : "right",
                  boxShadow: `0 0 12px ${accentHex}`,
                }}
              />
            )}
          </span>
        );
      })}
    </div>
  );
};
