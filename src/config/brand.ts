/**
 * Official brand tokens, video specifications, and master asset paths
 * for the Arabic tech Reels production system.
 */

export const BRAND_COLORS = {
  /** Primary background */
  darkNavy: "#0B1020",
  /** Primary accent */
  cyan: "#29DDE0",
  /** Secondary accent */
  orange: "#FFAD24",
  /** Main text */
  offWhite: "#F4F4F8",
  /** Secondary text */
  mutedGray: "#9299AA",
} as const;

export const REEL_SPEC = {
  width: 1080,
  height: 1920,
  fps: 30,
  durationInSeconds: 60,
  durationInFrames: 60 * 30,
} as const;

/** Safe-zone padding (px) to avoid Reels/Shorts/TikTok UI overlays */
export const REEL_SAFE_ZONE = {
  top: 180,
  bottom: 300,
  horizontal: 80,
} as const;

/** Master character asset in public/ (1024x1536 RGBA PNG) */
export const BRAND_CHARACTER_ASSET =
  "characters/Pixel Art Traveler Avatar.png" as const;
