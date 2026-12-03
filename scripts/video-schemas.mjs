import { z } from "zod";

const transcriptWord = z.object({ id: z.string().min(1), text: z.string().min(1), startSec: z.number().nonnegative(), endSec: z.number().positive(), timing: z.enum(["whisper-dtw-estimated", "segment-estimated"]) }).refine((word) => word.endSec > word.startSec);
const transcriptSegment = z.object({ id: z.string().min(1), startSec: z.number().nonnegative(), endSec: z.number().positive(), text: z.string(), words: z.array(transcriptWord) }).refine((segment) => segment.endSec > segment.startSec);

export const transcriptFileSchema = z.object({
  schemaVersion: z.literal(1), text: z.string(), language: z.string(), task: z.literal("transcribe"),
  source: z.object({ engine: z.literal("openai-whisper-local"), model: z.string(), wordTiming: z.literal("whisper-dtw-estimated"), translated: z.literal(false), recordingSha256: z.string().regex(/^[a-f0-9]{64}$/i) }),
  segments: z.array(transcriptSegment),
});

export const scenePlanSchema = z.object({
  schemaVersion: z.literal(1), projectId: z.string().regex(/^[a-z0-9][a-z0-9-]{0,63}$/), title: z.string().min(1),
  fps: z.number().int().min(15).max(60), durationInFrames: z.number().int().positive(),
  status: z.enum(["draft", "review-required", "approved", "auto-approved"]), reviewRequired: z.boolean(),
  alignment: z.object({ scriptWordCount: z.number().int().nonnegative(), transcriptWordCount: z.number().int().nonnegative(), wordErrorRate: z.number().nonnegative(), matchedWordCount: z.number().int().nonnegative(), threshold: z.number().min(0).max(1), timingSource: z.literal("whisper-dtw-estimated"), warnings: z.array(z.string()) }).strict(),
  scenes: z.array(z.object({ id: z.string().regex(/^scene-[a-z0-9-]+$/), title: z.string().min(1), spokenText: z.string().min(1), startFrame: z.number().int().nonnegative().nullable(), endFrame: z.number().int().positive().nullable(), transcriptWordIds: z.array(z.string()), storyBeat: z.enum(["hook", "problem", "question", "explanation", "conclusion", "support"]), visual: z.object({ type: z.enum(["hook", "documents", "search", "keyword", "text", "number", "process", "comparison", "code", "network", "database", "dataflow"]), purpose: z.string().min(1), emphasis: z.array(z.string()) }).strict(), transition: z.enum(["fade", "cut"]), notes: z.array(z.string()) }).strict().refine((scene) => scene.startFrame === null || scene.endFrame === null || scene.endFrame > scene.startFrame)).min(1),
  generatedAt: z.string().datetime(), director: z.object({ provider: z.enum(["local", "gemini"]), model: z.string().nullable(), transcriptSentExternally: z.boolean() }).strict(),
}).strict();

export function validateScenePlan(input) {
  return scenePlanSchema.safeParse(input);
}

