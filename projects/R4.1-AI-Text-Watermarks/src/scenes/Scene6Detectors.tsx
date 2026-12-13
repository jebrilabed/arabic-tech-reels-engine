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
  CARD_SURFACE,
  SectionHeader,
} from "../components/ReelChrome";
import {
  ClaudeSparkIcon,
  MagnifierScanIcon,
  OpenAiRingIcon,
  ShieldLockIcon,
  WatermarkSealIcon,
} from "../components/Icons";

export const Scene6Detectors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = interpolate(
    frame,
    [SCENES.detectors.start, SCENES.detectors.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitProgress = interpolate(
    frame,
    [SCENES.detectors.end - 10, SCENES.detectors.end + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const enterY = interpolate(enterProgress, [0, 1], [26, 0]);
  const exitY = interpolate(exitProgress, [0, 1], [-22, 0]);

  const leftCardPop = spring({
    frame: Math.max(0, frame - CUES.aiDetectorVs),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  const rightCardPop = spring({
    frame: Math.max(0, frame - CUES.watermarkCheck),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  // Animated guess gauge for generic AI % detector (oscillating uncertainty)
  const guessPct = Math.round(
    64 + Math.sin(((frame - SCENES.detectors.start) / fps) * Math.PI * 1.3) * 14,
  );

  // Subtle verification scan pulse on the Watermark Check card
  const scanPulse =
    frame >= CUES.watermarkCheck
      ? ((frame - CUES.watermarkCheck) % 48) / 48
      : 0;

  return (
    <AbsoluteFill
      style={{
        opacity: enterProgress * exitProgress,
        transform: `translateY(${enterY + exitY}px)`,
      }}
    >
      <SpatialCamera
        keyframes={[
          { frame: SCENES.detectors.start, x: 0, y: 10, scale: 0.98 },
          { frame: CUES.watermarkCheck, x: 0, y: 0, scale: 1.0 },
          { frame: CUES.anthropicGate, x: 0, y: -6, scale: 1.015 },
          { frame: SCENES.detectors.end, x: 0, y: 0, scale: 1.0 },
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
            gap: 28,
          }}
        >
          <SectionHeader
            number="05"
            title="كاشف AI مقابل فحص العلامة"
            subtitle="الفرق بين التخمين العام والفحص المخصص"
            accentColor={BRAND_COLORS.cyan}
            icon={<ShieldLockIcon size={28} color={BRAND_COLORS.cyan} />}
            startFrame={SCENES.detectors.start}
          />

          {/* Visual At-a-Glance Comparison: AI % Estimator vs. Official Watermark Verification */}
          <div
            dir="rtl"
            style={{
              display: "flex",
              gap: 20,
              width: 880,
            }}
          >
            {/* Side A: Generic AI % Detector (Visual Uncertainty Gauge) */}
            <div
              style={{
                flex: 1,
                borderRadius: 22,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid rgba(255, 173, 36, 0.55)`,
                padding: "26px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                opacity: leftCardPop,
                transform: `translateX(${(1 - leftCardPop) * 32}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <ArabicText size={28} weight={700} color={BRAND_COLORS.orange}>
                  كاشف نسبة AI
                </ArabicText>
                <MagnifierScanIcon size={26} color={BRAND_COLORS.orange} />
              </div>

              {/* At-a-glance Probability Guess Gauge */}
              <div
                style={{
                  borderRadius: 14,
                  backgroundColor: "#0B1020",
                  border: `1px solid rgba(255, 173, 36, 0.35)`,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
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
                      fontSize: 26,
                      fontWeight: 700,
                      color: BRAND_COLORS.orange,
                    }}
                  >
                    ~{guessPct}% AI?
                  </span>
                  <ArabicText size={19} color={BRAND_COLORS.mutedGray}>
                    تقدير احتمالي بعد الكتابة
                  </ArabicText>
                </div>
                <div
                  style={{
                    width: "100%",
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.06)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      width: `${guessPct}%`,
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: BRAND_COLORS.orange,
                    }}
                  />
                </div>
              </div>

              <ArabicText size={22} weight={600} align="right">
                • تخمين أسلوبي بدون مرجع من الشركة
              </ArabicText>
              <ArabicText size={22} align="right" color={BRAND_COLORS.orange}>
                • ✕ لا يفحص العلامة المائية
              </ArabicText>
            </div>

            {/* Side B: Dedicated Watermark Verification (No unconfirmed key mechanics) */}
            <div
              style={{
                flex: 1,
                borderRadius: 22,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid rgba(41, 221, 224, 0.55)`,
                padding: "26px 24px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
                opacity: rightCardPop,
                transform: `translateX(${(1 - rightCardPop) * -32}px)`,
              }}
            >
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                }}
              >
                <ArabicText size={28} weight={700} color={BRAND_COLORS.cyan}>
                  فحص العلامة المائية
                </ArabicText>
                <WatermarkSealIcon size={26} color={BRAND_COLORS.cyan} />
              </div>

              {/* At-a-glance Company Provenance Check Flow */}
              <div
                style={{
                  borderRadius: 14,
                  backgroundColor: "#0B1020",
                  border: `1px solid rgba(41, 221, 224, 0.35)`,
                  padding: "14px 16px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 10,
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
                      fontSize: 18,
                      fontWeight: 700,
                      color: BRAND_COLORS.cyan,
                    }}
                  >
                    OFFICIAL CHECK
                  </span>
                  <ArabicText size={19} color={BRAND_COLORS.mutedGray}>
                    فحص مخصص من الشركة
                  </ArabicText>
                </div>
                <div
                  style={{
                    position: "relative",
                    width: "100%",
                    height: 10,
                    borderRadius: 999,
                    backgroundColor: "rgba(255,255,255,0.06)",
                    overflow: "hidden",
                  }}
                >
                  <div
                    style={{
                      position: "absolute",
                      top: 0,
                      left: `${scanPulse * 78}%`,
                      width: "28%",
                      height: "100%",
                      borderRadius: 999,
                      backgroundColor: BRAND_COLORS.cyan,
                    }}
                  />
                </div>
              </div>

              <ArabicText size={22} weight={600} align="right">
                • يتحقق من الإشارة المضمّنة بالنص
              </ArabicText>
              <ArabicText size={22} align="right" color={BRAND_COLORS.cyan}>
                • ✓ مقصور على مؤسسات معتمدة
              </ArabicText>
            </div>
          </div>

          {/* Restricted Access Card 1: OpenAI Detector */}
          <FloatingUI
            startFrame={CUES.openAiGate}
            entrance="bottom"
            floatDepth={4}
            tiltX={3}
          >
            <div
              style={{
                width: 880,
                borderRadius: 22,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid rgba(41, 221, 224, 0.5)`,
                boxShadow: "0 18px 44px rgba(0, 0, 0, 0.45)",
                padding: "26px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <ShieldLockIcon size={28} color={BRAND_COLORS.cyan} />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 18,
                    fontWeight: 700,
                    color: BRAND_COLORS.cyan,
                    backgroundColor: "rgba(41, 221, 224, 0.14)",
                    border: `1px solid ${BRAND_COLORS.cyan}`,
                    padding: "7px 15px",
                    borderRadius: 999,
                    whiteSpace: "nowrap",
                  }}
                >
                  APPROVED ORGS
                </span>
              </div>

              <div style={{ flex: 1 }}>
                <div
                  dir="rtl"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 6,
                  }}
                >
                  <OpenAiRingIcon size={24} color={BRAND_COLORS.cyan} />
                  <ArabicText size={29} weight={700} align="right">
                    كاشف OpenAI للنص
                  </ArabicText>
                </div>
                <ArabicText
                  size={23}
                  weight={500}
                  align="right"
                  color={BRAND_COLORS.mutedGray}
                >
                  متاح لمؤسسات معتمدة بعد مراجعة الطلب
                </ArabicText>
              </div>
            </div>
          </FloatingUI>

          {/* Restricted Access Card 2: Anthropic Detector */}
          <FloatingUI
            startFrame={CUES.anthropicGate}
            entrance="bottom"
            floatDepth={4}
            tiltX={3}
          >
            <div
              style={{
                width: 880,
                borderRadius: 22,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid rgba(255, 173, 36, 0.5)`,
                boxShadow: "0 18px 44px rgba(0, 0, 0, 0.45)",
                padding: "26px 28px",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                gap: 18,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <ShieldLockIcon size={28} color={BRAND_COLORS.orange} />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 18,
                    fontWeight: 700,
                    color: BRAND_COLORS.orange,
                    backgroundColor: "rgba(255, 173, 36, 0.14)",
                    border: `1px solid ${BRAND_COLORS.orange}`,
                    padding: "7px 15px",
                    borderRadius: 999,
                    whiteSpace: "nowrap",
                  }}
                >
                  PRIVATE PREVIEW
                </span>
              </div>

              <div style={{ flex: 1 }}>
                <div
                  dir="rtl"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 10,
                    marginBottom: 6,
                  }}
                >
                  <ClaudeSparkIcon size={24} color={BRAND_COLORS.orange} />
                  <ArabicText size={29} weight={700} align="right">
                    كاشف Anthropic للعلامة
                  </ArabicText>
                </div>
                <ArabicText
                  size={23}
                  weight={500}
                  align="right"
                  color={BRAND_COLORS.mutedGray}
                >
                  متاح بمعاينة خاصة لمؤسسات مؤهلة
                </ArabicText>
              </div>
            </div>
          </FloatingUI>
        </div>
      </SpatialCamera>
    </AbsoluteFill>
  );
};
