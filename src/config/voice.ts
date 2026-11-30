/**
 * Voice Configuration — Milestone 8 Hybrid Voice Workflow
 *
 * Defines voice modes, processing config, and the pronunciation dictionary
 * for mixed Arabic/English narration.
 */

// ─── Voice Mode ──────────────────────────────────────────────────────────────

export type VoiceMode =
  | "recorded"   // Mode A: User records → AI-enhanced
  | "cloned"     // Mode B: AI voice clone
  | "tts";       // Mode C: edge-tts multilingual (existing pipeline)

// ─── Processing Config ───────────────────────────────────────────────────────

export interface VoiceProcessingConfig {
  /** Target integrated loudness in LUFS (EBU R128). Default: -16 */
  targetLufs: number;
  /** True peak ceiling in dBTP. Default: -1.5 */
  truePeakDb: number;
  /** Loudness range target in LU. Default: 11 */
  loudnessRange: number;
  /** High-pass filter cutoff frequency in Hz. Default: 80 */
  highPassHz: number;
  /** Whether to apply light noise reduction via arnndn. Default: true */
  denoiseEnabled: boolean;
  /** Denoiser strength 0–1. Default: 0.5 (moderate, preserves voice) */
  denoiseStrength: number;
  /** Whether to apply dynamic audio normalization. Default: true */
  dynNormEnabled: boolean;
  /** Whether to apply gentle compression. Default: true */
  compressionEnabled: boolean;
  /** Compression threshold in dB. Default: -18 */
  compressionThreshold: number;
  /** Compression ratio n:1. Default: 3 */
  compressionRatio: number;
  /** Attack time in ms. Default: 5 */
  compressionAttackMs: number;
  /** Release time in ms. Default: 50 */
  compressionReleaseMs: number;
}

export const DEFAULT_VOICE_PROCESSING: VoiceProcessingConfig = {
  targetLufs: -16,
  truePeakDb: -1.5,
  loudnessRange: 11,
  highPassHz: 80,
  denoiseEnabled: true,
  denoiseStrength: 0.5,
  dynNormEnabled: false, // Avoid if acompressor is on — can fight each other
  compressionEnabled: true,
  compressionThreshold: -18,
  compressionRatio: 3,
  compressionAttackMs: 5,
  compressionReleaseMs: 50,
};

// ─── Pronunciation Dictionary ─────────────────────────────────────────────────
//
// Keys: original term as it appears in the script.
// Values: how edge-tts or the TTS engine should pronounce it.
//
// Rules:
//  - English terms inside Arabic sentences stay English (handled by language detection)
//  - Abbreviations are spelled out with spaces so TTS reads each letter
//  - Compounds like "Next.js" need the dot removed to avoid ambiguity

export type PronunciationDictionary = Record<string, string>;

export const PRONUNCIATION_DICT: PronunciationDictionary = {
  // JavaScript frameworks & runtimes
  "Next.js":    "Next JS",
  "Node.js":    "Node JS",
  "Vue.js":     "Vue JS",
  "Nuxt.js":    "Nuxt JS",
  "Express.js": "Express JS",

  // Languages & tools — spoken as-is but ensure no Arabic phonetics
  "TypeScript":      "TypeScript",
  "JavaScript":      "JavaScript",
  "React":           "React",
  "Redux":           "Redux",
  "GraphQL":         "GraphQL",
  "TailwindCSS":     "Tailwind CSS",
  "Tailwind":        "Tailwind",
  "Prisma":          "Prisma",
  "Docker":          "Docker",
  "Kubernetes":      "Kubernetes",
  "Supabase":        "Supabase",
  "Vercel":          "Vercel",
  "Netlify":         "Netlify",

  // Abbreviations — spell out for TTS clarity
  "API":    "A P I",
  "REST":   "R E S T",
  "SDK":    "S D K",
  "CLI":    "C L I",
  "SSR":    "S S R",
  "CSR":    "C S R",
  "SPA":    "S P A",
  "PWA":    "P W A",
  "JWT":    "J W T",
  "OAuth":  "O Auth",
  "SQL":    "S Q L",
  "URL":    "U R L",
  "HTTP":   "H T T P",
  "HTTPS":  "H T T P S",
  "CSS":    "C S S",
  "HTML":   "H T M L",
  "JSON":   "J S O N",
  "XML":    "X M L",

  // AI / ML terms
  "AI":     "A I",
  "ML":     "M L",
  "LLM":    "L L M",
  "RAG":    "R A G",
  "GPT":    "G P T",
  "NLP":    "N L P",
  "CV":     "C V",

  // Common tech English words used in Arabic speech
  "Backend":        "Backend",
  "Frontend":       "Frontend",
  "Fullstack":      "Full Stack",
  "Full-stack":     "Full Stack",
  "Database":       "Database",
  "Deployment":     "Deployment",
  "Authentication": "Authentication",
  "Authorization":  "Authorization",
  "Framework":      "Framework",
  "Library":        "Library",
  "Component":      "Component",
  "Repository":     "Repository",
  "GitHub":         "GitHub",
  "GitLab":         "GitLab",
  "DevOps":         "Dev Ops",
  "CI/CD":          "C I C D",
  "npm":            "N P M",
  "yarn":           "Yarn",
  "pnpm":           "P N P M",
};

// ─── Voice Providers ──────────────────────────────────────────────────────────

export type TTSProvider = "edge" | "azure";

export interface VoiceProfile {
  arabic: string;   // BCP-47 voice name
  english: string;  // BCP-47 voice name
  rate?: string;    // e.g. "-10%"
  pitch?: string;   // e.g. "-5Hz"
}

export const DEFAULT_VOICE_PROFILE: VoiceProfile = {
  arabic:  "ar-SA-HamedNeural",   // Male Arabic, clear for tech content
  english: "en-US-AndrewNeural",  // Male English, conversational+authoritative
  rate:    "-5%",
  pitch:   "0Hz",
};

export const VOICE_PROFILES: Record<string, VoiceProfile> = {
  "arabic-male-sa":  { arabic: "ar-SA-HamedNeural",   english: "en-US-AndrewNeural", rate: "-5%" },
  "arabic-female-sa":{ arabic: "ar-SA-ZariyahNeural", english: "en-US-JennyNeural",  rate: "-5%" },
  "arabic-male-eg":  { arabic: "ar-EG-ShakirNeural",  english: "en-US-AndrewNeural", rate: "-5%" },
  "arabic-female-eg":{ arabic: "ar-EG-SalmaNeural",   english: "en-US-JennyNeural",  rate: "-5%" },
};
