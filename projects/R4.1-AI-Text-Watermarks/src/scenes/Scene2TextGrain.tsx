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
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
  WindowCard,
} from "../components/ReelChrome";
import { MagnifierScanIcon, OpenAiRingIcon } from "../components/Icons";

export const Scene2TextGrain: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.textGrain.start, SCENES.textGrain.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.textGrain.end - 10, SCENES.textGrain.end + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const enterY = interpolate(enterOpacity, [0, 1], [24, 0]);
  const exitY = interpolate(exitOpacity, [0, 1], [-20, 0]);

  const checkProgress = spring({
    frame: Math.max(0, frame - CUES.openAiTextGrain),
    fps,
    config: { damping: 15, stiffness: 190 },
  });

  const caveatProgress = spring({
    frame: Math.max(0, frame - CUES.unconfirmedReason),
    fps,
    config: { damping: 16, stiffness: 185 },
  });

  const hiddenCharsCleared = frame >= CUES.noHiddenChars;
  const spacesCleared = frame >= CUES.noInvisibleSpaces;
  const focusStage =
    frame >= CUES.unconfirmedReason
      ? "caveat"
      : frame >= CUES.openAiTextGrain
        ? "textGrain"
        : "scanner";

  return (
    <AbsoluteFill
      style={{
        opacity: enterOpacity * exitOpacity,
        transform: `translateY(${enterY + exitY}px)`,
      }}
    >
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          paddingTop: 270,
          gap: 30,
        }}
      >
        <SectionHeader
          number="01"
          title="محارف خفية بعد النسخ؟"
          subtitle="موقف OpenAI الرسمي حول textGrain"
          accentColor={BRAND_COLORS.cyan}
          icon={<MagnifierScanIcon size={28} color={BRAND_COLORS.cyan} />}
          startFrame={SCENES.textGrain.start}
        />

        {/* Top Clipboard Inspection Strip (Illustrative) */}
        <div
          style={{
            opacity: focusStage === "scanner" ? 1 : 0.65,
          }}
        >
          <WindowCard
            title="clipboard-inspector — unicode-scan"
            badgeText="عرض توضيحي"
            badgeKind="illustrative"
            borderColor={
              focusStage === "scanner"
                ? "rgba(255, 173, 36, 0.55)"
                : "rgba(255, 173, 36, 0.25)"
            }
          >
            <div
              style={{
                padding: "24px 28px",
                display: "flex",
                flexDirection: "column",
                gap: 16,
              }}
            >
              <div
                dir="ltr"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  padding: "16px 20px",
                  borderRadius: 14,
                  backgroundColor: "#0A1020",
                  border: `1px solid ${CARD_BORDER}`,
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 22,
                  color: BRAND_COLORS.offWhite,
                }}
              >
                <span>
                  {"Hello"}
                  <span
                    style={{
                      color: BRAND_COLORS.orange,
                      backgroundColor: "rgba(255,173,36,0.18)",
                      padding: "3px 10px",
                      margin: "0 6px",
                      borderRadius: 6,
                      fontSize: 18,
                    }}
                  >
                    [U+200B / NBSP?]
                  </span>
                  {"world"}
                </span>
                <span
                  dir="rtl"
                  style={{
                    fontFamily: BRAND_FONTS.arabic,
                    fontSize: 20,
                    color: BRAND_COLORS.orange,
                    fontWeight: 700,
                  }}
                >
                  ليست من textGrain
                </span>
              </div>
              <ArabicText
                size={25}
                weight={500}
                align="right"
                color={BRAND_COLORS.mutedGray}
              >
                ظهور محارف غريبة أحيانًا بعد النسخ لا يعني وجود علامة textGrain
              </ArabicText>
            </div>
          </WindowCard>
        </div>

        {/* Official OpenAI textGrain Fact Card */}
        <FloatingUI
          startFrame={CUES.openAiTextGrain}
          entrance="bottom"
          floatDepth={4}
          tiltX={3}
        >
          <div
            style={{
              width: 880,
              borderRadius: 22,
              backgroundColor: CARD_SURFACE,
              border: `2px solid ${focusStage === "textGrain" ? BRAND_COLORS.cyan : "rgba(41, 221, 224, 0.35)"}`,
              boxShadow:
                focusStage === "textGrain"
                  ? "0 20px 56px rgba(0,0,0,0.55), 0 0 36px rgba(41, 221, 224, 0.18)"
                  : "0 16px 40px rgba(0,0,0,0.45)",
              padding: "30px 30px",
              display: "flex",
              flexDirection: "column",
              gap: 20,
              opacity: checkProgress * (focusStage === "caveat" ? 0.72 : 1),
              transform:
                focusStage === "textGrain" ? "scale(1.01)" : "scale(1)",
            }}
          >
            <div
              style={{
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                <OpenAiRingIcon size={28} color={BRAND_COLORS.cyan} />
                <span
                  dir="ltr"
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 26,
                    fontWeight: 700,
                    color: BRAND_COLORS.cyan,
                  }}
                >
                  OpenAI · textGrain
                </span>
              </div>
              <span
                style={{
                  fontFamily: BRAND_FONTS.arabic,
                  fontSize: 19,
                  color: BRAND_COLORS.mutedGray,
                }}
              >
                التصريح الرسمي
              </span>
            </div>

            {/* 2 Clear Verification Rows */}
            <div style={{ display: "flex", gap: 18 }}>
              <div
                style={{
                  flex: 1,
                  borderRadius: 16,
                  padding: "22px 22px",
                  backgroundColor: hiddenCharsCleared
                    ? "rgba(41, 221, 224, 0.12)"
                    : "rgba(255,255,255,0.03)",
                  border: `1.5px solid ${hiddenCharsCleared ? BRAND_COLORS.cyan : CARD_BORDER}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  dir="ltr"
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 38,
                    fontWeight: 700,
                    color: BRAND_COLORS.cyan,
                  }}
                >
                  0
                </span>
                <ArabicText size={27} weight={700} align="right">
                  لا يضيف محارف خفية
                </ArabicText>
                <ArabicText
                  size={22}
                  align="right"
                  color={BRAND_COLORS.mutedGray}
                >
                  لا رموز مخفية ولا Tokens إضافية
                </ArabicText>
              </div>

              <div
                style={{
                  flex: 1,
                  borderRadius: 16,
                  padding: "22px 22px",
                  backgroundColor: spacesCleared
                    ? "rgba(41, 221, 224, 0.12)"
                    : "rgba(255,255,255,0.03)",
                  border: `1.5px solid ${spacesCleared ? BRAND_COLORS.cyan : CARD_BORDER}`,
                  display: "flex",
                  flexDirection: "column",
                  gap: 8,
                }}
              >
                <span
                  dir="ltr"
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 38,
                    fontWeight: 700,
                    color: BRAND_COLORS.cyan,
                  }}
                >
                  0
                </span>
                <ArabicText size={27} weight={700} align="right">
                  ولا مسافات غير مرئية
                </ArabicText>
                <ArabicText
                  size={22}
                  align="right"
                  color={BRAND_COLORS.mutedGray}
                >
                  العلامة داخل اختيار الكلمات نفسه
                </ArabicText>
              </div>
            </div>
          </div>
        </FloatingUI>

        {/* Explicit Caveat Strip at f533 */}
        <div
          style={{
            width: 880,
            borderRadius: 20,
            backgroundColor: "rgba(255, 173, 36, 0.14)",
            border: `2px solid ${BRAND_COLORS.orange}`,
            boxShadow:
              focusStage === "caveat"
                ? "0 18px 46px rgba(0,0,0,0.45), 0 0 32px rgba(255, 173, 36, 0.22)"
                : undefined,
            padding: "24px 28px",
            opacity: caveatProgress,
            transform: `translateY(${(1 - caveatProgress) * 16}px) scale(${focusStage === "caveat" ? 1.015 : 1})`,
          }}
        >
          <ArabicText
            size={28}
            weight={700}
            align="right"
            color={BRAND_COLORS.orange}
          >
            المحارف الغريبة بعد النسخ ليست من textGrain — وسبب ظهور غيرها غير مؤكد
          </ArabicText>
        </div>
      </div>
    </AbsoluteFill>
  );
};
