import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  SectionHeader,
  WindowCard,
} from "../components/ReelChrome";
import { GaugeIcon } from "../components/Icons";

export const Scene2Usage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.usage.start, SCENES.usage.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.usage.end - 12, SCENES.usage.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const pathActive = frame >= CUES.usageSettings;
  const usageActive = frame >= CUES.usagePage;
  const sessionActive = frame >= CUES.usageSession;
  const weeklyActive = frame >= CUES.usageWeekly;

  const sessionP = spring({
    frame: Math.max(0, frame - CUES.usageSession),
    fps,
    config: { damping: 16, stiffness: 170 },
  });
  const weeklyP = spring({
    frame: Math.max(0, frame - CUES.usageWeekly),
    fps,
    config: { damping: 16, stiffness: 170 },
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
        gap: 28,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="00"
        title="راقب استهلاكك"
        subtitle="قبل ما تتفاجأ بانتهاء الجلسة"
        accentColor={BRAND_COLORS.cyan}
        icon={<GaugeIcon size={30} color={BRAND_COLORS.cyan} />}
        startFrame={SCENES.usage.start}
      />

      {/* Breadcrumb Navigation Pill */}
      <div
        style={{
          width: 880,
          padding: "16px 24px",
          borderRadius: 18,
          backgroundColor: "#10172B",
          border: `1.5px solid ${usageActive ? BRAND_COLORS.cyan : CARD_BORDER}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: pathActive ? 1 : 0.35,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              backgroundColor: "rgba(255,255,255,0.05)",
              fontFamily: BRAND_FONTS.code,
              fontSize: 22,
              color: BRAND_COLORS.offWhite,
            }}
          >
            Settings
          </span>
          <span
            style={{
              fontFamily: BRAND_FONTS.code,
              fontSize: 22,
              color: BRAND_COLORS.mutedGray,
            }}
          >
            →
          </span>
          <span
            style={{
              padding: "8px 16px",
              borderRadius: 10,
              backgroundColor: usageActive
                ? "rgba(41, 221, 224, 0.16)"
                : "rgba(255,255,255,0.05)",
              border: `1px solid ${usageActive ? BRAND_COLORS.cyan : CARD_BORDER}`,
              fontFamily: BRAND_FONTS.code,
              fontSize: 22,
              fontWeight: 700,
              color: usageActive ? BRAND_COLORS.cyan : BRAND_COLORS.mutedGray,
            }}
          >
            Usage
          </span>
        </div>

        <ArabicText size={22} weight={600} color={BRAND_COLORS.mutedGray}>
          المسار داخل الحساب
        </ArabicText>
      </div>

      {/* Illustrative Usage Panel (explicitly labeled as illustrative, NOT a fake screenshot) */}
      <WindowCard
        title="claude.ai/settings/usage"
        badgeText="عرض توضيحي"
        badgeKind="illustrative"
        borderColor={sessionActive ? "rgba(41, 221, 224, 0.45)" : CARD_BORDER}
      >
        <div
          style={{
            padding: "26px 28px",
            display: "flex",
            flexDirection: "column",
            gap: 24,
          }}
        >
          {/* Current Session (5-hour rolling window) */}
          <div
            style={{
              padding: "20px 22px",
              borderRadius: 18,
              backgroundColor: sessionActive
                ? "rgba(41, 221, 224, 0.08)"
                : "rgba(255,255,255,0.025)",
              border: `1.5px solid ${
                sessionActive ? BRAND_COLORS.cyan : CARD_BORDER
              }`,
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
                  fontSize: 23,
                  fontWeight: 700,
                  color: BRAND_COLORS.cyan,
                }}
              >
                Current session · 5h window
              </span>
              <ArabicText size={24} weight={700} color={BRAND_COLORS.offWhite}>
                شريط الجلسة
              </ArabicText>
            </div>
            <div
              style={{
                width: "100%",
                height: 18,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.07)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.round((sessionActive ? sessionP : 0.08) * 68)}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: BRAND_COLORS.cyan,
                }}
              />
            </div>
            <ArabicText
              size={20}
              weight={500}
              align="right"
              color={BRAND_COLORS.mutedGray}
            >
              نافذة متجددة كل 5 ساعات من أول رسالة
            </ArabicText>
          </div>

          {/* Weekly Limits */}
          <div
            style={{
              padding: "20px 22px",
              borderRadius: 18,
              backgroundColor: weeklyActive
                ? "rgba(255, 173, 36, 0.08)"
                : "rgba(255,255,255,0.025)",
              border: `1.5px solid ${
                weeklyActive ? BRAND_COLORS.orange : CARD_BORDER
              }`,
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
                  fontSize: 23,
                  fontWeight: 700,
                  color: BRAND_COLORS.orange,
                }}
              >
                Weekly limits · 7d cycle
              </span>
              <ArabicText size={24} weight={700} color={BRAND_COLORS.offWhite}>
                الحد الأسبوعي
              </ArabicText>
            </div>
            <div
              style={{
                width: "100%",
                height: 18,
                borderRadius: 999,
                backgroundColor: "rgba(255,255,255,0.07)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  width: `${Math.round((weeklyActive ? weeklyP : 0.08) * 52)}%`,
                  height: "100%",
                  borderRadius: 999,
                  backgroundColor: BRAND_COLORS.orange,
                }}
              />
            </div>
            <ArabicText
              size={20}
              weight={500}
              align="right"
              color={BRAND_COLORS.mutedGray}
            >
              السقف الإجمالي للاستهلاك خلال الأسبوع
            </ArabicText>
          </div>
        </div>
      </WindowCard>
    </div>
  );
};
