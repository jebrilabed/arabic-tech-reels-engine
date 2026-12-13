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
import { BlueprintGrid } from "../../../../src/components/branding/BlueprintGrid";
import { FloatingUI } from "../../../../src/components/motion/FloatingUI";
import { SpatialCamera } from "../../../../src/components/motion/SpatialCamera";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
} from "../components/ReelChrome";
import { CheckCircleIcon, ShareArrowIcon } from "../components/Icons";

type RuleStep = {
  readonly num: string;
  readonly title: string;
  readonly subtitle: string;
  readonly cueFrame: number;
};

const RULES: readonly RuleStep[] = [
  {
    num: "01",
    title: "اكتب بصوتك",
    subtitle: "اجعل أسلوبك وصياغتك الشخصية هي الأساس",
    cueFrame: CUES.stepVoice,
  },
  {
    num: "02",
    title: "راجع كل جملة",
    subtitle: "دقّق المعلومات والسياق قبل الإرسال أو التسليم",
    cueFrame: CUES.stepReview,
  },
  {
    num: "03",
    title: "التزم بسياسة جامعتك أو شغلك",
    subtitle: "اتبع قواعد استخدام أدوات AI المعتمدة عندك",
    cueFrame: CUES.stepPolicy,
  },
];

export const Scene7Closing: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.closing.start, SCENES.closing.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const endFade = interpolate(
    frame,
    [SCENES.closing.end - 10, SCENES.closing.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const enterY = interpolate(enterOpacity, [0, 1], [24, 0]);

  const ctaSpring = spring({
    frame: Math.max(0, frame - CUES.shareCta),
    fps,
    config: { damping: 13, stiffness: 210 },
  });

  const ctaPulse =
    frame >= CUES.shareCta
      ? 1 + Math.sin(((frame - CUES.shareCta) / fps) * Math.PI * 2 * 1.1) * 0.025
      : 1;

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * endFade,
        transform: `translateY(${enterY}px)`,
      }}
    >
      <BlueprintGrid
        sectionTag="06 · ACTION PLAN"
        frameMeta="R4.1 · MOTION GRAPHICS"
        gridOpacity={0.055}
        orbitalRing
        orbitalDiameter={820}
        accentColor={BRAND_COLORS.cyan}
      />

      <SpatialCamera
        keyframes={[
          { frame: SCENES.closing.start, x: 0, y: 12, scale: 0.98 },
          { frame: CUES.stepPolicy, x: 0, y: 0, scale: 1.0 },
          { frame: CUES.shareCta + 20, x: 0, y: -4, scale: 1.02 },
        ]}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 285,
            gap: 30,
          }}
        >
          <SectionHeader
            number="06"
            title="الخلاصة العملية"
            subtitle="3 قواعد تحميك في الدراسة والعمل"
            accentColor={BRAND_COLORS.cyan}
            icon={<CheckCircleIcon size={28} color={BRAND_COLORS.cyan} />}
            startFrame={SCENES.closing.start}
          />

          {/* 3 Staggered Checklist Cards */}
          <div
            style={{
              width: 880,
              display: "flex",
              flexDirection: "column",
              gap: 18,
            }}
          >
            {RULES.map((rule) => {
              const active = frame >= rule.cueFrame;
              const pop = spring({
                frame: Math.max(0, frame - rule.cueFrame),
                fps,
                config: { damping: 15, stiffness: 195 },
              });
              return (
                <FloatingUI
                  key={rule.num}
                  startFrame={rule.cueFrame}
                  entrance="right"
                  floatDepth={3}
                  tiltX={2}
                >
                  <div
                    dir="rtl"
                    style={{
                      borderRadius: 22,
                      backgroundColor: CARD_SURFACE,
                      border: `1.5px solid ${active ? "rgba(41, 221, 224, 0.55)" : CARD_BORDER}`,
                      boxShadow: active
                        ? "0 16px 40px rgba(0,0,0,0.45), 0 0 26px rgba(41,221,224,0.10)"
                        : undefined,
                      padding: "20px 26px",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                      gap: 18,
                    }}
                  >
                    <div
                      dir="ltr"
                      style={{
                        width: 54,
                        height: 54,
                        borderRadius: 14,
                        backgroundColor: "rgba(41, 221, 224, 0.14)",
                        border: `1.5px solid ${BRAND_COLORS.cyan}`,
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontFamily: BRAND_FONTS.code,
                        fontSize: 24,
                        fontWeight: 700,
                        color: BRAND_COLORS.cyan,
                        flexShrink: 0,
                        transform: `scale(${0.85 + pop * 0.15})`,
                      }}
                    >
                      {rule.num}
                    </div>
                    <div style={{ flex: 1 }}>
                      <ArabicText size={31} weight={700} align="right">
                        {rule.title}
                      </ArabicText>
                      <ArabicText
                        size={22}
                        weight={400}
                        align="right"
                        color={BRAND_COLORS.mutedGray}
                      >
                        {rule.subtitle}
                      </ArabicText>
                    </div>
                    <CheckCircleIcon size={30} color={BRAND_COLORS.cyan} />
                  </div>
                </FloatingUI>
              );
            })}
          </div>

          {/* Share CTA Pill */}
          <div
            style={{
              marginTop: 8,
              opacity: ctaSpring,
              transform: `scale(${(0.88 + ctaSpring * 0.12) * ctaPulse})`,
            }}
          >
            <div
              dir="rtl"
              style={{
                display: "inline-flex",
                alignItems: "center",
                gap: 16,
                padding: "20px 36px",
                borderRadius: 999,
                background: `linear-gradient(135deg, ${BRAND_COLORS.orange}, #FFD060)`,
                boxShadow:
                  "0 18px 46px rgba(255, 173, 36, 0.32), 0 0 32px rgba(255, 173, 36, 0.24)",
              }}
            >
              <ArabicText
                size={31}
                weight={700}
                color={BRAND_COLORS.darkNavy}
              >
                ابعتها لحدا بيخاف من كواشف AI
              </ArabicText>
              <ShareArrowIcon size={28} color={BRAND_COLORS.darkNavy} />
            </div>
          </div>
        </div>
      </SpatialCamera>
    </AbsoluteFill>
  );
};
