import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import { CARD_BORDER, CARD_SURFACE } from "../components/ReelChrome";
import {
  AccessCardIcon,
  BookmarkIcon,
  DocumentIcon,
} from "../components/Icons";
import { HookHeroCard } from "./Scene1Hook";

export const Scene7Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const saveIn = spring({
    frame: Math.max(0, frame - SCENES.ending.start),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  // Sequential non-overlapping handoff into exact Frame 0 resting hero:
  // 1585-1600: Save CTA cleanly exits; 1600-1624: Frame 0 HookHeroCard eases in.
  const ctaExit = interpolate(frame, [CUES.loopMorph, CUES.loopMorph + 15], [1, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const loopIn = interpolate(
    frame,
    [CUES.loopMorph + 15, SCENES.ending.end - 7],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const ctaOpacity = ctaExit;
  const ctaScale = 0.96 + ctaExit * 0.04;

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {/* Save CTA + Skill/MCP recap card (first part of Scene 7) */}
      {ctaOpacity > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingBottom: 90,
            gap: 28,
            opacity: saveIn * ctaOpacity,
            transform: `scale(${(0.94 + saveIn * 0.06) * ctaScale})`,
          }}
        >
          <div
            style={{
              padding: "22px 38px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 173, 36, 0.14)",
              border: `2px solid ${BRAND_COLORS.orange}`,
              boxShadow: "0 18px 48px rgba(255, 173, 36, 0.2)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <BookmarkIcon size={32} color={BRAND_COLORS.orange} />
            <ArabicText size={40} weight={700} color={BRAND_COLORS.orange}>
              احفظ الفيديو
            </ArabicText>
          </div>

          <ArabicText size={32} weight={600} color={BRAND_COLORS.offWhite}>
            عشان ما تتلخبط بينهم المرة الجاي
          </ArabicText>

          {/* Relationship mini-card: Skill (طريقة) + MCP (وصول) */}
          <div
            style={{
              width: 780,
              padding: "22px 28px",
              borderRadius: 22,
              backgroundColor: CARD_SURFACE,
              border: `1.5px solid ${CARD_BORDER}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-around",
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <DocumentIcon size={28} color={BRAND_COLORS.offWhite} />
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 26,
                  fontWeight: 700,
                  color: BRAND_COLORS.offWhite,
                }}
              >
                Skill
              </span>
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 24,
                  color: BRAND_COLORS.mutedGray,
                }}
              >
                =
              </span>
              <ArabicText size={24} weight={600} color={BRAND_COLORS.mutedGray}>
                طريقة
              </ArabicText>
            </div>

            <span
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 28,
                color: BRAND_COLORS.cyan,
              }}
            >
              +
            </span>

            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <AccessCardIcon size={28} color={BRAND_COLORS.cyan} />
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 26,
                  fontWeight: 700,
                  color: BRAND_COLORS.cyan,
                }}
              >
                MCP
              </span>
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 24,
                  color: BRAND_COLORS.mutedGray,
                }}
              >
                =
              </span>
              <ArabicText size={24} weight={600} color={BRAND_COLORS.mutedGray}>
                وصول
              </ArabicText>
            </div>
          </div>
        </div>
      ) : null}

      {/* Seamless Loop Return: eases smoothly into the exact Frame 0 HookHeroCard */}
      {loopIn > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: loopIn,
            transform: `scale(${0.96 + loopIn * 0.04}) translateY(${(1 - loopIn) * 16}px)`,
          }}
        >
          <HookHeroCard
            skillLoaded={false}
            typedChars={0}
            failed={false}
            showWhy={false}
          />
        </div>
      ) : null}
    </div>
  );
};
