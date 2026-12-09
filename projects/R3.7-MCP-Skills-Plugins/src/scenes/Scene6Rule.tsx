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
} from "../components/Icons";

export const Scene6Rule: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.rule.start, SCENES.rule.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.rule.end - 12, SCENES.rule.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const rows = [
    {
      question: "بدك وصول؟",
      answer: "MCP",
      subtitle: "ربط كلود بالأدوات والخدمات",
      color: BRAND_COLORS.cyan,
      rowCue: CUES.ruleRow1,
      badgeCue: CUES.ruleMcp,
      icon: <AccessCardIcon size={30} color={BRAND_COLORS.cyan} />,
    },
    {
      question: "بدك طريقة شغل؟",
      answer: "Skill",
      subtitle: "دليل إجراءات وأسلوب عمل واضح",
      color: BRAND_COLORS.offWhite,
      rowCue: CUES.ruleRow2,
      badgeCue: CUES.ruleSkill,
      icon: <DocumentIcon size={30} color={BRAND_COLORS.offWhite} />,
    },
    {
      question: "بدك حزمة جاهزة؟",
      answer: "Plugin",
      subtitle: "تجميع قدرات ومشاركتها بسهولة",
      color: BRAND_COLORS.orange,
      rowCue: CUES.ruleRow3,
      badgeCue: CUES.rulePlugin,
      icon: <PackageIcon size={30} color={BRAND_COLORS.orange} />,
    },
  ];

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
      <div style={{ textAlign: "center" }}>
        <ArabicText size={54} weight={700} color={BRAND_COLORS.offWhite}>
          القاعدة البسيطة
        </ArabicText>
        <ArabicText size={25} weight={500} color={BRAND_COLORS.mutedGray}>
          اختر الأداة الصح حسب اللي بدك ياه
        </ArabicText>
      </div>

      {/* 3 Clean Visual Rows — each hidden until its spoken phrase */}
      <div style={{ display: "flex", flexDirection: "column", gap: 22 }}>
        {rows.map((row) => {
          const rowVisible = frame >= row.rowCue;
          const badgeVisible = frame >= row.badgeCue;

          const rowP = spring({
            frame: Math.max(0, frame - row.rowCue),
            fps,
            config: { damping: 15, stiffness: 195 },
          });
          const badgeP = spring({
            frame: Math.max(0, frame - row.badgeCue),
            fps,
            config: { damping: 12, stiffness: 240 },
          });

          if (!rowVisible) {
            return <div key={row.answer} style={{ width: 880, height: 132 }} />;
          }

          return (
            <div
              key={row.answer}
              style={{
                width: 880,
                height: 132,
                padding: "20px 28px",
                borderRadius: 22,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid ${badgeVisible ? row.color : CARD_BORDER}`,
                boxShadow: badgeVisible
                  ? `0 18px 42px rgba(0,0,0,0.45), 0 0 28px ${row.color}20`
                  : "0 12px 30px rgba(0,0,0,0.35)",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: rowP,
                transform: `translateY(${(1 - rowP) * 24}px)`,
              }}
            >
              {/* Left side: Answer Badge */}
              <div
                style={{
                  minWidth: 190,
                  padding: "14px 24px",
                  borderRadius: 16,
                  backgroundColor: badgeVisible
                    ? `${row.color}1F`
                    : "rgba(255,255,255,0.03)",
                  border: `1.5px solid ${badgeVisible ? row.color : CARD_BORDER}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  gap: 12,
                  opacity: badgeVisible ? badgeP : 0.2,
                  transform: `scale(${badgeVisible ? 0.85 + badgeP * 0.15 : 0.9})`,
                }}
              >
                {row.icon}
                <span
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 32,
                    fontWeight: 700,
                    color: row.color,
                  }}
                >
                  {row.answer}
                </span>
              </div>

              {/* Right side: Arabic Question */}
              <div style={{ textAlign: "right" }}>
                <ArabicText
                  size={36}
                  weight={700}
                  align="right"
                  color={BRAND_COLORS.offWhite}
                >
                  {row.question}
                </ArabicText>
                <ArabicText
                  size={22}
                  weight={500}
                  align="right"
                  color={BRAND_COLORS.mutedGray}
                >
                  {row.subtitle}
                </ArabicText>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
