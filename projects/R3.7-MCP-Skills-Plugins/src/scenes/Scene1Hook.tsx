import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  TerminalWindow,
} from "../components/ReelChrome";
import {
  ClaudeSparkIcon,
  DocumentIcon,
  EmailIcon,
  LockIcon,
} from "../components/Icons";

/**
 * Shared resting hero geometry used at Frame 0 and Frame 1631 for seamless looping.
 */
export const HookHeroCard: React.FC<{
  readonly skillLoaded?: boolean;
  readonly typedChars?: number;
  readonly failed?: boolean;
  readonly showWhy?: boolean;
  readonly shakeX?: number;
  readonly shakeY?: number;
}> = ({
  skillLoaded = false,
  typedChars = 0,
  failed = false,
  showWhy = false,
  shakeX = 0,
  shakeY = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const promptText = "> Read my latest emails";
  const visiblePrompt = promptText.slice(0, typedChars);

  const stampProgress = failed
    ? spring({
        frame: Math.max(0, frame - CUES.hookFailed),
        fps,
        config: { damping: 12, stiffness: 260 },
      })
    : 0;

  const whyProgress = showWhy
    ? spring({
        frame: Math.max(0, frame - CUES.hookWhy),
        fps,
        config: { damping: 14, stiffness: 200 },
      })
    : 0;

  const emailPulse =
    typedChars > 8 && !failed
      ? interpolate(frame, [CUES.hookEmails, CUES.hookFailed], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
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
        paddingBottom: 120,
        gap: 28,
        transform: `translate(${shakeX}px, ${shakeY}px)`,
      }}
    >
      {/* Top SKILL.md Document Card — exact resting position at frame 0 & 1631 */}
      <div
        style={{
          width: 820,
          padding: "22px 26px",
          borderRadius: 20,
          backgroundColor: CARD_SURFACE,
          border: `1.5px solid ${
            skillLoaded ? BRAND_COLORS.cyan : CARD_BORDER
          }`,
          boxShadow: skillLoaded
            ? "0 18px 46px rgba(41, 221, 224, 0.14)"
            : "0 18px 46px rgba(0, 0, 0, 0.45)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
          <div
            style={{
              width: 52,
              height: 52,
              borderRadius: 14,
              backgroundColor: "rgba(244, 244, 248, 0.06)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <DocumentIcon size={28} color={BRAND_COLORS.offWhite} />
          </div>
          <div>
            <div
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 28,
                fontWeight: 700,
                color: BRAND_COLORS.offWhite,
              }}
            >
              SKILL.md
            </div>
            <div
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 19,
                color: BRAND_COLORS.mutedGray,
              }}
            >
              ~/.claude/skills/email-summary/
            </div>
          </div>
        </div>
        <div
          style={{
            padding: "8px 16px",
            borderRadius: 999,
            backgroundColor: skillLoaded
              ? "rgba(41, 221, 224, 0.15)"
              : "rgba(244, 244, 248, 0.06)",
            border: `1px solid ${
              skillLoaded ? BRAND_COLORS.cyan : CARD_BORDER
            }`,
            fontFamily: BRAND_FONTS.code,
            fontSize: 19,
            fontWeight: 600,
            color: skillLoaded ? BRAND_COLORS.cyan : BRAND_COLORS.mutedGray,
          }}
        >
          {skillLoaded ? "● INSTALLED" : "○ READY"}
        </div>
      </div>

      {/* Main Claude Terminal */}
      <div style={{ position: "relative" }}>
        <TerminalWindow
          width={820}
          borderColor={failed ? BRAND_COLORS.orange : CARD_BORDER}
          glowColor={
            failed ? "rgba(255, 173, 36, 0.18)" : "rgba(41, 221, 224, 0.08)"
          }
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <ClaudeSparkIcon size={24} color={BRAND_COLORS.orange} />
            <span
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 22,
                color: BRAND_COLORS.orange,
              }}
            >
              Claude Code
            </span>
          </div>

          <div
            style={{
              marginTop: 18,
              padding: "16px 20px",
              borderRadius: 12,
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              border: `1px solid ${CARD_BORDER}`,
              fontFamily: BRAND_FONTS.code,
              fontSize: 26,
              color: BRAND_COLORS.offWhite,
              minHeight: 62,
              display: "flex",
              alignItems: "center",
            }}
          >
            {visiblePrompt || "> _"}
            {!failed && typedChars > 0 ? (
              <span
                style={{
                  display: "inline-block",
                  width: 11,
                  height: 26,
                  marginLeft: 6,
                  backgroundColor: BRAND_COLORS.cyan,
                  opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0,
                }}
              />
            ) : null}
          </div>

          {/* Connection attempt / Failure row */}
          <div
            style={{
              marginTop: 20,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              padding: "14px 18px",
              borderRadius: 12,
              backgroundColor: failed
                ? "rgba(255, 173, 36, 0.1)"
                : "rgba(41, 221, 224, 0.05)",
              border: `1px solid ${
                failed ? "rgba(255, 173, 36, 0.45)" : "rgba(41, 221, 224, 0.2)"
              }`,
              opacity: typedChars > 0 ? 1 : 0.35,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <EmailIcon
                size={24}
                color={failed ? BRAND_COLORS.orange : BRAND_COLORS.cyan}
              />
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 21,
                  color: failed ? BRAND_COLORS.orange : BRAND_COLORS.cyan,
                }}
              >
                {failed
                  ? "✕ Error: No access to Email service"
                  : emailPulse > 0
                    ? "Connecting to inbox..."
                    : "Waiting for prompt..."}
              </span>
            </div>
            {failed ? <LockIcon size={22} color={BRAND_COLORS.orange} /> : null}
          </div>
        </TerminalWindow>

        {/* Tilted NO ACCESS stamp inspired by reference video's WRONG stamp */}
        {failed ? (
          <div
            style={{
              position: "absolute",
              right: 28,
              top: 56,
              padding: "10px 24px",
              borderRadius: 12,
              border: `3px solid ${BRAND_COLORS.orange}`,
              backgroundColor: "rgba(11, 16, 32, 0.92)",
              fontFamily: BRAND_FONTS.code,
              fontSize: 30,
              fontWeight: 700,
              color: BRAND_COLORS.orange,
              letterSpacing: 2,
              transform: `rotate(-8deg) scale(${0.6 + stampProgress * 0.4})`,
              opacity: stampProgress,
              boxShadow: "0 12px 30px rgba(255, 173, 36, 0.25)",
            }}
          >
            NO ACCESS
          </div>
        ) : null}
      </div>

      {/* Kinetic Arabic Hook Title */}
      <div
        style={{
          minHeight: 90,
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          opacity: failed ? Math.max(0.2, whyProgress || 0.9) : 0,
          transform: `translateY(${(1 - (whyProgress || 0)) * 12}px)`,
        }}
      >
        <ArabicText
          size={52}
          weight={700}
          color={showWhy ? BRAND_COLORS.orange : BRAND_COLORS.offWhite}
        >
          {showWhy ? "ليش ما صار شي؟" : "Skill ركّبته… وما صار شي؟"}
        </ArabicText>
      </div>
    </div>
  );
};

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();

  const skillLoaded = frame >= CUES.hookSkill;
  const typedChars =
    frame < CUES.hookEmails - 24
      ? 0
      : Math.min(23, Math.floor((frame - (CUES.hookEmails - 24)) * 0.65));
  const failed = frame >= CUES.hookFailed;
  const showWhy = frame >= CUES.hookWhy;

  // Micro camera shake on failure impact
  const shakeEnv =
    failed && frame < CUES.hookFailed + 12
      ? interpolate(frame, [CUES.hookFailed, CUES.hookFailed + 12], [1, 0])
      : 0;
  const shakeX = Math.sin(frame * 2.3) * 10 * shakeEnv;
  const shakeY = Math.cos(frame * 3.1) * 7 * shakeEnv;

  // Smooth exit into Scene 2
  const exitOpacity = interpolate(
    frame,
    [SCENES.hook.end - 10, SCENES.hook.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <div style={{ position: "absolute", inset: 0, opacity: exitOpacity }}>
      <HookHeroCard
        skillLoaded={skillLoaded}
        typedChars={typedChars}
        failed={failed}
        showWhy={showWhy}
        shakeX={shakeX}
        shakeY={shakeY}
      />
    </div>
  );
};
