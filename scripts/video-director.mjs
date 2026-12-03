const WORD_RE = /[\p{L}\p{N}]+(?:['’.-][\p{L}\p{N}]+)*/gu;
const ALIGNMENT_THRESHOLD = 0.2;

export const tokenize = (text) => [...text.matchAll(WORD_RE)].map((match) => ({
  text: match[0],
  start: match.index ?? 0,
  end: (match.index ?? 0) + match[0].length,
}));

export const normalizeToken = (word) => word
  .normalize("NFD")
  .replace(/[\u0300-\u036f\u064b-\u065f\u0670\u06d6-\u06ed]/gu, "")
  .replace(/[أإآٱ]/gu, "ا")
  .replace(/ى/gu, "ي")
  .replace(/ة/gu, "ه")
  .toLocaleLowerCase("ar");

export function alignWords(scriptWords, transcriptWords) {
  const a = scriptWords.map((word) => normalizeToken(word.text));
  const b = transcriptWords.map((word) => normalizeToken(word.text));
  const dp = Array.from({ length: a.length + 1 }, () => new Uint32Array(b.length + 1));
  for (let i = 0; i <= a.length; i++) dp[i][0] = i;
  for (let j = 0; j <= b.length; j++) dp[0][j] = j;
  for (let i = 1; i <= a.length; i++) {
    for (let j = 1; j <= b.length; j++) {
      const replace = dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1);
      dp[i][j] = Math.min(replace, dp[i - 1][j] + 1, dp[i][j - 1] + 1);
    }
  }
  const scriptToTranscript = new Map();
  let i = a.length;
  let j = b.length;
  while (i > 0 || j > 0) {
    if (i > 0 && j > 0 && dp[i][j] === dp[i - 1][j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)) {
      if (a[i - 1] === b[j - 1]) scriptToTranscript.set(i - 1, j - 1);
      i--;
      j--;
    } else if (i > 0 && dp[i][j] === dp[i - 1][j] + 1) {
      i--;
    } else {
      j--;
    }
  }
  const edits = dp[a.length][b.length];
  return {
    scriptToTranscript,
    edits,
    wordErrorRate: a.length === 0 ? 1 : edits / a.length,
    matchedWordCount: scriptToTranscript.size,
  };
}

function splitScript(script) {
  const clauses = [];
  const punctuationSplit = script.split(/(?<=[.!?؟؛…])\s+/u).map((part) => part.trim()).filter(Boolean);
  for (const clause of punctuationSplit) {
    if (/^تخيل(?:\s|$)/u.test(clause) && /\sعن\s/u.test(clause)) {
      const at = clause.search(/\sعن\s/u);
      const first = clause.slice(0, at).trim();
      const rest = clause.slice(at + 1).trim();
      if (first && rest) clauses.push(first, rest);
      else clauses.push(clause);
    } else {
      clauses.push(clause);
    }
  }
  return clauses;
}

function chooseSceneType(text, index) {
  if (index === 0) return { storyBeat: "hook", type: "hook", purpose: "Introduce the spoken hook with a strong Arabic title" };
  if (/[؟?]|(?:^|[^\p{L}])(?:كيف|ليش|لماذا|هل|متى|أين)(?=$|[^\p{L}])/u.test(text)) return { storyBeat: "question", type: "search", purpose: "Turn the spoken question into a visual search cue" };
  if (/(?:^|[^\p{L}])(?:مقارنة|مقابل|بين|بدل|أكثر من|أقل من|على عكس)(?=$|[^\p{L}])/u.test(text)) return { storyBeat: "explanation", type: "comparison", purpose: "Show a split visual comparison without adding labels or claims" };
  if (/(?:^|[^\p{L}])(?:خطوة|خطوات|عملية|يمر عبر|يتدفق|يربط|تدفق)(?=$|[^\p{L}])/u.test(text)) return { storyBeat: "explanation", type: "dataflow", purpose: "Show an abstract connected flow; spoken text remains the only explanation" };
  if (/\b(?:API|JSON|HTTP|React|Python|JavaScript|TypeScript|SQL)\b/u.test(text)) return { storyBeat: "support", type: "code", purpose: "Use an abstract code-panel motif without fabricating code" };
  if (/\d/u.test(text) && /ملف|ملفات|مستند|مستندات/u.test(text)) return { storyBeat: "problem", type: "documents", purpose: "Show a document field and emphasize only the spoken number" };
  if (/\d/u.test(text)) return { storyBeat: "problem", type: "number", purpose: "Emphasize the exact number spoken in this phrase" };
  if (/ملف|ملفات|مستند|مستندات/u.test(text)) return { storyBeat: "problem", type: "documents", purpose: "Show a document field without adding document contents" };
  if (/\bRAG\b/u.test(text)) return { storyBeat: "conclusion", type: "network", purpose: "Land on the spoken technical term with an abstract network visual" };
  if (/قاعدة بيانات|قاعدة|بيانات/u.test(text)) return { storyBeat: "support", type: "database", purpose: "Use an abstract database visual without inventing data" };
  return { storyBeat: "support", type: "text", purpose: "Emphasize the exact spoken phrase using the established visual identity" };
}

function emphasisFrom(text) {
  const number = text.match(/\d[\d,.]*/u)?.[0];
  const acronym = text.match(/\b[A-Z]{2,8}\b/u)?.[0];
  if (number) return [number];
  if (acronym) return [acronym];
  return [];
}

function makeScenes(script, transcript, alignment, fps, durationInFrames) {
  const clauses = splitScript(script);
  let scriptOffset = 0;
  let flatIndex = 0;
  const allScriptWords = tokenize(script);
  const transcriptWords = transcript.segments.flatMap((segment) => segment.words);
  const scenePlans = [];
  for (const [index, clause] of clauses.entries()) {
    const words = tokenize(clause);
    const globalStart = allScriptWords.findIndex((word, ix) => ix >= flatIndex && word.start >= scriptOffset);
    const clauseWords = globalStart < 0 ? [] : allScriptWords.slice(globalStart, globalStart + words.length);
    const wordIds = [];
    let firstSec = Number.POSITIVE_INFINITY;
    let lastSec = Number.NEGATIVE_INFINITY;
    let fullyAligned = clauseWords.length === words.length && words.length > 0;
    for (let localIndex = 0; localIndex < words.length; localIndex++) {
      const transcriptIndex = alignment.scriptToTranscript.get(globalStart + localIndex);
      const spokenWord = transcriptIndex === undefined ? undefined : transcriptWords[transcriptIndex];
      if (!spokenWord || normalizeToken(spokenWord.text) !== normalizeToken(words[localIndex].text)) {
        fullyAligned = false;
        continue;
      }
      wordIds.push(spokenWord.id);
      firstSec = Math.min(firstSec, spokenWord.startSec);
      lastSec = Math.max(lastSec, spokenWord.endSec);
    }
    const aligned = fullyAligned && wordIds.length === words.length;
    const leadFrames = 6;
    const holdFrames = 18;
    const startFrame = aligned ? Math.max(0, Math.floor(firstSec * fps) - leadFrames) : null;
    const endFrame = aligned ? Math.min(durationInFrames, Math.ceil(lastSec * fps) + holdFrames) : null;
    const choice = chooseSceneType(clause, index);
    scenePlans.push({
      id: `scene-${String(index + 1).padStart(2, "0")}`,
      title: clause,
      spokenText: clause,
      startFrame,
      endFrame,
      transcriptWordIds: wordIds,
      storyBeat: choice.storyBeat,
      visual: { type: choice.type, purpose: choice.purpose, emphasis: emphasisFrom(clause) },
      transition: "fade",
      notes: aligned ? [`Timed from local Whisper word timestamps; ${leadFrames}-frame lead and ${holdFrames}-frame post-phrase hold.`] : ["Timing withheld because the script phrase could not be aligned to actual transcript words."],
    });
    if (globalStart >= 0) flatIndex = globalStart + words.length;
    scriptOffset += clause.length;
  }
  return scenePlans;
}

function sceneSuggestions(text, scene) {
  return {
    sceneId: scene.id,
    spokenText: scene.spokenText,
    visualType: scene.visual.type,
    visualPurpose: scene.visual.purpose,
    emphasis: scene.visual.emphasis,
  };
}

async function applyGeminiSuggestions(project, transcript, scenes, env) {
  const apiKey = env.GEMINI_API_KEY;
  const model = env.GEMINI_MODEL;
  if (!apiKey || !model) throw new Error("Gemini was selected but GEMINI_API_KEY or GEMINI_MODEL is missing. No audio is ever sent; only text and word timestamps are sent when --provider gemini is explicit.");
  const prompt = {
    task: "Suggest scene visual treatments for an Arabic spoken reel. Do not rewrite speech, add factual text, or change timings. Return JSON only.",
    topic: project.topic,
    script: project.script,
    transcript: transcript.text,
    scenes: scenes.map((scene) => sceneSuggestions(project.script, scene)),
    allowedVisualTypes: ["hook", "documents", "search", "keyword", "text", "number", "process", "comparison", "code", "network", "database", "dataflow"],
    output: { scenes: [{ sceneId: "scene-01", visualType: "hook", visualPurpose: "string", emphasis: ["spoken word only"] }] },
  };
  const response = await fetch(`https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`, {
    method: "POST",
    headers: { "content-type": "application/json", "x-goog-api-key": apiKey },
    body: JSON.stringify({ contents: [{ role: "user", parts: [{ text: JSON.stringify(prompt) }] }], generationConfig: { responseMimeType: "application/json", temperature: 0.2 } }),
    signal: AbortSignal.timeout(90_000),
  });
  const body = await response.json().catch(() => null);
  if (!response.ok) throw new Error(`Gemini request failed with HTTP ${response.status}.`);
  const text = body?.candidates?.[0]?.content?.parts?.find((part) => typeof part.text === "string")?.text;
  if (!text) throw new Error("Gemini returned no scene JSON.");
  const result = JSON.parse(text);
  const byId = new Map(scenes.map((scene) => [scene.id, scene]));
  for (const suggestion of result.scenes ?? []) {
    const scene = byId.get(suggestion.sceneId);
    if (!scene) continue;
    if (["hook", "documents", "search", "keyword", "text", "number", "process", "comparison", "code", "network", "database", "dataflow"].includes(suggestion.visualType)) scene.visual.type = suggestion.visualType;
    if (typeof suggestion.visualPurpose === "string" && suggestion.visualPurpose.length < 180) scene.visual.purpose = suggestion.visualPurpose;
    if (Array.isArray(suggestion.emphasis)) {
      const spoken = new Set(tokenize(scene.spokenText).map((item) => normalizeToken(item.text)));
      scene.visual.emphasis = suggestion.emphasis.filter((item) => typeof item === "string" && spoken.has(normalizeToken(item))).slice(0, 4);
    }
  }
  return { provider: "gemini", model, transcriptSentExternally: true };
}

export async function buildScenePlan({ project, transcript, fps, durationInFrames, auto = false, provider = "local", env = process.env }) {
  const scriptWords = tokenize(project.script);
  const transcriptWords = transcript.segments.flatMap((segment) => segment.words);
  const alignment = alignWords(scriptWords, transcriptWords);
  const clauses = splitScript(project.script);
  let scenes = makeScenes(project.script, transcript, alignment, fps, durationInFrames);
  const wordTimingMissing = transcriptWords.length === 0;
  const sceneUnaligned = scenes.some((scene) => scene.startFrame === null || scene.endFrame === null);
  const highError = alignment.wordErrorRate > ALIGNMENT_THRESHOLD;
  const reviewRequired = wordTimingMissing || highError || sceneUnaligned;
  const warnings = [];
  if (wordTimingMissing) warnings.push("No word-level timing is available; no scene timing was inferred.");
  if (highError) warnings.push(`Script/transcript mismatch: word error rate ${(alignment.wordErrorRate * 100).toFixed(1)}% exceeds ${(ALIGNMENT_THRESHOLD * 100).toFixed(0)}%. Edit the transcript or provide the complete spoken script, then re-plan.`);
  if (sceneUnaligned && !highError && !wordTimingMissing) warnings.push("At least one phrase has no exact word-level match; review the edited transcript before rendering.");
  let director = { provider: "local", model: null, transcriptSentExternally: false };
  if (provider === "gemini") {
    try {
      director = await applyGeminiSuggestions(project, transcript, scenes, env);
    } catch (error) {
      warnings.push(`Gemini director unavailable; deterministic local plan retained. ${error instanceof Error ? error.message : String(error)}`);
      director = { provider: "local", model: env.GEMINI_MODEL ?? null, transcriptSentExternally: Boolean(env.GEMINI_API_KEY && env.GEMINI_MODEL) };
    }
  }
  const validScenes = scenes.length > 0 ? scenes : clauses.map((clause, index) => ({
    id: `scene-${String(index + 1).padStart(2, "0")}`, title: clause, spokenText: clause,
    startFrame: null, endFrame: null, transcriptWordIds: [], storyBeat: index === 0 ? "hook" : "support",
    visual: { type: index === 0 ? "hook" : "text", purpose: "Review spoken text and timing", emphasis: [] }, transition: "fade", notes: [],
  }));
  return {
    schemaVersion: 1,
    projectId: project.id,
    title: project.topic,
    fps,
    durationInFrames,
    status: reviewRequired ? "review-required" : auto ? "auto-approved" : "draft",
    reviewRequired,
    alignment: {
      scriptWordCount: scriptWords.length,
      transcriptWordCount: transcriptWords.length,
      wordErrorRate: alignment.wordErrorRate,
      matchedWordCount: alignment.matchedWordCount,
      threshold: ALIGNMENT_THRESHOLD,
      timingSource: "whisper-dtw-estimated",
      warnings,
    },
    scenes: validScenes,
    generatedAt: new Date().toISOString(),
    director,
  };
}

export function createAssetsPlan(scenePlan) {
  return {
    schemaVersion: 1,
    generatedAt: new Date().toISOString(),
    source: "local scene heuristics",
    assets: [],
    generatedGraphics: scenePlan.scenes.map((scene) => ({ sceneId: scene.id, kind: scene.visual.type, purpose: scene.visual.purpose })),
    externalDownloads: [],
    note: "Visuals are composed in Remotion from script text and brand shapes. No remote media or copyrighted music is downloaded automatically.",
  };
}

