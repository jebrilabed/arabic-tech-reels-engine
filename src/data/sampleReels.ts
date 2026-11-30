import { ReelScript } from "../schemas/reelSchema";

/**
 * Sample Reel 1 — Category: Technology & Tech Education ("tech-ai")
 * Topic: Runtime API Validation in TypeScript using Zod
 * Scenes: Hook → CodeBlock → TerminalWindow → Outro
 */
export const techAiZodReelScript: ReelScript = {
  id: "tech-ai-zod-validation",
  title: "التحقق من البيانات في TypeScript باستخدام Zod",
  category: "tech-ai",
  fps: 30,
  width: 1080,
  height: 1920,
  audio: {
    musicSrc: null,
    musicVolume: 0.35,
    duckVolume: 0.07,
    duckFadeFrames: 12,
    voiceoverVolume: 0.95,
    sfxVolume: 0.55,
    silent: false,
  },
  subtitles: {
    enabled: true,
    accentColor: "cyan",
  },
  scenes: [
    {
      id: "hook",
      type: "hook",
      durationInFrames: 75,
      badgeText: "تطوير البرمجيات • TypeScript",
      titleText: "لماذا تفشل تطبيقات TypeScript عند استلام بيانات API؟",
      highlightTerms: ["TypeScript", "API"],
      subtitleText: "الحل في مكتبة واحدة: Zod",
      characterHeight: 680,
      transition: { type: "slide", direction: "from-right", durationInFrames: 15 },
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 8,
        durationInFrames: 60,
      },
      sfx: [{ offsetFrame: 0, type: "whoosh" }],
      subtitle: {
        text: "أنواع TypeScript تختفي وقت التشغيل، وهنا يأتي دور Zod",
        startOffsetFrames: 8,
        endOffsetFrames: 68,
      },
    },
    {
      id: "code",
      type: "code",
      durationInFrames: 105,
      heading: "تعريف Schema والتحقق التلقائي",
      language: "typescript",
      fileName: "user-schema.ts",
      startRevealFrame: 6,
      framesPerLine: 6,
      activeLine: 7,
      fontSize: 22,
      showLineNumbers: true,
      code: `import { z } from "zod";

const UserSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  role: z.enum(["admin", "user"]),
});

const parsed = UserSchema.safeParse(apiData);`,
      background: { showGrid: false, accentGlow: "top" },
      transition: { type: "wipe", direction: "from-bottom-left", durationInFrames: 15 },
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 10,
        durationInFrames: 85,
      },
      sfx: [{ offsetFrame: 6, type: "switch" }],
      subtitle: {
        text: "بـ 5 أسطر فقط تتحقق من كل حقل وتستخرج النوع تلقائياً",
        startOffsetFrames: 10,
        endOffsetFrames: 95,
      },
    },
    {
      id: "terminal",
      type: "terminal",
      durationInFrames: 100,
      heading: "اختبار التحقق في الطرفية",
      prompt: "~/api-service $",
      title: "Terminal — zsh",
      fontSize: 21,
      showCursor: true,
      commands: [
        {
          command: "npx tsx validate-user.ts",
          startFrame: 6,
          typingDurationFrames: 24,
          outputDelayFrames: 6,
          output: [
            { text: "Checking payload against UserSchema...", style: "info" },
            { text: "Valid user: { name: 'Jebril', role: 'admin' }", style: "success" },
            { text: "0 runtime type errors found", style: "success" },
          ],
        },
      ],
      background: { showGrid: true, accentGlow: "bottom" },
      transition: { type: "fade", durationInFrames: 15 },
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 10,
        durationInFrames: 80,
      },
      sfx: [
        { offsetFrame: 36, type: "ding" },
      ],
      subtitle: {
        text: "أي بيانات خاطئة يتم رفضها فوراً قبل أن تسبب أعطالاً",
        startOffsetFrames: 12,
        endOffsetFrames: 92,
      },
    },
    {
      id: "outro",
      type: "outro",
      durationInFrames: 75,
      titleText: "احمِ مشروعك مع Zod و TypeScript اليوم",
      highlightTerms: ["Zod", "TypeScript"],
      subtitleText: "احفظ الفيديو وشاركه مع مبرمج",
      ctaHandle: "@your_channel",
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 8,
        durationInFrames: 60,
      },
      sfx: [{ offsetFrame: 5, type: "whoosh" }],
      subtitle: {
        text: "احفظ الفيديو وجرّب Zod في مشروعك القادم",
        startOffsetFrames: 8,
        endOffsetFrames: 68,
      },
    },
  ],
};

/**
 * Sample Reel 2 — Category: Websites, Tools & Applications ("websites-tools")
 * Topic: Ray.so — Creating Clean Code Screenshots & Snippets
 * Scenes: Hook → Browser + Cursor → ComparisonSplit → StepListCard → Outro
 */
export const webToolsRaySoReelScript: ReelScript = {
  id: "web-tools-rayso-review",
  title: "أداة Ray.so لتحويل الأكواد إلى صور احترافية",
  category: "websites-tools",
  fps: 30,
  width: 1080,
  height: 1920,
  audio: {
    musicSrc: null,
    musicVolume: 0.35,
    duckVolume: 0.07,
    duckFadeFrames: 12,
    voiceoverVolume: 0.95,
    sfxVolume: 0.55,
    silent: false,
  },
  subtitles: {
    enabled: true,
    accentColor: "orange",
  },
  scenes: [
    {
      id: "hook",
      type: "hook",
      durationInFrames: 75,
      badgeText: "مواقع وأدوات • مجانية",
      titleText: "كيف تصمم صور أكواد احترافية في 10 ثوانٍ؟",
      highlightTerms: ["صور أكواد", "10 ثوانٍ"],
      subtitleText: "مراجعة أداة ray.so للمطورين وصناع المحتوى",
      characterHeight: 680,
      transition: { type: "slide", direction: "from-bottom", durationInFrames: 15 },
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 8,
        durationInFrames: 60,
      },
      sfx: [{ offsetFrame: 0, type: "whoosh" }],
      subtitle: {
        text: "بدلاً من لقطات الشاشة العادية، جرّب أداة ray.so",
        startOffsetFrames: 8,
        endOffsetFrames: 68,
      },
    },
    {
      id: "browser-demo",
      type: "browser",
      durationInFrames: 105,
      heading: "تجربة الموقع مباشرة",
      highlightTerms: ["الموقع"],
      url: "https://ray.so",
      browserTitle: "Ray.so — Create beautiful images of your code",
      accentColor: "cyan",
      mockup: {
        appName: "Ray.so Studio",
        badgeText: "Free • No Sign-up",
        variant: "web",
      },
      cursorWaypoints: [
        { frame: 10, x: 180, y: 260 },
        { frame: 40, x: 480, y: 420, click: true },
        { frame: 75, x: 740, y: 200, click: true },
      ],
      background: { showGrid: true, accentGlow: "center" },
      transition: { type: "slide", direction: "from-right", durationInFrames: 15 },
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 8,
        durationInFrames: 88,
      },
      sfx: [
        { offsetFrame: 40, type: "click" },
        { offsetFrame: 75, type: "click" },
      ],
      subtitle: {
        text: "افتح ray.so والصق الكود واختر الثيم المناسب فوراً",
        startOffsetFrames: 10,
        endOffsetFrames: 95,
      },
    },
    {
      id: "comparison",
      type: "comparison",
      durationInFrames: 95,
      title: "الفرق في جودة العرض",
      layout: "side-by-side",
      leftSide: {
        label: "لقطة شاشة عادية",
        accent: "muted",
        items: [
          "خلفية غير متناسقة",
          "دقة منخفضة عند التكبير",
          "صعوبة القراءة على الهاتف",
        ],
      },
      rightSide: {
        label: "باستخدام Ray.so",
        accent: "cyan",
        items: [
          "تدرجات لونية احترافية",
          "تصدير SVG و PNG بدقة عالية",
          "جاهز للنشر على Reels و X",
        ],
      },
      background: { showGrid: false, accentGlow: "top" },
      transition: { type: "fade", durationInFrames: 15 },
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 8,
        durationInFrames: 80,
      },
      sfx: [{ offsetFrame: 12, type: "switch" }],
      subtitle: {
        text: "الفرق واضح: دقة عالية وتصميم جاهز لمنصات التواصل",
        startOffsetFrames: 10,
        endOffsetFrames: 86,
      },
    },
    {
      id: "steps",
      type: "steps",
      durationInFrames: 100,
      heading: "3 خطوات سريعة للاستخدام",
      accentColor: "orange",
      staggerFrames: 10,
      steps: [
        { title: "افتح ray.so", description: "بدون تسجيل دخول أو اشتراك" },
        { title: "الصق الكود واختر اللغة", description: "يدعم TypeScript و Python و JSON" },
        { title: "صدّر الصورة بدقة 4x", description: "Export PNG أو نسخ مباشر" },
      ],
      background: { showGrid: true, accentGlow: "bottom" },
      transition: { type: "slide", direction: "from-left", durationInFrames: 15 },
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 8,
        durationInFrames: 84,
      },
      sfx: [{ offsetFrame: 15, type: "ding" }],
      subtitle: {
        text: "ثلاث خطوات بسيطة وتحصل على تصميم جاهز للنشر",
        startOffsetFrames: 10,
        endOffsetFrames: 92,
      },
    },
    {
      id: "outro",
      type: "outro",
      durationInFrames: 75,
      titleText: "جرّب ray.so في منشورك القادم",
      highlightTerms: ["ray.so"],
      subtitleText: "تابعنا للمزيد من الأدوات المفيدة",
      ctaHandle: "@your_channel",
      voiceover: {
        src: "audio/voiceover-placeholder.wav",
        startOffsetFrames: 8,
        durationInFrames: 60,
      },
      sfx: [{ offsetFrame: 5, type: "whoosh" }],
      subtitle: {
        text: "تابع الحساب لمزيد من الأدوات التقنية المجانية",
        startOffsetFrames: 8,
        endOffsetFrames: 68,
      },
    },
  ],
};
