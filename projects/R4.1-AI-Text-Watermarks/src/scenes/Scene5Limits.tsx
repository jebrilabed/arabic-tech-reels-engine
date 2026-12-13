import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { FloatingUI } from "../../../../src/components/motion/FloatingUI";
import { SpatialCamera } from "../../../../src/components/motion/SpatialCamera";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
  WindowCard,
} from "../components/ReelChrome";
import { EditDecayIcon } from "../components/Icons";

type SampleToken = {
  readonly word: string;
  readonly editedAtStep?: 1 | 2;
};

const SAMPLE_TOKENS: readonly SampleToken[] = [
  { word: "هذا" },
  { word: "النص" },
  { word: "يشرح", editedAtStep: 1 },
  { word: "فكرة" },
  { word: "العلامة", editedAtStep: 2 },
  { word: "المائية" },
  { word: "بشكل", editedAtStep: 2 },
  { word: "مبسّط" },
];

export const Scene5Limits: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = interpolate(
    frame,
    [SCENES.limits.start, SCENES.limits.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitProgress = interpolate(
    frame,
    [SCENES.limits.end - 10, SCENES.limits.end + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const enterY = interpolate(enterProgress, [0, 1], [26, 0]);
  const exitY = interpolate(exitProgress, [0, 1], [-22, 0]);

  // Subtle 12-frame impact shake synced to "بس انتبه" (f1360..f1372)
  const shakeLocal = frame - CUES.limitsWarn;
  const shakeActive = shakeLocal >= 0 && shakeLocal <= 12;
  const shakeDecay = shakeActive ? 1 - shakeLocal / 12 : 0;
  const shakeX = shakeActive ? Math.sin(shakeLocal * 2.1) * 7 * shakeDecay : 0;
  const shakeY = shakeActive ? Math.cos(shakeLocal * 2.6) * 4 * shakeDecay : 0;

  // Signal decay meter animation triggered at CUES.editingWeakens (f1567)
  const decayProgress = interpolate(
    frame,
    [CUES.editingWeakens - 14, CUES.editingWeakens + 16, CUES.editingWeakens + 46],
    [0, 0.52, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const signalPct = Math.round(
    interpolate(decayProgress, [0, 0.52, 1], [92, 66, 17], {
      extrapolateLeft: "clamp",
      extrapolateRight: "clamp",
    }),
  );

  const activeStep =
    decayProgress < 0.35 ? 0 : decayProgress < 0.78 ? 1 : 2;

  const activeWarning =
    frame >= CUES.editingWeakens - 20
      ? "decay"
      : frame >= CUES.absenceNotHuman
        ? "absence"
        : "author";

  const benchmarks = [
    { editLabel: "0% استبدال", rate: "~92%", color: BRAND_COLORS.cyan },
    { editLabel: "10% استبدال", rate: "66%", color: BRAND_COLORS.orange },
    { editLabel: "25% استبدال", rate: "17%", color: "#FF5F56" },
  ];

  // Show the decay simulator window gently from early in the scene so there is no empty void
  const meterSpring = spring({
    frame: Math.max(0, frame - (CUES.absenceNotHuman + 12)),
    fps,
    config: { damping: 16, stiffness: 185 },
  });

  return (
    <AbsoluteFill
      style={{
        opacity: enterProgress * exitProgress,
        transform: `translate(${shakeX}px, ${shakeY + enterY + exitY}px)`,
      }}
    >
      <SpatialCamera
        keyframes={[
          { frame: SCENES.limits.start, x: 0, y: 10, scale: 0.98 },
          { frame: CUES.absenceNotHuman, x: 0, y: 0, scale: 1.0 },
          { frame: CUES.editingWeakens + 24, x: 0, y: -6, scale: 1.016 },
          { frame: SCENES.limits.end, x: 0, y: 0, scale: 1.0 },
        ]}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 265,
            gap: 26,
          }}
        >
          <SectionHeader
            number="04"
            title="حدود العلامة المائية"
            subtitle="ما الذي لا تثبته العلامة؟"
            accentColor={BRAND_COLORS.orange}
            icon={<EditDecayIcon size={28} color={BRAND_COLORS.orange} />}
            startFrame={SCENES.limits.start}
          />

          {/* Warning 1: Does not identify author (visible from limitsWarn) */}
          <FloatingUI
            startFrame={CUES.limitsWarn + 4}
            entrance="right"
            floatDepth={4}
            tiltX={3}
            tiltY={-3}
          >
            <div
              style={{
                width: 880,
                borderRadius: 22,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid ${activeWarning === "author" ? BRAND_COLORS.orange : "rgba(255, 173, 36, 0.35)"}`,
                boxShadow:
                  activeWarning === "author"
                    ? "0 18px 46px rgba(0, 0, 0, 0.45), 0 0 26px rgba(255, 173, 36, 0.14)"
                    : "0 16px 40px rgba(0, 0, 0, 0.40)",
                padding: "26px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div
                dir="ltr"
                style={{
                  padding: "9px 18px",
                  borderRadius: 12,
                  backgroundColor: "rgba(255, 173, 36, 0.14)",
                  border: `1px solid ${BRAND_COLORS.orange}`,
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 20,
                  fontWeight: 700,
                  color: BRAND_COLORS.orange,
                  whiteSpace: "nowrap",
                }}
              >
                AUTHOR ≠ PROVEN
              </div>
              <div style={{ flex: 1 }}>
                <ArabicText
                  size={30}
                  weight={700}
                  align="right"
                  color={BRAND_COLORS.offWhite}
                >
                  وجود العلامة لا يحدد من كتب النص
                </ArabicText>
                <ArabicText
                  size={23}
                  weight={400}
                  align="right"
                  color={BRAND_COLORS.mutedGray}
                >
                  لا ترتبط بهوية الشخص أو حسابه
                </ArabicText>
              </div>
            </div>
          </FloatingUI>

          {/* Warning 2: Absence does not prove human authorship */}
          <FloatingUI
            startFrame={CUES.absenceNotHuman}
            entrance="left"
            floatDepth={4}
            tiltX={3}
            tiltY={3}
          >
            <div
              style={{
                width: 880,
                borderRadius: 22,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid ${activeWarning === "absence" ? BRAND_COLORS.orange : "rgba(255, 173, 36, 0.35)"}`,
                boxShadow:
                  activeWarning === "absence"
                    ? "0 18px 46px rgba(0, 0, 0, 0.45), 0 0 26px rgba(255, 173, 36, 0.14)"
                    : "0 16px 40px rgba(0, 0, 0, 0.40)",
                padding: "26px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div
                dir="ltr"
                style={{
                  padding: "9px 18px",
                  borderRadius: 12,
                  backgroundColor: "rgba(255, 173, 36, 0.14)",
                  border: `1px solid ${BRAND_COLORS.orange}`,
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 20,
                  fontWeight: 700,
                  color: BRAND_COLORS.orange,
                  whiteSpace: "nowrap",
                }}
              >
                ABSENCE ≠ HUMAN
              </div>
              <div style={{ flex: 1 }}>
                <ArabicText
                  size={30}
                  weight={700}
                  align="right"
                  color={BRAND_COLORS.offWhite}
                >
                  غياب العلامة لا يثبت أنه مكتوب بشريًا
                </ArabicText>
                <ArabicText
                  size={23}
                  weight={400}
                  align="right"
                  color={BRAND_COLORS.mutedGray}
                >
                  قد يكون النص قصيرًا أو من نموذج غير مفعّل
                </ArabicText>
              </div>
            </div>
          </FloatingUI>

          {/* Editing Decay Meter + Live Word-Swap Visual (Explicitly labeled as OpenAI 400-token eval) */}
          <div
            style={{
              opacity: meterSpring,
              transform: `translateY(${(1 - meterSpring) * 18}px)`,
            }}
          >
            <WindowCard
              title="signal-decay-eval · 400 tokens"
              badgeText="تقييم OpenAI (400 token)"
              badgeKind="illustrative"
              borderColor={
                activeWarning === "decay"
                  ? BRAND_COLORS.cyan
                  : "rgba(41, 221, 224, 0.35)"
              }
            >
              <div
                style={{
                  padding: "26px 28px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 18,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                  }}
                >
                  <span
                    dir="ltr"
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 40,
                      fontWeight: 700,
                      color:
                        activeStep === 0
                          ? BRAND_COLORS.cyan
                          : activeStep === 1
                            ? BRAND_COLORS.orange
                            : "#FF5F56",
                    }}
                  >
                    {signalPct}%
                  </span>
                  <ArabicText size={28} weight={700} align="right">
                    تعديل النص يضعف إشارة العلامة ويصعّب كشفها
                  </ArabicText>
                </div>

                {/* Live Word-Swap Token Strip visualizing editing impact */}
                <div
                  dir="rtl"
                  style={{
                    display: "flex",
                    flexWrap: "wrap",
                    gap: 10,
                    padding: "14px 16px",
                    borderRadius: 14,
                    backgroundColor: "#0B1020",
                    border: `1px solid ${CARD_BORDER}`,
                  }}
                >
                  {SAMPLE_TOKENS.map((tok, idx) => {
                    const isEdited =
                      tok.editedAtStep !== undefined &&
                      activeStep >= tok.editedAtStep;
                    const chipColor =
                      tok.editedAtStep === 1 ? BRAND_COLORS.orange : "#FF5F56";
                    return (
                      <span
                        key={`${tok.word}-${idx}`}
                        style={{
                          fontFamily: BRAND_FONTS.arabic,
                          fontSize: 22,
                          fontWeight: isEdited ? 700 : 500,
                          color: isEdited ? chipColor : BRAND_COLORS.offWhite,
                          backgroundColor: isEdited
                            ? `${chipColor}1F`
                            : "rgba(255,255,255,0.04)",
                          border: `1px solid ${isEdited ? chipColor : CARD_BORDER}`,
                          padding: "5px 14px",
                          borderRadius: 10,
                        }}
                      >
                        {isEdited ? `✎ ${tok.word}` : tok.word}
                      </span>
                    );
                  })}
                </div>

                {/* Animated Decay Progress Bar */}
                <div
                  style={{
                    width: "100%",
                    height: 22,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.06)",
                    border: `1px solid ${CARD_BORDER}`,
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${signalPct}%`,
                      height: "100%",
                      borderRadius: 999,
                      background:
                        activeStep === 0
                          ? BRAND_COLORS.cyan
                          : activeStep === 1
                            ? BRAND_COLORS.orange
                            : "#FF5F56",
                    }}
                  />
                </div>

                {/* 3 OpenAI 400-token Evaluation Benchmarks */}
                <div style={{ display: "flex", gap: 14 }}>
                  {benchmarks.map((item, idx) => {
                    const isActive = activeStep === idx;
                    return (
                      <div
                        key={item.editLabel}
                        style={{
                          flex: 1,
                          borderRadius: 14,
                          padding: "14px 14px",
                          backgroundColor: isActive
                            ? "rgba(255,255,255,0.07)"
                            : "#0B1020",
                          border: `1.5px solid ${isActive ? item.color : CARD_BORDER}`,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          gap: 4,
                        }}
                      >
                        <span
                          dir="ltr"
                          style={{
                            fontFamily: BRAND_FONTS.code,
                            fontSize: 30,
                            fontWeight: 700,
                            color: item.color,
                          }}
                        >
                          {item.rate}
                        </span>
                        <ArabicText
                          size={20}
                          weight={600}
                          color={BRAND_COLORS.mutedGray}
                        >
                          {item.editLabel}
                        </ArabicText>
                      </div>
                    );
                  })}
                </div>

                <ArabicText
                  size={21}
                  weight={500}
                  align="right"
                  color={BRAND_COLORS.orange}
                >
                  أرقام تقييم OpenAI على نصوص بطول 400 token — وليست دقة عامة لكل الكواشف
                </ArabicText>
              </div>
            </WindowCard>
          </div>
        </div>
      </SpatialCamera>
    </AbsoluteFill>
  );
};
