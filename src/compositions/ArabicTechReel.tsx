import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { z } from "zod";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../config/brand";
import { BRAND_FONTS } from "../config/fonts";
import { BrandCharacter } from "../components/character/BrandCharacter";

export const arabicTechReelSchema = z.object({
  badgeText: z.string(),
  titleText: z.string(),
  subtitleText: z.string(),
});

export type ArabicTechReelProps = z.infer<typeof arabicTechReelSchema>;

/**
 * Milestone 1 foundation composition (1080x1920, 30 FPS, 60s).
 * Tests Dark Navy background, IBM Plex Sans Arabic RTL typography,
 * official brand colors, and BrandCharacter rendering.
 */
export const ArabicTechReel: React.FC<ArabicTechReelProps> = ({
  badgeText,
  titleText,
  subtitleText,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const titleOpacity = interpolate(frame, [6, Math.round(0.7 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

  const titleTranslateY = interpolate(
    frame,
    [6, Math.round(0.7 * fps)],
    [28, 0],
    {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
      easing: Easing.spring({ damping: 20, stiffness: 130 }),
    },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND_COLORS.darkNavy,
        fontFamily: BRAND_FONTS.arabic,
        overflow: "hidden",
      }}
    >
      {/* Subtle editorial grid background */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `linear-gradient(to right, rgba(41, 221, 224, 0.045) 1px, transparent 1px),
            linear-gradient(to bottom, rgba(41, 221, 224, 0.045) 1px, transparent 1px)`,
          backgroundSize: "72px 72px",
          maskImage:
            "radial-gradient(circle at 50% 45%, black 35%, transparent 85%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 45%, black 35%, transparent 85%)",
        }}
      />

      {/* Safe-zone content layout */}
      <div
        dir="rtl"
        lang="ar"
        style={{
          position: "absolute",
          top: REEL_SAFE_ZONE.top,
          bottom: REEL_SAFE_ZONE.bottom,
          left: REEL_SAFE_ZONE.horizontal,
          right: REEL_SAFE_ZONE.horizontal,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Top Header + Arabic Title */}
        <Interactive.Div
          name="Arabic Header"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            textAlign: "center",
            gap: 24,
            opacity: titleOpacity,
            translate: `0px ${titleTranslateY}px`,
          }}
        >
          {/* Secondary accent pill */}
          <div
            style={{
              padding: "10px 26px",
              borderRadius: 999,
              border: `1.5px solid ${BRAND_COLORS.orange}`,
              backgroundColor: "rgba(255, 173, 36, 0.12)",
              color: BRAND_COLORS.orange,
              fontSize: 28,
              fontWeight: 600,
            }}
          >
            {badgeText}
          </div>

          {/* Main Arabic Title */}
          <h1
            style={{
              margin: 0,
              color: BRAND_COLORS.offWhite,
              fontSize: 74,
              fontWeight: 700,
              lineHeight: 1.25,
            }}
          >
            {titleText}
          </h1>

          {/* Accent divider */}
          <div
            style={{
              width: 140,
              height: 4,
              borderRadius: 2,
              backgroundColor: BRAND_COLORS.cyan,
            }}
          />

          {/* Secondary Subtitle */}
          <p
            style={{
              margin: 0,
              color: BRAND_COLORS.mutedGray,
              fontSize: 34,
              fontWeight: 400,
              lineHeight: 1.5,
              maxWidth: 820,
            }}
          >
            {subtitleText}
          </p>
        </Interactive.Div>

        {/* Official Brand Character Test Placement */}
        <Interactive.Div
          name="Brand Character"
          style={{
            display: "flex",
            alignItems: "flex-end",
            justifyContent: "center",
          }}
        >
          <BrandCharacter framing="full-body" height={900} glow animate />
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
