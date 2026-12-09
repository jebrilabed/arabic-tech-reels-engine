import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import { CARD_BORDER, CARD_SURFACE } from "../components/ReelChrome";
import {
  AccessCardIcon,
  DocumentIcon,
  PackageIcon,
  UserBadgeIcon,
} from "../components/Icons";

export const Scene2Concepts: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.concepts.start, SCENES.concepts.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.concepts.end - 12, SCENES.concepts.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const cards = [
    {
      key: "MCP",
      ar: "تصريح الوصول",
      color: BRAND_COLORS.cyan,
      cue: CUES.conceptsMcp,
      icon: <AccessCardIcon size={32} color={BRAND_COLORS.cyan} />,
    },
    {
      key: "SKILLS",
      ar: "دليل الإجراءات",
      color: BRAND_COLORS.offWhite,
      cue: CUES.conceptsSkills,
      icon: <DocumentIcon size={32} color={BRAND_COLORS.offWhite} />,
    },
    {
      key: "PLUGINS",
      ar: "الحزمة الجاهزة",
      color: BRAND_COLORS.orange,
      cue: CUES.conceptsPlugins,
      icon: <PackageIcon size={32} color={BRAND_COLORS.orange} />,
    },
  ];

  const employeeProgress = spring({
    frame: Math.max(0, frame - CUES.conceptsEmployee),
    fps,
    config: { damping: 14, stiffness: 180 },
  });

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 90,
        gap: 32,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <div style={{ marginBottom: 8 }}>
        <ArabicText size={48} weight={700} color={BRAND_COLORS.offWhite}>
          خلطت بين 3 أشياء مختلفة
        </ArabicText>
      </div>

      {/* 3 Distinct Concept Cards */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        {cards.map((card, idx) => {
          const p = spring({
            frame: Math.max(0, frame - card.cue),
            fps,
            config: { damping: 14, stiffness: 210 },
          });
          const isVisible = frame >= card.cue;
          return (
            <div
              key={card.key}
              style={{
                width: 820,
                padding: "22px 28px",
                borderRadius: 20,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid ${isVisible ? card.color : CARD_BORDER}`,
                boxShadow: isVisible
                  ? `0 16px 40px rgba(0,0,0,0.45), 0 0 28px ${card.color}22`
                  : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: isVisible ? p : 0.14,
                transform: `translateX(${isVisible ? (1 - p) * (idx % 2 === 0 ? -40 : 40) : 0}px) scale(${isVisible ? 0.96 + p * 0.04 : 0.96})`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 18 }}>
                <div
                  style={{
                    width: 60,
                    height: 60,
                    borderRadius: 16,
                    backgroundColor: "rgba(255,255,255,0.04)",
                    border: `1px solid ${CARD_BORDER}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {card.icon}
                </div>
                <span
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 38,
                    fontWeight: 700,
                    color: card.color,
                    letterSpacing: 1.2,
                  }}
                >
                  {card.key}
                </span>
              </div>
              <ArabicText size={32} weight={600} color={BRAND_COLORS.offWhite}>
                {card.ar}
              </ArabicText>
            </div>
          );
        })}
      </div>

      {/* New Employee Metaphor Anchor */}
      <div
        style={{
          marginTop: 12,
          padding: "20px 32px",
          borderRadius: 20,
          backgroundColor: "rgba(41, 221, 224, 0.08)",
          border: `1.5px solid rgba(41, 221, 224, 0.45)`,
          display: "flex",
          alignItems: "center",
          gap: 18,
          opacity: employeeProgress,
          transform: `translateY(${(1 - employeeProgress) * 24}px) scale(${0.92 + employeeProgress * 0.08})`,
        }}
      >
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: "50%",
            backgroundColor: "rgba(41, 221, 224, 0.16)",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <UserBadgeIcon size={28} color={BRAND_COLORS.cyan} />
        </div>
        <div style={{ textAlign: "right" }}>
          <ArabicText size={32} weight={700} align="right" color={BRAND_COLORS.cyan}>
            مثال: موظف جديد (Claude)
          </ArabicText>
          <ArabicText
            size={22}
            weight={500}
            align="right"
            color={BRAND_COLORS.mutedGray}
          >
            شو بحتاج عشان يشتغل صح؟
          </ArabicText>
        </div>
      </div>
    </div>
  );
};
