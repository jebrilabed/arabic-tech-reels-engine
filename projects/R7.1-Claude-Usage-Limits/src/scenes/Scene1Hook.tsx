import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import { CARD_BORDER, CARD_SURFACE } from "../components/ReelChrome";
import { ClaudeSparkIcon, FlameIcon } from "../components/Icons";

/**
 * Shared resting hero geometry used at Frame 0 and Frame 2188 for seamless looping.
 */
export const HookHeroCard: React.FC<{
  readonly burning?: boolean;
  readonly showMyth?: boolean;
  readonly showHabits?: boolean;
  readonly shakeX?: number;
  readonly shakeY?: number;
}> = ({
  burning = false,
  showMyth = false,
  showHabits = false,
  shakeX = 0,
  shakeY = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const burnProgress = burning
    ? interpolate(frame, [CUES.hookBurn, CUES.hookMyth], [0.18, 0.92], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
      })
    : 0.14;

  const mythProgress = showMyth
    ? spring({
        frame: Math.max(0, frame - CUES.hookMyth),
        fps,
        config: { damping: 14, stiffness: 210 },
      })
    : 0;

  const habitsProgress = showHabits
    ? spring({
        frame: Math.max(0, frame - CUES.hookFiveHabits),
        fps,
        config: { damping: 14, stiffness: 195 },
      })
    : 0;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 110,
        gap: 28,
        translate: `${shakeX}px ${shakeY}px`,
      }}
    >
      {/* Hero Title Block */}
      <div style={{ textAlign: "center", width: 880 }}>
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: 10,
            padding: "8px 18px",
            borderRadius: 999,
            backgroundColor: burning
              ? "rgba(255, 173, 36, 0.14)"
              : "rgba(41, 221, 224, 0.10)",
            border: `1px solid ${burning ? BRAND_COLORS.orange : BRAND_COLORS.cyan}`,
            marginBottom: 18,
          }}
        >
          {burning ? (
            <FlameIcon size={20} color={BRAND_COLORS.orange} />
          ) : (
            <ClaudeSparkIcon size={20} color={BRAND_COLORS.cyan} />
          )}
          <span
            style={{
              fontFamily: BRAND_FONTS.code,
              fontSize: 19,
              fontWeight: 700,
              color: burning ? BRAND_COLORS.orange : BRAND_COLORS.cyan,
              letterSpacing: 1,
            }}
          >
            CLAUDE USAGE LIMITS
          </span>
        </div>

        <ArabicText size={54} weight={700} color={BRAND_COLORS.offWhite}>
          5 عادات بتحرق limit Claude
        </ArabicText>
        <ArabicText
          size={30}
          weight={500}
          color={burning ? BRAND_COLORS.orange : BRAND_COLORS.mutedGray}
        >
          وأنت مش منتبه
        </ArabicText>
      </div>

      {/* Central Limit Meter Card (Resting state at frame 0 & 2188) */}
      <div
        style={{
          width: 840,
          padding: "28px 30px",
          borderRadius: 24,
          backgroundColor: CARD_SURFACE,
          border: `1.5px solid ${burning ? BRAND_COLORS.orange : CARD_BORDER}`,
          boxShadow: burning
            ? "0 24px 60px rgba(0,0,0,0.55), 0 0 44px rgba(255, 173, 36, 0.16)"
            : "0 20px 50px rgba(0,0,0,0.45)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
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
              fontSize: 22,
              fontWeight: 700,
              color: burning ? BRAND_COLORS.orange : BRAND_COLORS.cyan,
            }}
          >
            {burning ? "USAGE DRAINING FAST" : "SESSION STATUS"}
          </span>
          <ArabicText size={22} weight={600} color={BRAND_COLORS.mutedGray}>
            مؤشر توضيحي للاستهلاك
          </ArabicText>
        </div>

        {/* Bar */}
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
              width: `${Math.round(burnProgress * 100)}%`,
              height: "100%",
              borderRadius: 999,
              background: burning
                ? `linear-gradient(90deg, ${BRAND_COLORS.cyan} 0%, ${BRAND_COLORS.orange} 100%)`
                : BRAND_COLORS.cyan,
            }}
          />
        </div>

        {/* Myth Buster Row */}
        <div
          style={{
            padding: "16px 20px",
            borderRadius: 16,
            backgroundColor: showMyth
              ? "rgba(255, 173, 36, 0.10)"
              : "rgba(255, 255, 255, 0.03)",
            border: `1px solid ${
              showMyth ? "rgba(255, 173, 36, 0.5)" : CARD_BORDER
            }`,
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: showMyth ? mythProgress : 0.28,
            translate: `0px ${showMyth ? (1 - mythProgress) * 14 : 0}px`,
          }}
        >
          <span
            style={{
              fontFamily: BRAND_FONTS.code,
              fontSize: 22,
              fontWeight: 700,
              color: BRAND_COLORS.orange,
            }}
          >
            {showMyth ? "✕ MYTH" : "…"}
          </span>
          <ArabicText size={28} weight={700} color={BRAND_COLORS.offWhite}>
            الليمت مش بخلص بس لأنك بتسأل كتير
          </ArabicText>
        </div>
      </div>

      {/* 5 Habit Chips Preview */}
      <div
        style={{
          display: "flex",
          gap: 14,
          opacity: showHabits ? habitsProgress : 0,
          translate: `0px ${showHabits ? (1 - habitsProgress) * 18 : 18}px`,
        }}
      >
        {["01", "02", "03", "04", "05"].map((num, idx) => {
          const itemP = spring({
            frame: Math.max(0, frame - (CUES.hookFiveHabits + idx * 5)),
            fps,
            config: { damping: 14, stiffness: 220 },
          });
          return (
            <div
              key={num}
              style={{
                width: 148,
                padding: "14px 0",
                borderRadius: 16,
                backgroundColor: CARD_SURFACE,
                border: `1.5px solid ${BRAND_COLORS.cyan}55`,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 4,
                scale: `${0.88 + itemP * 0.12}`,
              }}
            >
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 28,
                  fontWeight: 700,
                  color: BRAND_COLORS.cyan,
                }}
              >
                {num}
              </span>
              <ArabicText size={19} weight={600} color={BRAND_COLORS.mutedGray}>
                عادة
              </ArabicText>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const burning = frame >= CUES.hookBurn;
  const showMyth = frame >= CUES.hookMyth;
  const showHabits = frame >= CUES.hookFiveHabits;

  const shakeEnv =
    burning && frame < CUES.hookBurn + 14
      ? interpolate(frame, [CUES.hookBurn, CUES.hookBurn + 14], [1, 0])
      : 0;
  const shakeX = Math.sin(frame * 2.4) * 9 * shakeEnv;
  const shakeY = Math.cos(frame * 3.1) * 6 * shakeEnv;

  const exitOpacity = interpolate(
    frame,
    [SCENES.hook.end - 10, SCENES.hook.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div style={{ position: "absolute", inset: 0, opacity: exitOpacity }}>
      <HookHeroCard
        burning={burning}
        showMyth={showMyth}
        showHabits={showHabits}
        shakeX={shakeX}
        shakeY={shakeY}
      />
    </div>
  );
};
