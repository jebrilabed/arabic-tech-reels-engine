import { ReelScript } from "../schemas/reelSchema";

/**
 * Milestone 7 — First Full Production Test (~62.7s / 1880 frames @ 30 FPS)
 *
 * Uses:
 *  - Real Arabic neural voiceover MP3s (public/audio/prod-vo-1..5,7.mp3)
 *  - Ambient background music (public/audio/music-ambient.mp3) with auto-ducking
 *  - Scene-synchronized SFX events
 *  - Synchronized RTL Arabic subtitles
 *  - 6 diverse scenes: hook → ai-pipeline → code → terminal → comparison → outro
 */
export const productionReel60sScript: ReelScript = {
  id: "full-production-rag-60s",
  title: "كيف تبني نظام RAG بالذكاء الاصطناعي في دقائق؟",
  category: "tech-ai",
  fps: 30,
  width: 1080,
  height: 1920,
  audio: {
    musicSrc: "audio/music-ambient.mp3",
    musicVolume: 0.28,
    duckVolume: 0.06,
    duckFadeFrames: 12,
    voiceoverVolume: 0.98,
    sfxVolume: 0.55,
    silent: false,
  },
  subtitles: {
    enabled: true,
    accentColor: "cyan",
  },
  scenes: [
    // ── Scene 1: Hook (0–376, vo: 5..371) ─────────────────────────────────────
    {
      id: "hook",
      type: "hook",
      durationInFrames: 376,
      badgeText: "ذكاء اصطناعي • RAG",
      titleText: "لماذا يخطئ الذكاء الاصطناعي في بياناتك الخاصة؟",
      highlightTerms: ["الذكاء الاصطناعي", "بياناتك"],
      subtitleText: "كيف تحلّ هذه المشكلة بتقنية RAG في دقائق",
      characterHeight: 680,
      transition: { type: "slide", direction: "from-right", durationInFrames: 15 },
      voiceover: {
        src: "audio/prod-vo-1.mp3",
        startOffsetFrames: 5,
        durationInFrames: 366,
      },
      sfx: [{ offsetFrame: 0, type: "whoosh" }],
      subtitle: {
        text: "النموذج لا يرى ملفاتك الحديثة، وهنا يأتي دور تقنية الـ RAG",
        startOffsetFrames: 12,
        endOffsetFrames: 360,
      },
    },

    // ── Scene 2: AI Workflow Pipeline (vo: 18..369) ───────────────────────────
    {
      id: "pipeline",
      type: "ai-pipeline",
      durationInFrames: 374,
      heading: "آلية عمل نظام RAG",
      highlightTerms: ["RAG"],
      height: 820,
      nodeStaggerFrames: 14,
      particlesPerEdge: 4,
      nodes: [
        { id: "user",      label: "المستخدم",  sublabel: "السؤال",           icon: "👤", accent: "muted",  x: 50, y: 8  },
        { id: "embed",     label: "Embedding", sublabel: "تحويل النص",       icon: "🔡", accent: "orange", x: 20, y: 28 },
        { id: "retrieval", label: "Retrieval", sublabel: "البحث في القاعدة", icon: "🔍", accent: "orange", x: 80, y: 28 },
        { id: "context",   label: "Context",   sublabel: "السياق الصحيح",    icon: "📄", accent: "cyan",   x: 50, y: 50 },
        { id: "llm",       label: "LLM",       sublabel: "صياغة الإجابة",    icon: "🤖", accent: "purple", x: 50, y: 72 },
        { id: "response",  label: "الإجابة",   sublabel: "دقيقة وموثوقة",    icon: "💬", accent: "cyan",   x: 50, y: 92 },
      ],
      edges: [
        { from: "user",      to: "embed",     particleColor: "orange" },
        { from: "user",      to: "retrieval", particleColor: "orange" },
        { from: "embed",     to: "context",   particleColor: "cyan"   },
        { from: "retrieval", to: "context",   particleColor: "cyan"   },
        { from: "context",   to: "llm",       particleColor: "purple" },
        { from: "llm",       to: "response",  particleColor: "cyan"   },
      ],
      background: { showGrid: false, accentGlow: "center" },
      transition: { type: "wipe", direction: "from-bottom-left", durationInFrames: 15 },
      voiceover: {
        src: "audio/prod-vo-2.mp3",
        startOffsetFrames: 18,
        durationInFrames: 351,
      },
      sfx: [
        { offsetFrame: 15, type: "switch" },
        { offsetFrame: 120, type: "ding" },
      ],
      subtitle: {
        text: "يبحث النظام في قاعدة بياناتك أولاً ثم يرسل السياق للنموذج",
        startOffsetFrames: 18,
        endOffsetFrames: 364,
      },
    },

    // ── Scene 3: CodeBlock (vo: 18..333) ──────────────────────────────────────
    {
      id: "code",
      type: "code",
      durationInFrames: 338,
      heading: "تطبيق RAG في TypeScript",
      language: "typescript",
      fileName: "rag-query.ts",
      startRevealFrame: 15,
      framesPerLine: 12,
      activeLine: 6,
      fontSize: 22,
      showLineNumbers: true,
      code: `import { OpenAI } from "openai";
import { retrieveContext } from "./retrieval";

async function askWithRag(question: string) {
  const context = await retrieveContext(question);
  const res = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: context },
      { role: "user", content: question },
    ],
  });
  return res.choices[0].message.content;
}`,
      background: { showGrid: false, accentGlow: "top" },
      transition: { type: "fade", durationInFrames: 15 },
      voiceover: {
        src: "audio/prod-vo-3.mp3",
        startOffsetFrames: 18,
        durationInFrames: 315,
      },
      sfx: [{ offsetFrame: 15, type: "pageTurn" }],
      subtitle: {
        text: "نستخرج السياق بسطر واحد ونمرره للنموذج ليصبح الرد موثوقاً",
        startOffsetFrames: 18,
        endOffsetFrames: 328,
      },
    },

    // ── Scene 4: TerminalWindow (vo: 18..281) ─────────────────────────────────
    {
      id: "terminal",
      type: "terminal",
      durationInFrames: 286,
      heading: "التثبيت والتشغيل من الطرفية",
      prompt: "~/rag-app $",
      title: "Terminal — bash",
      fontSize: 21,
      showCursor: true,
      commands: [
        {
          command: "npm install openai",
          startFrame: 18,
          typingDurationFrames: 32,
          outputDelayFrames: 8,
          output: [
            { text: "added 48 packages in 1.9s", style: "success" },
          ],
        },
        {
          command: "npx tsx test-rag.ts",
          startFrame: 85,
          typingDurationFrames: 36,
          outputDelayFrames: 10,
          output: [
            { text: "Retrieved 4 relevant chunks (94ms)", style: "info" },
            { text: "Answer grounded in local docs (0 hallucinations)", style: "success" },
          ],
        },
      ],
      background: { showGrid: true, accentGlow: "bottom" },
      transition: { type: "slide", direction: "from-left", durationInFrames: 15 },
      voiceover: {
        src: "audio/prod-vo-4.mp3",
        startOffsetFrames: 18,
        durationInFrames: 263,
      },
      sfx: [
        { offsetFrame: 50, type: "click" },
        { offsetFrame: 145, type: "ding" },
      ],
      subtitle: {
        text: "نثبّت المكتبات ونشغّل الاختبار لنرى دقة النتائج في ثوانٍ",
        startOffsetFrames: 18,
        endOffsetFrames: 276,
      },
    },

    // ── Scene 5: ComparisonSplit (vo: 18..330) ────────────────────────────────
    {
      id: "comparison",
      type: "comparison",
      durationInFrames: 335,
      title: "الفرق في جودة الإجابات",
      layout: "side-by-side",
      leftSide: {
        label: "بدون RAG",
        accent: "muted",
        items: [
          "يعتمد على تدريب قديم",
          "قد يخترع معلومات غير صحيحة",
          "لا يعرف ملفات شركتك",
        ],
      },
      rightSide: {
        label: "مع RAG",
        accent: "cyan",
        items: [
          "بيانات محدّثة لحظياً",
          "إجابات مستندة لمصادر حقيقية",
          "دقة عالية في التخصصات",
        ],
      },
      background: { showGrid: true, accentGlow: "center" },
      transition: { type: "slide", direction: "from-bottom", durationInFrames: 15 },
      voiceover: {
        src: "audio/prod-vo-5.mp3",
        startOffsetFrames: 18,
        durationInFrames: 312,
      },
      sfx: [{ offsetFrame: 18, type: "switch" }],
      subtitle: {
        text: "الفرق واضح: مع RAG كل إجابة مستندة إلى بياناتك المحدّثة",
        startOffsetFrames: 18,
        endOffsetFrames: 325,
      },
    },

    // ── Scene 6: Outro (vo: 18..241) ──────────────────────────────────────────
    {
      id: "outro",
      type: "outro",
      durationInFrames: 246,
      titleText: "ابدأ ببناء تطبيقات AI أذكى اليوم",
      highlightTerms: ["AI", "أذكى"],
      subtitleText: "احفظ الفيديو وشاركه مع مطوّر",
      ctaHandle: "@your_channel",
      voiceover: {
        src: "audio/prod-vo-7.mp3",
        startOffsetFrames: 18,
        durationInFrames: 223,
      },
      sfx: [
        { offsetFrame: 12, type: "whoosh" },
        { offsetFrame: 180, type: "ding" },
      ],
      subtitle: {
        text: "احفظ الفيديو وابدأ ببناء تطبيقات ذكاء اصطناعي احترافية",
        startOffsetFrames: 18,
        endOffsetFrames: 238,
      },
    },
  ],
};
