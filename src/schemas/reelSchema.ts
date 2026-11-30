import { z } from "zod";
import { REEL_SPEC } from "../config/brand";

// ─── Shared Enums & Primitives ───────────────────────────────────────────────

export const reelCategorySchema = z.enum([
  "tech-ai",
  "educational",
  "websites-tools",
]);
export type ReelCategory = z.infer<typeof reelCategorySchema>;

export const sfxTypeSchema = z.enum([
  "whoosh",
  "click",
  "switch",
  "ding",
  "pageTurn",
  "whip",
]);

export const transitionConfigSchema = z.object({
  type: z.enum(["slide", "fade", "wipe", "none"]).default("slide"),
  direction: z
    .enum(["from-left", "from-right", "from-top", "from-bottom", "from-bottom-left"])
    .optional(),
  durationInFrames: z.number().int().min(0).max(45).default(15),
});

export const sceneSubtitleSchema = z.object({
  text: z.string().min(1),
  /** Frame offset relative to the scene start (default 5) */
  startOffsetFrames: z.number().int().min(0).default(5),
  /** Frame offset relative to the scene start (defaults to scene duration - 5) */
  endOffsetFrames: z.number().int().min(1).optional(),
  words: z
    .array(
      z.object({
        text: z.string().min(1),
        startFrame: z.number().int().min(0),
        endFrame: z.number().int().min(1),
      }),
    )
    .optional(),
});

export const sceneVoiceoverSchema = z.object({
  /** Relative path under public/ (e.g. "audio/vo-1.mp3") or https:// URL */
  src: z.string().min(1),
  /** Frame offset relative to the scene start (default 0) */
  startOffsetFrames: z.number().int().min(0).default(0),
  /** Duration in frames; omit to play to end of file or scene */
  durationInFrames: z.number().int().min(1).optional(),
  volume: z.number().min(0).max(1).optional(),
});

export const sceneSfxSchema = z.object({
  /** Frame offset relative to the scene start */
  offsetFrame: z.number().int().min(0),
  type: sfxTypeSchema,
  volume: z.number().min(0).max(1).optional(),
});

export const sceneBackgroundSchema = z.object({
  showGrid: z.boolean().default(true),
  accentGlow: z.enum(["top", "center", "bottom", "none"]).default("center"),
});

// Common fields inherited by every scene
const baseSceneFields = {
  id: z.string().min(1),
  durationInFrames: z.number().int().min(15),
  transition: transitionConfigSchema.optional(),
  subtitle: sceneSubtitleSchema.optional(),
  voiceover: sceneVoiceoverSchema.optional(),
  sfx: z.array(sceneSfxSchema).optional(),
  background: sceneBackgroundSchema.optional(),
};

// ─── Scene Variants (mapped 1:1 to existing components) ──────────────────────

export const hookSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("hook"),
  badgeText: z.string().optional(),
  titleText: z.string().min(1),
  highlightTerms: z.array(z.string()).optional(),
  subtitleText: z.string().optional(),
  characterHeight: z.number().int().min(200).max(1100).optional(),
});

export const outroSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("outro"),
  titleText: z.string().min(1),
  highlightTerms: z.array(z.string()).optional(),
  subtitleText: z.string().optional(),
  ctaHandle: z.string().optional(),
});

export const codeSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("code"),
  heading: z.string().optional(),
  code: z.string().min(1),
  language: z
    .enum(["typescript", "javascript", "python", "bash", "json", "plain"])
    .default("typescript"),
  fileName: z.string().optional(),
  startRevealFrame: z.number().int().min(0).default(5),
  framesPerLine: z.number().int().min(1).default(5),
  activeLine: z.number().int().min(1).nullable().optional(),
  fontSize: z.number().int().min(14).max(36).default(22),
  showLineNumbers: z.boolean().default(true),
});

export const terminalSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("terminal"),
  heading: z.string().optional(),
  prompt: z.string().default("~/project $"),
  title: z.string().default("Terminal"),
  fontSize: z.number().int().min(14).max(34).default(22),
  showCursor: z.boolean().default(true),
  commands: z
    .array(
      z.object({
        command: z.string().min(1),
        startFrame: z.number().int().min(0),
        typingDurationFrames: z.number().int().min(1).optional(),
        outputDelayFrames: z.number().int().min(0).optional(),
        outputStaggerFrames: z.number().int().min(1).optional(),
        output: z
          .array(
            z.object({
              text: z.string(),
              style: z
                .enum(["success", "error", "info", "warning", "plain"])
                .optional(),
            }),
          )
          .optional(),
      }),
    )
    .min(1),
});

export const aiPipelineSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("ai-pipeline"),
  heading: z.string().optional(),
  highlightTerms: z.array(z.string()).optional(),
  height: z.number().int().min(300).max(1100).default(820),
  nodeStaggerFrames: z.number().int().min(1).default(10),
  particlesPerEdge: z.number().int().min(1).max(8).default(3),
  nodes: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        sublabel: z.string().optional(),
        icon: z.string().optional(),
        accent: z
          .enum(["cyan", "orange", "purple", "green", "muted"])
          .optional(),
        x: z.number().min(0).max(100),
        y: z.number().min(0).max(100),
      }),
    )
    .min(2),
  edges: z.array(
    z.object({
      from: z.string().min(1),
      to: z.string().min(1),
      particleColor: z
        .enum(["cyan", "orange", "purple", "green", "muted"])
        .optional(),
    }),
  ),
});

export const browserSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("browser"),
  heading: z.string().optional(),
  highlightTerms: z.array(z.string()).optional(),
  url: z.string().min(1),
  browserTitle: z.string().optional(),
  accentColor: z.enum(["cyan", "orange"]).default("cyan"),
  /** Optional inner AppMockupFrame preview inside the BrowserWindow */
  mockup: z
    .object({
      appName: z.string().min(1),
      badgeText: z.string().optional(),
      variant: z.enum(["web", "mobile"]).default("web"),
    })
    .optional(),
  cursorWaypoints: z
    .array(
      z.object({
        frame: z.number().int().min(0),
        x: z.number(),
        y: z.number(),
        click: z.boolean().optional(),
      }),
    )
    .optional(),
});

export const comparisonSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("comparison"),
  title: z.string().optional(),
  layout: z.enum(["side-by-side", "top-bottom"]).default("side-by-side"),
  leftSide: z.object({
    label: z.string().min(1),
    items: z.array(z.string().min(1)).min(1),
    accent: z.enum(["cyan", "orange", "muted"]).default("cyan"),
  }),
  rightSide: z.object({
    label: z.string().min(1),
    items: z.array(z.string().min(1)).min(1),
    accent: z.enum(["cyan", "orange", "muted"]).default("orange"),
  }),
});

export const stepsSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("steps"),
  heading: z.string().optional(),
  accentColor: z.enum(["cyan", "orange"]).default("cyan"),
  staggerFrames: z.number().int().min(1).default(8),
  steps: z
    .array(
      z.object({
        number: z.number().int().min(1).optional(),
        title: z.string().min(1),
        description: z.string().optional(),
      }),
    )
    .min(1),
});

export const statsSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("stats"),
  heading: z.string().optional(),
  highlightTerms: z.array(z.string()).optional(),
  showCharacterBadge: z.boolean().default(true),
  stats: z
    .array(
      z.object({
        value: z.number(),
        unit: z.string().optional(),
        label: z.string().min(1),
        accentColor: z.enum(["cyan", "orange"]).optional(),
      }),
    )
    .min(1),
});

export const conceptDiagramSceneSchema = z.object({
  ...baseSceneFields,
  type: z.literal("concept-diagram"),
  heading: z.string().optional(),
  highlightTerms: z.array(z.string()).optional(),
  height: z.number().int().min(300).max(1100).default(720),
  nodes: z
    .array(
      z.object({
        id: z.string().min(1),
        label: z.string().min(1),
        sublabel: z.string().optional(),
        accent: z.enum(["cyan", "orange", "muted"]).optional(),
        x: z.number().min(0).max(100),
        y: z.number().min(0).max(100),
      }),
    )
    .min(2),
  edges: z
    .array(
      z.object({
        from: z.string().min(1),
        to: z.string().min(1),
        label: z.string().optional(),
        color: z.enum(["cyan", "orange", "muted"]).optional(),
      }),
    )
    .optional(),
});

export const reelSceneSchema = z.discriminatedUnion("type", [
  hookSceneSchema,
  outroSceneSchema,
  codeSceneSchema,
  terminalSceneSchema,
  aiPipelineSceneSchema,
  browserSceneSchema,
  comparisonSceneSchema,
  stepsSceneSchema,
  statsSceneSchema,
  conceptDiagramSceneSchema,
]);

export type ReelScene = z.infer<typeof reelSceneSchema>;

// ─── Top-Level Reel Script Schema ────────────────────────────────────────────

export const reelScriptSchema = z.object({
  id: z.string().min(1),
  title: z.string().min(1),
  category: reelCategorySchema,
  fps: z.number().int().min(15).max(60).default(REEL_SPEC.fps),
  width: z.number().int().min(360).default(REEL_SPEC.width),
  height: z.number().int().min(640).default(REEL_SPEC.height),
  scenes: z.array(reelSceneSchema).min(1),
  audio: z
    .object({
      musicSrc: z.string().nullable().default(null),
      musicVolume: z.number().min(0).max(1).default(0.35),
      duckVolume: z.number().min(0).max(1).default(0.07),
      duckFadeFrames: z.number().int().min(0).default(12),
      voiceoverVolume: z.number().min(0).max(1).default(0.95),
      sfxVolume: z.number().min(0).max(1).default(0.55),
      silent: z.boolean().default(false),
    })
    .optional(),
  subtitles: z
    .object({
      enabled: z.boolean().default(true),
      accentColor: z.enum(["cyan", "orange"]).default("cyan"),
      bottomOffset: z.number().int().min(0).optional(),
    })
    .optional(),
});

export type ReelScript = z.infer<typeof reelScriptSchema>;
