import React from "react";
import {
  CanvasImage,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  SectionHeader,
  WindowCard,
} from "../components/ReelChrome";
import { SlidersEffortIcon } from "../components/Icons";

export const Scene6Effort: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.effort.start, SCENES.effort.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.effort.end - 12, SCENES.effort.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const lowerActive = frame >= CUES.effortLower;
  const lowerP = spring({
    frame: Math.max(0, frame - CUES.effortLower),
    fps,
    config: { damping: 14, stiffness: 205 },
  });

  const levels = [
    { key: "Low", ar: "مهام بسيطة", isTarget: true },
    { key: "Medium", ar: "مهام يومية", isTarget: false },
    { key: "High", ar: "تحليل معقد", isTarget: false },
    { key: "Max", ar: "تفكير أعمق", isTarget: false },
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
        gap: 22,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="04"
        title="مستوى التفكير (Effort)"
        subtitle="كل ما ارتفع الجهد زاد استهلاك التوكنز"
        accentColor={BRAND_COLORS.offWhite}
        icon={<SlidersEffortIcon size={30} color={BRAND_COLORS.offWhite} />}
        startFrame={SCENES.effort.start}
      />

      {/* Official Anthropic Benchmark Chart: Score vs Total Tokens by Effort */}
      <WindowCard
        title="anthropic.com · Total tokens by effort level"
        badgeText="رسم بياني رسمي — Anthropic"
        badgeKind="official"
        borderColor="rgba(244, 244, 248, 0.22)"
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 410,
            backgroundColor: "#FAF9F5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 10,
          }}
        >
          <CanvasImage
            src={staticFile(
              "projects/R7.1-Claude-Usage-Limits/effort-tokens-chart-anthropic.png",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </WindowCard>

      {/* Illustrative Effort Control (Explicitly labeled Illustrative — NOT a fake screenshot) */}
      <WindowCard
        title="effort-control · illustrative"
        badgeText="عرض توضيحي"
        badgeKind="illustrative"
        borderColor={lowerActive ? BRAND_COLORS.cyan : CARD_BORDER}
      >
        <div
          style={{
            padding: "18px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 14,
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
                fontSize: 18,
                color: lowerActive ? BRAND_COLORS.cyan : BRAND_COLORS.orange,
                fontWeight: 700,
              }}
            >
              {lowerActive ? "SIMPLE TASK → LOWER EFFORT" : "HIGHER EFFORT = MORE TOKENS"}
            </span>
            <ArabicText size={22} weight={700} color={BRAND_COLORS.offWhite}>
              اختر حسب صعوبة المهمة (إن وُجد)
            </ArabicText>
          </div>

          <div style={{ display: "flex", gap: 10 }}>
            {levels.map((lvl) => {
              const selected = lowerActive ? lvl.key === "Low" : lvl.key === "Max";
              const accent = lowerActive ? BRAND_COLORS.cyan : BRAND_COLORS.orange;
              return (
                <div
                  key={lvl.key}
                  style={{
                    flex: 1,
                    padding: "12px 10px",
                    borderRadius: 14,
                    backgroundColor: selected
                      ? `${accent}1F`
                      : "rgba(255,255,255,0.03)",
                    border: `1.5px solid ${selected ? accent : CARD_BORDER}`,
                    textAlign: "center",
                    scale: selected && lowerActive ? `${0.96 + lowerP * 0.04}` : "1",
                  }}
                >
                  <div
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 22,
                      fontWeight: 700,
                      color: selected ? accent : BRAND_COLORS.mutedGray,
                    }}
                  >
                    {lvl.key}
                  </div>
                  <ArabicText
                    size={18}
                    weight={500}
                    color={selected ? BRAND_COLORS.offWhite : BRAND_COLORS.mutedGray}
                  >
                    {lvl.ar}
                  </ArabicText>
                </div>
              );
            })}
          </div>
        </div>
      </WindowCard>
    </div>
  );
};
