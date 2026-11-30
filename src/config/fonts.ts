import { loadFont as loadIbmPlexSansArabic } from "@remotion/google-fonts/IBMPlexSansArabic";
import { loadFont as loadJetBrainsMono } from "@remotion/google-fonts/JetBrainsMono";

/**
 * Load official brand fonts once at module evaluation so Remotion
 * automatically blocks rendering until fonts are ready.
 */
const arabicFont = loadIbmPlexSansArabic("normal", {
  weights: ["400", "500", "600", "700"],
  subsets: ["arabic", "latin"],
});

const codeFont = loadJetBrainsMono("normal", {
  weights: ["400", "500", "700"],
  subsets: ["latin"],
});

export const BRAND_FONTS = {
  /** Primary Arabic UI, title, and subtitle font */
  arabic: arabicFont.fontFamily,
  /** Monospace font for code snippets and terminal windows */
  code: codeFont.fontFamily,
} as const;
