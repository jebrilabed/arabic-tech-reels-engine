import React from "react";
import { AbsoluteFill, Interactive, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { pulseOpacity, springEntrance } from "../../utils/motionUtils";
import { ReelBackground } from "../branding/ReelBackground";
import { BrandCharacter } from "../character/BrandCharacter";
import { ArabicText } from "../typography/ArabicText";
import { KineticTitle } from "../typography/KineticTitle";

export type OutroCtaSceneProps = {
  readonly titleText: string;
  readonly highlightTerms?: readonly string[];
  readonly subtitleText?: string;
  readonly ctaHandle?: string;
};

/**
 * Universal closing CTA scene with badge character, kinetic title, and pulsing CTA handle.
 */
export const OutroCtaScene: React.FC<OutroCtaSceneProps> = ({
  titleText,
  highlightTerms = [],
  subtitleText,
  ctaHandle,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Badge character: spring scale entrance
  const badgeSpring = spring({ frame, fps, config: { damping: 14, stiffness: 160, mass: 0.9 } });
  const badgeScale = 0.4 + badgeSpring * 0.6;
  const badgeOpacity = Math.min(1, badgeSpring * 1.8);

  // Subtitle: delayed entrance
  const subEntrance = springEntrance(frame, fps, 16, "bottom", { damping: 18, stiffness: 110 }, 18);

  // CTA handle: entrance after title reveals + pulse loop
  const ctaDelay = 24;
  const ctaEntrance = springEntrance(frame, fps, ctaDelay, "scale", { damping: 15, stiffness: 180 });
  const ctaPulse = frame > ctaDelay + Math.round(0.5 * fps)
    ? pulseOpacity(frame, fps, 0.75, 1.0, 0.8)
    : ctaEntrance.opacity;

  // CTA border glow pulse
  const glowIntensity = frame > ctaDelay + Math.round(0.5 * fps)
    ? 0.3 + (Math.sin((frame / fps) * Math.PI * 2 * 0.8) + 1) / 2 * 0.4
    : 0.1;

  return (
    <AbsoluteFill>
      <ReelBackground
        showGrid
        accentGlow="center"
        subtleZoom
        floatingGlow
        ambientParticles
      />

      <div
        style={{
          position: "absolute",
          top: REEL_SAFE_ZONE.top,
          bottom: REEL_SAFE_ZONE.bottom + 100,
          left: REEL_SAFE_ZONE.horizontal,
          right: REEL_SAFE_ZONE.horizontal,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          gap: 36,
        }}
      >
        {/* Badge character with spring pop + concentric pulse rings */}
        <Interactive.Div
          name="Outro Character Badge"
          style={{
            position: "relative",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            opacity: badgeOpacity,
            transform: `scale(${badgeScale})`,
          }}
        >
          {[0, 0.5].map((phase, idx) => {
            const cycle = ((frame / fps) * 0.65 + phase) % 1;
            const ringScale = 0.85 + cycle * 0.55;
            const ringOpacity = (1 - cycle) * 0.35;
            return (
              <div
                key={idx}
                style={{
                  position: "absolute",
                  width: 300,
                  height: 300,
                  borderRadius: "50%",
                  border: `2px solid ${BRAND_COLORS.cyan}`,
                  opacity: ringOpacity,
                  transform: `scale(${ringScale})`,
                  pointerEvents: "none",
                }}
              />
            );
          })}
          <BrandCharacter framing="badge" height={300} glow animate />
        </Interactive.Div>

        {/* CTA content block */}
        <Interactive.Div
          name="Outro CTA"
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 22,
            width: "100%",
          }}
        >
          <KineticTitle
            text={titleText}
            highlightTerms={highlightTerms}
            highlightColor="orange"
            size={62}
            delayFrames={6}
            staggerFrames={4}
          />

          {subtitleText && (
            <ArabicText
              size={34}
              weight={400}
              color={BRAND_COLORS.mutedGray}
              style={{
                maxWidth: 820,
                opacity: subEntrance.opacity,
                transform: subEntrance.transform,
              }}
            >
              {subtitleText}
            </ArabicText>
          )}

          {ctaHandle && (
            <div
              dir="ltr"
              style={{
                marginTop: 10,
                padding: "16px 36px",
                borderRadius: 16,
                border: `2px solid rgba(41, 221, 224, ${glowIntensity + 0.4})`,
                backgroundColor: `rgba(41, 221, 224, ${glowIntensity * 0.3})`,
                boxShadow: `0 0 ${Math.round(glowIntensity * 40)}px rgba(41, 221, 224, ${glowIntensity * 0.5})`,
                color: BRAND_COLORS.cyan,
                fontFamily: BRAND_FONTS.code,
                fontSize: 30,
                fontWeight: 600,
                opacity: ctaPulse,
                transform: ctaEntrance.transform,
              }}
            >
              {ctaHandle}
            </div>
          )}
        </Interactive.Div>
      </div>
    </AbsoluteFill>
  );
};
