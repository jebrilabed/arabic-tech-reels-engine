import React from "react";
import { Easing, interpolate, useCurrentFrame } from "remotion";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { detectRtl, tokenizeBidiText } from "./ArabicText";

export type SubtitleWord = {
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
};

export type SubtitleSegment = {
  readonly text: string;
  readonly startFrame: number;
  readonly endFrame: number;
  /** Optional per-word timing for karaoke-style highlight */
  readonly words?: readonly SubtitleWord[];
};

export type ReelSubtitlesProps = {
  readonly segments: readonly SubtitleSegment[];
  readonly accentColor?: "cyan" | "orange";
  /**
   * Distance from the bottom of the frame in px.
   * Default is REEL_SAFE_ZONE.bottom + 20 to sit safely above the UI safe zone.
   */
  readonly bottomOffset?: number;
};

/**
 * Audio-independent RTL-safe subtitle overlay.
 * Segments slide up into view on change and fade in quickly.
 */
export const ReelSubtitles: React.FC<ReelSubtitlesProps> = ({
  segments,
  accentColor = "cyan",
  bottomOffset = REEL_SAFE_ZONE.bottom + 20,
}) => {
  const frame = useCurrentFrame();

  const activeSegment = segments.find(
    (seg) => frame >= seg.startFrame && frame <= seg.endFrame,
  );

  if (!activeSegment) {
    return null;
  }

  // Slide-up + fade entrance per segment
  const fadeIn = interpolate(
    frame,
    [activeSegment.startFrame, activeSegment.startFrame + 8],
    [0, 1],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  const slideY = interpolate(
    frame,
    [activeSegment.startFrame, activeSegment.startFrame + 10],
    [18, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.bezier(0.16, 1, 0.3, 1),
    },
  );

  const activeHex =
    accentColor === "orange" ? BRAND_COLORS.orange : BRAND_COLORS.cyan;

  const isRtl = detectRtl(activeSegment.text);
  const tokens = tokenizeBidiText(activeSegment.text);

  const segDuration = Math.max(
    1,
    activeSegment.endFrame - activeSegment.startFrame,
  );

  return (
    <div
      style={{
        position: "absolute",
        left: REEL_SAFE_ZONE.horizontal,
        right: REEL_SAFE_ZONE.horizontal,
        bottom: bottomOffset,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: fadeIn,
        transform: `translateY(${slideY}px)`,
      }}
    >
      <div
        dir={isRtl ? "rtl" : "ltr"}
        lang={isRtl ? "ar" : "en"}
        style={{
          backgroundColor: "rgba(11, 16, 32, 0.90)",
          border: "1px solid rgba(41, 221, 224, 0.28)",
          borderRadius: 22,
          padding: "20px 32px",
          display: "flex",
          flexWrap: "wrap",
          justifyContent: "center",
          columnGap: 14,
          rowGap: 8,
          fontFamily: BRAND_FONTS.arabic,
          fontSize: 42,
          fontWeight: 600,
          lineHeight: 1.45,
          maxWidth: "100%",
          boxShadow: "0 16px 40px rgba(0, 0, 0, 0.5)",
        }}
      >
        {activeSegment.words && activeSegment.words.length > 0
          ? activeSegment.words.map((word, idx) => {
              const isActive =
                frame >= word.startFrame && frame <= word.endFrame;
              const isPast = frame > word.endFrame;
              const wordIsLtr = !detectRtl(word.text);

              return (
                <span
                  key={`${word.text}-${idx}`}
                  dir={wordIsLtr ? "ltr" : undefined}
                  style={{
                    display: "inline-block",
                    unicodeBidi: wordIsLtr ? "isolate" : undefined,
                    color: isActive
                      ? activeHex
                      : isPast
                        ? BRAND_COLORS.offWhite
                        : BRAND_COLORS.mutedGray,
                    transform: isActive ? "scale(1.07)" : "scale(1)",
                  }}
                >
                  {word.text}
                </span>
              );
            })
          : tokens.map((token, idx) => {
              const step = segDuration / tokens.length;
              const tStart = activeSegment.startFrame + idx * step;
              const tEnd = tStart + step;
              const isActive = frame >= tStart && frame <= tEnd;
              const isPast = frame > tEnd;

              return (
                <span
                  key={`${token.text}-${idx}`}
                  dir={token.isLtr ? "ltr" : undefined}
                  style={{
                    display: "inline-block",
                    unicodeBidi: token.isLtr ? "isolate" : undefined,
                    fontFamily: token.isUrl
                      ? BRAND_FONTS.code
                      : BRAND_FONTS.arabic,
                    color: isActive
                      ? activeHex
                      : isPast
                        ? BRAND_COLORS.offWhite
                        : BRAND_COLORS.mutedGray,
                    transform: isActive ? "scale(1.06)" : "scale(1)",
                  }}
                >
                  {token.text}
                </span>
              );
            })}
      </div>
    </div>
  );
};
