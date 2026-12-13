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
import { ClaudeSparkIcon, DiceProbabilityIcon } from "../components/Icons";

type TokenCandidate = {
  readonly word: string;
  readonly basePct: number;
  readonly biasedPct: number;
  readonly chosen?: boolean;
};

const CANDIDATES: readonly TokenCandidate[] = [
  { word: "غائم", basePct: 34, biasedPct: 48, chosen: true },
  { word: "رمادي", basePct: 33, biasedPct: 29 },
  { word: "ملبد", basePct: 33, biasedPct: 23 },
];

const CLAUDE_MODELS = ["Claude Sonnet", "Claude Opus", "Claude Haiku"];

export const Scene3SynthId: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = interpolate(
    frame,
    [SCENES.synthId.start, SCENES.synthId.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitProgress = interpolate(
    frame,
    [SCENES.synthId.end - 10, SCENES.synthId.end + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const enterY = interpolate(enterProgress, [0, 1], [28, 0]);
  const exitY = interpolate(exitProgress, [0, 1], [-24, 0]);

  const modelsPop = spring({
    frame: Math.max(0, frame - CUES.claudeModels),
    fps,
    config: { damping: 15, stiffness: 195 },
  });

  // Illustrative statistical shift progresses smoothly around CUES.statPattern..synthIdText
  const biasShift = interpolate(
    frame,
    [CUES.statPattern, CUES.synthIdText + 20],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const synthBadge = spring({
    frame: Math.max(0, frame - CUES.synthIdText),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const noSymbols = spring({
    frame: Math.max(0, frame - CUES.noHiddenSymbols),
    fps,
    config: { damping: 15, stiffness: 195 },
  });

  // Subtle token-selection pulse when statistical weighting engages
  const pulse =
    frame >= CUES.statPattern
      ? 0.55 + Math.sin(((frame - CUES.statPattern) / fps) * Math.PI * 2 * 1.4) * 0.45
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
          { frame: SCENES.synthId.start, x: 0, y: 12, scale: 0.97 },
          { frame: CUES.statPattern, x: 0, y: 0, scale: 1.0 },
          { frame: CUES.synthIdText + 20, x: 0, y: -6, scale: 1.018 },
          { frame: SCENES.synthId.end, x: 0, y: 0, scale: 1.0 },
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
            number="02"
            title="كيف تعمل العلامة في Claude؟"
            subtitle="نمط إحصائي في اختيار الكلمات (SynthID Text)"
            accentColor={BRAND_COLORS.orange}
            icon={<ClaudeSparkIcon size={28} color={BRAND_COLORS.orange} />}
            startFrame={SCENES.synthId.start}
          />

          {/* Supported Claude Models Strip synced to CUES.claudeModels */}
          <div
            style={{
              width: 880,
              borderRadius: 18,
              backgroundColor: CARD_SURFACE,
              border: `1.5px solid rgba(255, 173, 36, 0.35)`,
              padding: "16px 24px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: 0.35 + modelsPop * 0.65,
              transform: `translateY(${(1 - modelsPop) * 14}px)`,
            }}
          >
            <div style={{ display: "flex", gap: 10 }}>
              {CLAUDE_MODELS.map((model) => (
                <span
                  key={model}
                  dir="ltr"
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 18,
                    fontWeight: 700,
                    color: BRAND_COLORS.offWhite,
                    backgroundColor: "rgba(255, 173, 36, 0.14)",
                    border: "1px solid rgba(255, 173, 36, 0.45)",
                    padding: "6px 14px",
                    borderRadius: 999,
                  }}
                >
                  {model}
                </span>
              ))}
            </div>
            <ArabicText
              size={22}
              weight={700}
              color={BRAND_COLORS.orange}
              align="right"
            >
              نماذج Claude المدعومة
            </ArabicText>
          </div>

          {/* Explicitly labeled Illustrative Simulation (NOT literal algorithm diagram) */}
          <FloatingUI
            startFrame={SCENES.synthId.start + 8}
            entrance="bottom"
            floatDepth={5}
            tiltX={4}
            tiltY={3}
          >
            <WindowCard
              title="word-selection-simulation"
              badgeText="عرض توضيحي — تمثيل مبسّط"
              badgeKind="illustrative"
              borderColor="rgba(41, 221, 224, 0.42)"
            >
              <div
                style={{
                  padding: "28px 30px",
                  display: "flex",
                  flexDirection: "column",
                  gap: 22,
                }}
              >
                {/* Sentence context strip */}
                <div
                  dir="rtl"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "16px 20px",
                    borderRadius: 14,
                    backgroundColor: "#0B1020",
                    border: `1px solid ${CARD_BORDER}`,
                  }}
                >
                  <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                    <ArabicText size={30} weight={600}>
                      الطقس اليوم
                    </ArabicText>
                    <span
                      style={{
                        fontFamily: BRAND_FONTS.arabic,
                        fontSize: 30,
                        fontWeight: 700,
                        color: BRAND_COLORS.cyan,
                        padding: "3px 16px",
                        borderRadius: 10,
                        border: `1.5px dashed ${BRAND_COLORS.cyan}`,
                        backgroundColor: `rgba(41, 221, 224, ${0.1 + pulse * 0.12})`,
                      }}
                    >
                      {biasShift > 0.5 ? "غائم" : "..."}
                    </span>
                  </div>
                  <DiceProbabilityIcon size={30} color={BRAND_COLORS.cyan} />
                </div>

                {/* Candidate Probability Bars */}
                <div
                  style={{
                    display: "flex",
                    flexDirection: "column",
                    gap: 16,
                  }}
                >
                  {CANDIDATES.map((cand) => {
                    const pct = Math.round(
                      cand.basePct + (cand.biasedPct - cand.basePct) * biasShift,
                    );
                    const barColor = cand.chosen
                      ? BRAND_COLORS.cyan
                      : BRAND_COLORS.mutedGray;
                    return (
                      <div
                        key={cand.word}
                        dir="rtl"
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: 16,
                        }}
                      >
                        <span
                          style={{
                            width: 96,
                            fontFamily: BRAND_FONTS.arabic,
                            fontSize: 27,
                            fontWeight: cand.chosen ? 700 : 500,
                            color: cand.chosen
                              ? BRAND_COLORS.cyan
                              : BRAND_COLORS.offWhite,
                          }}
                        >
                          {cand.word}
                        </span>
                        <div
                          style={{
                            flex: 1,
                            height: 24,
                            borderRadius: 999,
                            backgroundColor: "rgba(255,255,255,0.06)",
                            overflow: "hidden",
                          }}
                        >
                          <div
                            style={{
                              width: `${pct}%`,
                              height: "100%",
                              borderRadius: 999,
                              backgroundColor: barColor,
                            }}
                          />
                        </div>
                        <span
                          dir="ltr"
                          style={{
                            width: 72,
                            fontFamily: BRAND_FONTS.code,
                            fontSize: 22,
                            fontWeight: 700,
                            color: barColor,
                            textAlign: "right",
                          }}
                        >
                          {pct}%
                        </span>
                      </div>
                    );
                  })}
                </div>

                {/* Natural-reading output preview strip */}
                <div
                  dir="rtl"
                  style={{
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "space-between",
                    padding: "14px 18px",
                    borderRadius: 12,
                    backgroundColor: "rgba(41, 221, 224, 0.06)",
                    border: "1px solid rgba(41, 221, 224, 0.22)",
                  }}
                >
                  <ArabicText size={21} color={BRAND_COLORS.mutedGray}>
                    تمثيل توضيحي للفكرة الإحصائية فقط (وليس تصويرًا حرفيًا لخوارزمية Claude الداخلية)
                  </ArabicText>
                </div>
              </div>
            </WindowCard>
          </FloatingUI>

          {/* Bottom 2 Badges: SynthID Text + No Hidden Symbols */}
          <div style={{ display: "flex", gap: 18, width: 880 }}>
            <div
              style={{
                flex: 1,
                borderRadius: 20,
                backgroundColor: "rgba(41, 221, 224, 0.11)",
                border: `1.5px solid ${BRAND_COLORS.cyan}`,
                padding: "22px 22px",
                opacity: synthBadge,
                transform: `translateY(${(1 - synthBadge) * 16}px)`,
              }}
            >
              <ArabicText size={26} weight={700} color={BRAND_COLORS.cyan}>
                مبني على نهج SynthID Text
              </ArabicText>
              <ArabicText size={22} color={BRAND_COLORS.mutedGray}>
                ترجيح إحصائي خفي في اختيار الكلمات
              </ArabicText>
            </div>

            <div
              style={{
                flex: 1,
                borderRadius: 20,
                backgroundColor: "rgba(255, 173, 36, 0.11)",
                border: `1.5px solid ${BRAND_COLORS.orange}`,
                padding: "22px 22px",
                opacity: noSymbols,
                transform: `translateY(${(1 - noSymbols) * 16}px)`,
              }}
            >
              <ArabicText size={26} weight={700} color={BRAND_COLORS.orange}>
                ✕ مش رموز أو حروف مخفية
              </ArabicText>
              <ArabicText size={22} color={BRAND_COLORS.mutedGray}>
                النص الظاهر طبيعي ومقروء 100%
              </ArabicText>
            </div>
          </div>
        </div>
      </SpatialCamera>
    </AbsoluteFill>
  );
};
