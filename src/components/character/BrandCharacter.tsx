import React from "react";
import {
  CanvasImage,
  Easing,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_CHARACTER_ASSET, BRAND_COLORS } from "../../config/brand";

export type CharacterFraming = "full-body" | "waist-up" | "badge";

export type BrandCharacterProps = {
  /** Framing preset without altering aspect ratio */
  readonly framing?: CharacterFraming;
  /** Target height of the character container in px */
  readonly height?: number;
  /** Add subtle cyan radial rim glow to separate dark hoodie from #0B1020 */
  readonly glow?: boolean;
  /** Enable gentle spring entrance and subtle breathing float */
  readonly animate?: boolean;
  /** Additional container styles */
  readonly style?: React.CSSProperties;
};

const FRAMING_ASPECT: Record<CharacterFraming, number> = {
  "full-body": 2 / 3, // Matches master 1024x1536 (2:3)
  "waist-up": 1,
  badge: 1,
};

/**
 * Renders the official brand character from the master PNG asset.
 * Preserves exact proportions (object-fit: contain, uniform scaling only).
 */
export const BrandCharacter: React.FC<BrandCharacterProps> = ({
  framing = "full-body",
  height = 960,
  glow = true,
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const width = Math.round(height * FRAMING_ASPECT[framing]);

  const enterProgress = animate
    ? interpolate(frame, [0, Math.round(0.6 * fps)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.spring({ damping: 18, stiffness: 120 }),
      })
    : 1;

  // Subtle non-distorting vertical breathing float (±5px)
  const floatY = animate ? Math.sin((frame / fps) * Math.PI * 0.9) * 5 : 0;
  const enterY = (1 - enterProgress) * 40;

  // For waist-up / badge, zoom from the upper torso/face origin rather than stretching
  const innerScale =
    framing === "waist-up" ? 1.65 : framing === "badge" ? 2.15 : 1;
  const innerOrigin =
    framing === "waist-up"
      ? "50% 24%"
      : framing === "badge"
        ? "50% 17%"
        : "50% 50%";

  return (
    <div
      style={{
        position: "relative",
        width,
        height,
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        overflow: "hidden",
        borderRadius: framing === "badge" ? "50%" : 0,
        border:
          framing === "badge" ? `3px solid ${BRAND_COLORS.cyan}` : undefined,
        backgroundColor:
          framing === "badge" ? BRAND_COLORS.darkNavy : "transparent",
        opacity: enterProgress,
        translate: `0px ${enterY + floatY}px`,
        ...style,
      }}
    >
      {glow && (
        <div
          style={{
            position: "absolute",
            inset: "8% 10%",
            borderRadius: "50%",
            background: `radial-gradient(circle, rgba(41, 221, 224, 0.22) 0%, rgba(41, 221, 224, 0.06) 45%, rgba(11, 16, 32, 0) 72%)`,
            pointerEvents: "none",
          }}
        />
      )}

      <CanvasImage
        src={staticFile(BRAND_CHARACTER_ASSET)}
        style={{
          width: framing === "full-body" ? "100%" : width * (2 / 3) * (height / width),
          height: "100%",
          objectFit: "contain",
          scale: `${innerScale}`,
          transformOrigin: innerOrigin,
        }}
      />
    </div>
  );
};
