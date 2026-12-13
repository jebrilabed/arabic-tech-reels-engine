import React from "react";
import { AbsoluteFill, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";

export type BlueprintGridProps = {
  /** Minimal monospace label at top-left inside safe perimeter (e.g. "01 · HOOK") */
  readonly sectionTag?: string;
  /** Technical footer metadata (e.g. "1080×1920 · 30 FPS") */
  readonly frameMeta?: string;
  readonly gridSize?: number;
  readonly gridOpacity?: number;
  readonly showCrosshairs?: boolean;
  readonly orbitalRing?: boolean;
  readonly orbitalDiameter?: number;
  readonly accentColor?: string;
  readonly safeTop?: number;
  readonly safeBottom?: number;
  readonly safeHorizontal?: number;
};

/**
 * Precision studio blueprint overlay (Style H) providing registration crosshairs,
 * subtle orbital ring, and JetBrains Mono corner tags inside safe boundaries.
 */
export const BlueprintGrid: React.FC<BlueprintGridProps> = ({
  sectionTag,
  frameMeta,
  gridSize = 72,
  gridOpacity = 0.06,
  showCrosshairs = true,
  orbitalRing = false,
  orbitalDiameter = 760,
  accentColor = BRAND_COLORS.cyan,
  safeTop = 108,
  safeBottom = 110,
  safeHorizontal = 56,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const ringRotate = (frame / fps) * 6;

  const crosshairCoords = [
    { left: safeHorizontal, top: safeTop },
    { right: safeHorizontal, top: safeTop },
    { left: safeHorizontal, bottom: safeBottom },
    { right: safeHorizontal, bottom: safeBottom },
  ];

  return (
    <AbsoluteFill style={{ pointerEvents: "none", overflow: "hidden" }}>
      {/* Subtle blueprint hairline grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          opacity: gridOpacity,
          backgroundImage: `linear-gradient(to right, ${BRAND_COLORS.offWhite} 1px, transparent 1px),
            linear-gradient(to bottom, ${BRAND_COLORS.offWhite} 1px, transparent 1px)`,
          backgroundSize: `${gridSize}px ${gridSize}px`,
          maskImage:
            "radial-gradient(circle at 50% 48%, black 35%, transparent 88%)",
          WebkitMaskImage:
            "radial-gradient(circle at 50% 48%, black 35%, transparent 88%)",
        }}
      />

      {/* Corner registration crosshairs */}
      {showCrosshairs &&
        crosshairCoords.map((pos, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              width: 18,
              height: 18,
              opacity: 0.38,
              ...pos,
            }}
          >
            <div
              style={{
                position: "absolute",
                left: 8,
                top: 0,
                width: 2,
                height: 18,
                backgroundColor: accentColor,
              }}
            />
            <div
              style={{
                position: "absolute",
                left: 0,
                top: 8,
                width: 18,
                height: 2,
                backgroundColor: accentColor,
              }}
            />
          </div>
        ))}

      {/* Optional orbital arc */}
      {orbitalRing && (
        <div
          style={{
            position: "absolute",
            left: "50%",
            top: "48%",
            width: orbitalDiameter,
            height: orbitalDiameter,
            marginLeft: -orbitalDiameter / 2,
            marginTop: -orbitalDiameter / 2,
            borderRadius: "50%",
            border: `1.5px dashed ${accentColor}38`,
            transform: `rotate(${ringRotate}deg)`,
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
              backgroundColor: BRAND_COLORS.orange,
              boxShadow: `0 0 12px ${BRAND_COLORS.orange}`,
            }}
          />
        </div>
      )}

      {/* Top-left section tag */}
      {sectionTag && (
        <div
          dir="ltr"
          style={{
            position: "absolute",
            top: safeTop - 4,
            left: safeHorizontal + 30,
            fontFamily: BRAND_FONTS.code,
            fontSize: 18,
            fontWeight: 600,
            letterSpacing: 1.4,
            color: BRAND_COLORS.mutedGray,
            opacity: 0.85,
          }}
        >
          {sectionTag}
        </div>
      )}

      {/* Bottom-right technical footer tag */}
      {frameMeta && (
        <div
          dir="ltr"
          style={{
            position: "absolute",
            bottom: safeBottom - 4,
            right: safeHorizontal + 30,
            fontFamily: BRAND_FONTS.code,
            fontSize: 16,
            fontWeight: 500,
            letterSpacing: 1.2,
            color: BRAND_COLORS.mutedGray,
            opacity: 0.7,
          }}
        >
          {frameMeta}
        </div>
      )}
    </AbsoluteFill>
  );
};
