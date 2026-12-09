import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import { CARD_BORDER, CARD_SURFACE } from "../components/ReelChrome";
import { ShareArrowIcon } from "../components/Icons";
import { HookHeroCard } from "./Scene1Hook";

export const Scene9Ending: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterP = spring({
    frame: Math.max(0, frame - SCENES.ending.start),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  // Sequential non-overlapping handoff into exact Frame 0 HookHeroCard
  const ctaExit = interpolate(
    frame,
    [CUES.loopMorph, CUES.loopMorph + 14],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const loopIn = interpolate(
    frame,
    [CUES.loopMorph + 14, SCENES.ending.end - 6],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const habits = [
    "New Chat لكل مهمة",
    "رسالة واضحة",
    "Projects",
    "Effort أقل",
    "Connectors ضرورية فقط",
  ];

  return (
    <div style={{ position: "absolute", inset: 0 }}>
      {ctaExit > 0.01 ? (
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
            opacity: enterP * ctaExit,
            scale: `${(0.94 + enterP * 0.06) * (0.96 + ctaExit * 0.04)}`,
          }}
        >
          <div
            style={{
              padding: "22px 38px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 173, 36, 0.14)",
              border: `2px solid ${BRAND_COLORS.orange}`,
              boxShadow: "0 18px 48px rgba(255, 173, 36, 0.22)",
              display: "flex",
              alignItems: "center",
              gap: 16,
            }}
          >
            <ShareArrowIcon size={32} color={BRAND_COLORS.orange} />
            <ArabicText size={38} weight={700} color={BRAND_COLORS.orange}>
              ابعت الفيديو لصاحبك
            </ArabicText>
          </div>

          <ArabicText size={32} weight={600} color={BRAND_COLORS.offWhite}>
            اللي ليمته دايماً بخلص بسرعة
          </ArabicText>

          {/* Compact 5-Tip Recap Card */}
          <div
            dir="rtl"
            style={{
              width: 840,
              padding: "22px 24px",
              borderRadius: 22,
              backgroundColor: CARD_SURFACE,
              border: `1.5px solid ${CARD_BORDER}`,
              display: "flex",
              flexWrap: "wrap",
              justifyContent: "center",
              gap: 12,
            }}
          >
            {habits.map((h, i) => (
              <div
                key={h}
                style={{
                  padding: "10px 18px",
                  borderRadius: 12,
                  backgroundColor: "rgba(41, 221, 224, 0.08)",
                  border: `1px solid rgba(41, 221, 224, 0.35)`,
                  display: "flex",
                  alignItems: "center",
                  gap: 8,
                }}
              >
                <span
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 18,
                    fontWeight: 700,
                    color: BRAND_COLORS.cyan,
                  }}
                >
                  0{i + 1}
                </span>
                <ArabicText size={21} weight={600} color={BRAND_COLORS.offWhite}>
                  {h}
                </ArabicText>
              </div>
            ))}
          </div>
        </div>
      ) : null}

      {loopIn > 0.01 ? (
        <div
          style={{
            position: "absolute",
            inset: 0,
            opacity: loopIn,
            scale: `${0.96 + loopIn * 0.04}`,
            translate: `0px ${(1 - loopIn) * 16}px`,
          }}
        >
          <HookHeroCard burning={false} showMyth={false} showHabits={false} />
        </div>
      ) : null}
    </div>
  );
};
