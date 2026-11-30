import React from "react";
import { AbsoluteFill, Interactive, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { springEntrance } from "../../utils/motionUtils";
import { ReelBackground } from "../branding/ReelBackground";
import { BrandCharacter } from "../character/BrandCharacter";
import { ArabicText } from "../typography/ArabicText";
import { KineticTitle } from "../typography/KineticTitle";

export type HookSceneProps = {
  readonly badgeText?: string;
  readonly titleText: string;
  readonly highlightTerms?: readonly string[];
  readonly subtitleText?: string;
  readonly characterHeight?: number;
  /** Enable subtle ambient particles & orbital ring behind character */
  readonly ambientParticles?: boolean;
  readonly orbitalRing?: boolean;
};

/**
 * Universal opening hook scene usable across all content categories.
 * Features spring-based entrance animations for all elements.
 */
export const HookScene: React.FC<HookSceneProps> = ({
  badgeText,
  titleText,
  highlightTerms = [],
  subtitleText,
  characterHeight = 700,
  ambientParticles = true,
  orbitalRing = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Badge: spring scale pop at frame 0
  const badgeSpring = spring({ frame, fps, config: { damping: 14, stiffness: 180, mass: 0.9 } });
  const badgeScale = 0.5 + badgeSpring * 0.5;
  const badgeOpacity = Math.min(1, badgeSpring * 1.5);

  // Subtitle: delayed entrance after title words start
  const subtitleDelay = badgeText ? 18 : 10;
  const subtitleEntrance = springEntrance(frame, fps, subtitleDelay, "bottom", { damping: 18, stiffness: 110 }, 20);

  // Character: delayed spring entrance from bottom
  const charDelay = 4;
  const charSpring = spring({
    frame: Math.max(0, frame - charDelay),
    fps,
    config: { damping: 16, stiffness: 100, mass: 1 },
  });
  const charTranslateY = (1 - charSpring) * 60;
  const charOpacity = Math.min(1, charSpring * 1.6);

  return (
    <AbsoluteFill>
      <ReelBackground
        showGrid
        accentGlow="bottom"
        subtleZoom
        floatingGlow
        ambientParticles={ambientParticles}
      />

      <div
        style={{
          position: "absolute",
          top: REEL_SAFE_ZONE.top,
          bottom: REEL_SAFE_ZONE.bottom + 110,
          left: REEL_SAFE_ZONE.horizontal,
          right: REEL_SAFE_ZONE.horizontal,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        {/* Header: badge + title + subtitle */}
        <Interactive.Div
          name="Hook Header"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 26,
            width: "100%",
            paddingTop: 8,
          }}
        >
          {badgeText && (
            <div
              dir="rtl"
              lang="ar"
              style={{
                fontFamily: BRAND_FONTS.arabic,
                padding: "10px 28px",
                borderRadius: 999,
                border: `1.5px solid ${BRAND_COLORS.orange}`,
                backgroundColor: "rgba(255, 173, 36, 0.12)",
                color: BRAND_COLORS.orange,
                fontSize: 28,
                fontWeight: 600,
                opacity: badgeOpacity,
                transform: `scale(${badgeScale})`,
              }}
            >
              {badgeText}
            </div>
          )}

          <KineticTitle
            text={titleText}
            highlightTerms={highlightTerms}
            highlightColor="cyan"
            size={66}
            delayFrames={badgeText ? 8 : 0}
            staggerFrames={4}
          />

          {subtitleText && (
            <ArabicText
              size={34}
              weight={400}
              color={BRAND_COLORS.mutedGray}
              style={{
                maxWidth: 860,
                opacity: subtitleEntrance.opacity,
                transform: subtitleEntrance.transform,
              }}
            >
              {subtitleText}
            </ArabicText>
          )}
        </Interactive.Div>

        {/* Character — springs in from bottom with subtle orbital ring */}
        <Interactive.Div
          name="Hook Character"
          style={{
            position: "relative",
            display: "flex",
            justifyContent: "center",
            alignItems: "flex-end",
            opacity: charOpacity,
            transform: `translateY(${charTranslateY}px)`,
          }}
        >
          {orbitalRing && (
            <div
              style={{
                position: "absolute",
                bottom: characterHeight * 0.14,
                width: characterHeight * 0.72,
                height: characterHeight * 0.72,
                borderRadius: "50%",
                border: `1.5px solid rgba(41, 221, 224, 0.22)`,
                boxShadow: "0 0 48px rgba(41, 221, 224, 0.08)",
                transform: `rotate(${(frame / fps) * 14}deg) scale(${0.92 + charSpring * 0.08})`,
                pointerEvents: "none",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: -5,
                  left: "50%",
                  width: 10,
                  height: 10,
                  marginLeft: -5,
                  borderRadius: "50%",
                  backgroundColor: BRAND_COLORS.cyan,
                  boxShadow: `0 0 12px ${BRAND_COLORS.cyan}`,
                }}
              />
            </div>
          )}
          <BrandCharacter
            framing="full-body"
            height={characterHeight}
            glow
            animate
          />
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
