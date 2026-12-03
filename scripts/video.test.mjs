import assert from "node:assert/strict";
import { tokenize, normalizeToken, alignWords, buildScenePlan } from "./video-director.mjs";
import { formatSrt, formatVtt, makeCaptionCues } from "./video-format.mjs";
import { scenePlanSchema, transcriptFileSchema } from "./video-schemas.mjs";

const script = "تخيل تسأل الذكاء الاصطناعي عن معلومة موجودة داخل 1000 ملف... كيف سيجد الإجابة الصحيحة؟ هنا تأتي تقنية RAG.";
const results = [];
async function test(name, fn) {
  try { await fn(); results.push({ name, ok: true }); }
  catch (error) { results.push({ name, ok: false, error }); }
}

function timedTranscript(text) {
  const words = tokenize(text).map((token, index) => ({ id: `w-${String(index + 1).padStart(4, "0")}`, text: token.text, startSec: index * 0.48 + 0.1, endSec: index * 0.48 + 0.38, timing: "whisper-dtw-estimated" }));
  const segments = [];
  for (let index = 0; index < words.length; index += 6) {
    const chunk = words.slice(index, index + 6);
    segments.push({ id: `segment-${String(segments.length + 1).padStart(3, "0")}`, startSec: chunk[0].startSec, endSec: chunk.at(-1).endSec, text: chunk.map((word) => word.text).join(" "), words: chunk });
  }
  return {
    schemaVersion: 1,
    text,
    language: "ar",
    task: "transcribe",
    source: { engine: "openai-whisper-local", model: "small", wordTiming: "whisper-dtw-estimated", translated: false, recordingSha256: "a".repeat(64) },
    segments,
  };
}

await test("Arabic normalization and word alignment preserve common Arabic variants", () => {
  assert.equal(normalizeToken("الإجابةُ"), normalizeToken("الاجابه"));
  const aligned = alignWords(tokenize("كيف سيجد الإجابة"), tokenize("كيف سيجد الإجابة"));
  assert.equal(aligned.wordErrorRate, 0);
  assert.equal(aligned.matchedWordCount, 3);
});

await test("local RAG plan uses voice timestamps and keeps the sample's four spoken beats", async () => {
  const transcript = timedTranscript(script);
  assert.equal(transcriptFileSchema.safeParse(transcript).success, true);
  const plan = await buildScenePlan({ project: { id: "rag-intro", topic: "كيف تعمل تقنية RAG؟", script }, transcript, fps: 30, durationInFrames: 30 * 15 });
  assert.equal(scenePlanSchema.safeParse(plan).success, true);
  assert.equal(plan.reviewRequired, false);
  assert.equal(plan.scenes.length, 4);
  assert.equal(plan.scenes[1].visual.type, "documents");
  assert.deepEqual(plan.scenes.map((scene) => [scene.startFrame, scene.endFrame]).every(([start, end]) => start !== null && end !== null && end > start), true);
  assert.notEqual(plan.scenes[0].endFrame - plan.scenes[0].startFrame, plan.scenes[1].endFrame - plan.scenes[1].startFrame);
  const withUnexpectedField = structuredClone(plan);
  withUnexpectedField.scenes[0].unexpectedComponent = " arbitrary React";
  assert.equal(scenePlanSchema.safeParse(withUnexpectedField).success, false);
});

await test("mismatch blocks timing instead of inventing scene durations", async () => {
  const transcript = timedTranscript("اليوم نستخدم تقنيات مثل React لبناء تطبيقات ذكية");
  const plan = await buildScenePlan({ project: { id: "rag-intro", topic: "RAG", script }, transcript, fps: 30, durationInFrames: 900 });
  assert.equal(plan.reviewRequired, true);
  assert.ok(plan.alignment.wordErrorRate > plan.alignment.threshold);
  assert.ok(plan.scenes.every((scene) => scene.startFrame === null && scene.endFrame === null));
});

await test("local visual rules support comparison, data flow, code, databases, and number emphasis", async () => {
  const genericScript = "تعرف على الفكرة. نقارن بين واجهة API وبيانات JSON. تمر الإجابة عبر ثلاث خطوات. تخزن النتيجة في قاعدة بيانات. الرقم المهم هو 42.";
  const transcript = timedTranscript(genericScript);
  const plan = await buildScenePlan({ project: { id: "visual-library", topic: "شرح تقني", script: genericScript }, transcript, fps: 30, durationInFrames: 900 });
  assert.equal(scenePlanSchema.safeParse(plan).success, true);
  assert.deepEqual(plan.scenes.map((scene) => scene.visual.type), ["hook", "comparison", "dataflow", "database", "number"]);
});

await test("Gemini provider falls back locally without a key and does not send transcript text", async () => {
  const transcript = timedTranscript(script);
  const plan = await buildScenePlan({ project: { id: "rag-intro", topic: "كيف تعمل تقنية RAG؟", script }, transcript, fps: 30, durationInFrames: 900, provider: "gemini", env: {} });
  assert.equal(plan.director.provider, "local");
  assert.equal(plan.director.transcriptSentExternally, false);
  assert.ok(plan.alignment.warnings.some((warning) => warning.includes("Gemini director unavailable")));
});

await test("subtitle exports retain Arabic and valid SRT/VTT timestamps", () => {
  const captions = [{ startSec: 1.234, endSec: 2.567, text: "كيف سيجد الإجابة الصحيحة؟" }];
  assert.equal(formatSrt(captions), "1\n00:00:01,234 --> 00:00:02,567\nكيف سيجد الإجابة الصحيحة؟\n");
  assert.equal(formatVtt(captions), "WEBVTT\n\n00:00:01.234 --> 00:00:02.567\nكيف سيجد الإجابة الصحيحة؟\n");
});

await test("Arabic subtitle cues use configurable word counts and actual word timestamps", () => {
  const transcript = timedTranscript(script);
  const cues = makeCaptionCues(transcript, 4);
  assert.equal(cues[0].words.length, 4);
  assert.equal(cues[0].startSec, transcript.segments[0].words[0].startSec);
  assert.equal(cues[0].endSec, transcript.segments[0].words[3].endSec);
  assert.match(formatSrt(cues), /كيف/);
  assert.throws(() => makeCaptionCues(transcript, 13), /1 to 12/);
});

for (const result of results) {
  if (result.ok) console.log(`PASS ${result.name}`);
  else console.error(`FAIL ${result.name}: ${result.error instanceof Error ? result.error.stack : result.error}`);
}
console.log(`${results.filter((result) => result.ok).length}/${results.length} video generator checks passed.`);
if (results.some((result) => !result.ok)) process.exitCode = 1;
