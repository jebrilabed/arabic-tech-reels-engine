import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
} from "../components/ReelChrome";
import { MessageListIcon } from "../components/Icons";

export const Scene4Messages: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.messages.start, SCENES.messages.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.messages.end - 12, SCENES.messages.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const scatteredMsgs = [
    { text: "1. اكتبلي تقرير عن الموضوع", offset: 0 },
    { text: "2. قصدي يكون بالعربي", offset: 16 },
    { text: "3. نسيت أقولك خليه مختصر", offset: 32 },
    { text: "4. عدّل الفقرة الثانية كمان", offset: 48 },
  ];

  const combinedActive = frame >= CUES.msgCombined;
  const combinedP = spring({
    frame: Math.max(0, frame - CUES.msgCombined),
    fps,
    config: { damping: 14, stiffness: 195 },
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
        gap: 24,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="02"
        title="الرسائل المتفرقة"
        subtitle="التوضيحات المتكررة بتستهلك أدوار وسياق إضافي"
        accentColor={BRAND_COLORS.cyan}
        icon={<MessageListIcon size={30} color={BRAND_COLORS.cyan} />}
        startFrame={SCENES.messages.start}
      />

      {/* Top Card: Fragmented Messages */}
      <div
        style={{
          width: 880,
          padding: "22px 24px",
          borderRadius: 22,
          backgroundColor: CARD_SURFACE,
          border: `1.5px solid rgba(255, 173, 36, 0.45)`,
          display: "flex",
          flexDirection: "column",
          gap: 12,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              fontFamily: BRAND_FONTS.code,
              fontSize: 19,
              fontWeight: 700,
              color: BRAND_COLORS.orange,
            }}
          >
            ✕ FRAGMENTED TURNS
          </span>
          <ArabicText size={24} weight={700} color={BRAND_COLORS.orange}>
            رسائل متقطعة وتوضيح كل شوي
          </ArabicText>
        </div>

        <div
          dir="rtl"
          style={{
            display: "grid",
            gridTemplateColumns: "1fr 1fr",
            gap: 12,
          }}
        >
          {scatteredMsgs.map((msg) => {
            const trigger = CUES.msgScattered + msg.offset;
            const visible = frame >= trigger;
            const p = spring({
              frame: Math.max(0, frame - trigger),
              fps,
              config: { damping: 15, stiffness: 220 },
            });
            return (
              <div
                key={msg.text}
                style={{
                  padding: "12px 16px",
                  borderRadius: 14,
                  backgroundColor: "rgba(255, 173, 36, 0.08)",
                  border: `1px solid rgba(255, 173, 36, 0.35)`,
                  opacity: visible ? p : 0.16,
                  translate: `0px ${visible ? (1 - p) * 14 : 10}px`,
                }}
              >
                <ArabicText
                  size={21}
                  weight={600}
                  align="right"
                  color={BRAND_COLORS.offWhite}
                >
                  {msg.text}
                </ArabicText>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Card: One Clear Consolidated Prompt */}
      <div
        style={{
          width: 880,
          padding: "24px 26px",
          borderRadius: 22,
          backgroundColor: combinedActive
            ? "rgba(41, 221, 224, 0.09)"
            : CARD_SURFACE,
          border: `1.5px solid ${
            combinedActive ? BRAND_COLORS.cyan : CARD_BORDER
          }`,
          boxShadow: combinedActive
            ? "0 20px 50px rgba(0,0,0,0.45), 0 0 34px rgba(41, 221, 224, 0.14)"
            : "none",
          display: "flex",
          flexDirection: "column",
          gap: 14,
          opacity: combinedActive ? combinedP : 0.25,
          translate: `0px ${combinedActive ? (1 - combinedP) * 20 : 14}px`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(41, 221, 224, 0.16)",
              border: `1px solid ${BRAND_COLORS.cyan}`,
              fontFamily: BRAND_FONTS.code,
              fontSize: 18,
              fontWeight: 700,
              color: BRAND_COLORS.cyan,
            }}
          >
            ✓ 1 CLEAR PROMPT
          </span>
          <ArabicText size={28} weight={700} color={BRAND_COLORS.cyan}>
            اجمع طلبك برسالة واضحة ومتكاملة
          </ArabicText>
        </div>

        <div
          style={{
            display: "flex",
            gap: 12,
          }}
        >
          {[
            { title: "الهدف", desc: "شو المطلوب بالضبط" },
            { title: "السياق", desc: "المعطيات والقيود" },
            { title: "الصيغة", desc: "اللغة والطول والشكل" },
          ].map((part) => (
            <div
              key={part.title}
              style={{
                flex: 1,
                padding: "14px 14px",
                borderRadius: 14,
                backgroundColor: "rgba(255,255,255,0.04)",
                border: `1px solid rgba(41, 221, 224, 0.35)`,
                textAlign: "right",
              }}
            >
              <ArabicText
                size={23}
                weight={700}
                align="right"
                color={BRAND_COLORS.offWhite}
              >
                {part.title}
              </ArabicText>
              <ArabicText
                size={19}
                weight={500}
                align="right"
                color={BRAND_COLORS.mutedGray}
              >
                {part.desc}
              </ArabicText>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
