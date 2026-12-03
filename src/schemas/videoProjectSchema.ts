import { z } from "zod";

export const transcriptWordSchema = z.object({
  id: z.string().min(1),
  text: z.string().min(1),
  startSec: z.number().nonnegative(),
  endSec: z.number().positive(),
  timing: z.enum(["whisper-dtw-estimated", "segment-estimated"]).default("whisper-dtw-estimated"),
}).refine((word) => word.endSec > word.startSec, "Word end must follow its start");

export const transcriptSegmentSchema = z.object({
  id: z.string().min(1),
  startSec: z.number().nonnegative(),
  endSec: z.number().positive(),
  text: z.string(),
  words: z.array(transcriptWordSchema).default([]),
}).refine((segment) => segment.endSec > segment.startSec, "Segment end must follow its start");

export const transcriptFileSchema = z.object({
  schemaVersion: z.literal(1),
  text: z.string(),
  language: z.string().default("ar"),
  task: z.literal("transcribe"),
  source: z.object({
    engine: z.literal("openai-whisper-local"),
    model: z.string(),
    wordTiming: z.literal("whisper-dtw-estimated"),
    translated: z.literal(false),
    recordingSha256: z.string().regex(/^[a-f0-9]{64}$/i),
  }),
  segments: z.array(transcriptSegmentSchema),
});

export const scenePlanSceneSchema = z.object({
  id: z.string().regex(/^scene-[a-z0-9-]+$/),
  title: z.string().min(1),
  spokenText: z.string().min(1),
  startFrame: z.number().int().nonnegative().nullable(),
  endFrame: z.number().int().positive().nullable(),
  transcriptWordIds: z.array(z.string()),
  storyBeat: z.enum(["hook", "problem", "question", "explanation", "conclusion", "support"]),
  visual: z.object({
    type: z.enum(["hook", "documents", "search", "keyword", "text", "number", "process", "comparison", "code", "network", "database", "dataflow"]),
    purpose: z.string().min(1),
    emphasis: z.array(z.string()).default([]),
  }).strict(),
  // eslint-disable-next-line @remotion/non-pure-animation -- Serialized scene transition choice, not a rendered animation.
  transition: z.enum(["fade", "cut"]).default("fade"),
  notes: z.array(z.string()).default([]),
}).strict().refine(
  (scene) => scene.startFrame === null || scene.endFrame === null || scene.endFrame > scene.startFrame,
  "Scene endFrame must follow startFrame",
);

export const scenePlanSchema = z.object({
  schemaVersion: z.literal(1),
  projectId: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/),
  title: z.string().min(1),
  fps: z.number().int().min(15).max(60),
  durationInFrames: z.number().int().positive(),
  status: z.enum(["draft", "review-required", "approved", "auto-approved"]),
  reviewRequired: z.boolean(),
  alignment: z.object({
    scriptWordCount: z.number().int().nonnegative(),
    transcriptWordCount: z.number().int().nonnegative(),
    wordErrorRate: z.number().min(0),
    matchedWordCount: z.number().int().nonnegative(),
    threshold: z.number().min(0).max(1),
    timingSource: z.literal("whisper-dtw-estimated"),
    warnings: z.array(z.string()),
  }).strict(),
  scenes: z.array(scenePlanSceneSchema).min(1),
  generatedAt: z.string().datetime(),
  director: z.object({
    provider: z.enum(["local", "gemini"]),
    model: z.string().nullable(),
    transcriptSentExternally: z.boolean(),
  }).strict(),
}).strict();

export const automatedReelPropsSchema = z.object({
  scenePlan: scenePlanSchema,
  transcript: transcriptFileSchema,
  wordsPerCaption: z.number().int().min(1).max(12).default(5),
  voiceoverSrc: z.string().optional(),
  musicSrc: z.string().nullable().optional(),
  musicVolume: z.number().min(0).max(1).default(0.14),
  duckedMusicVolume: z.number().min(0).max(1).default(0.035),
  hyperFramesOverlaySrc: z.string().optional(),
  includeAudio: z.boolean().default(true),
}).strict();

export type TranscriptWord = z.infer<typeof transcriptWordSchema>;
export type TranscriptSegment = z.infer<typeof transcriptSegmentSchema>;
export type TranscriptFile = z.infer<typeof transcriptFileSchema>;
export type ScenePlanScene = z.infer<typeof scenePlanSceneSchema>;
export type ScenePlan = z.infer<typeof scenePlanSchema>;
export type AutomatedReelProps = z.infer<typeof automatedReelPropsSchema>;
