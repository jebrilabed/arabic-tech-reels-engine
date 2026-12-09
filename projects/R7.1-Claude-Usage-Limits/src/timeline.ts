export const R71_FPS = 30;
export const R71_WIDTH = 1080;
export const R71_HEIGHT = 1920;
/** Exact voiceover duration: 72.907750s -> ceil(72.907750 * 30) = 2188 frames (72.93s) */
export const R71_DURATION_FRAMES = 2188;

export const SCENES = {
  hook: { start: 0, end: 314, duration: 314 }, // 0.00s - 10.47s
  usage: { start: 314, end: 532, duration: 218 }, // 10.47s - 17.73s
  longChat: { start: 532, end: 746, duration: 214 }, // 17.73s - 24.87s
  messages: { start: 746, end: 967, duration: 221 }, // 24.87s - 32.23s
  projects: { start: 967, end: 1268, duration: 301 }, // 32.23s - 42.27s
  effort: { start: 1268, end: 1495, duration: 227 }, // 42.27s - 49.83s
  connectors: { start: 1495, end: 1777, duration: 282 }, // 49.83s - 59.23s
  shared: { start: 1777, end: 2048, duration: 271 }, // 59.23s - 68.27s
  ending: { start: 2048, end: 2188, duration: 140 }, // 68.27s - 72.93s
} as const;

/** Exact frame triggers derived from local Whisper word-level timestamps */
export const CUES = {
  // Scene 1: Hook
  hookBurn: 25, // 0.83s "بتحرق"
  hookLimit: 40, // 1.33s "limit Claude"
  hookMyth: 155, // 5.17s "بس لأنك بتسأل كتير"
  hookFiveHabits: 224, // 7.47s "خمس عادات"

  // Scene 2: Settings > Usage
  usageSettings: 391, // 13.03s "من Settings"
  usagePage: 436, // 14.53s "Usage"
  usageSession: 464, // 15.47s "شريط الجلسة"
  usageWeekly: 492, // 16.40s "والحد الأسبوعي"

  // Scene 3: Habit 1 — Long Conversations
  longContext: 551, // 18.37s "المحادثات الطويلة بتراكم سياق"
  longTaskDone: 651, // 21.70s "لما تخلص مهمة"
  longNewChat: 709, // 23.63s "افتح محادثة جديدة"

  // Scene 4: Habit 2 — Scattered vs Consolidated Messages
  msgScattered: 772, // 25.73s "بدل ما تبعت رسائل متفرقة"
  msgClarify: 839, // 27.97s "وترجع توضح كل شوي"
  msgCombined: 877, // 29.23s "اجمع طلبك برسالة واضحة ومتكاملة"

  // Scene 5: Habit 3 — Claude Projects
  projRepeat: 999, // 33.30s "ترفع نفس الملفات كل مرة؟"
  projUse: 1055, // 35.17s "استخدم Projects"
  projFiles: 1113, // 37.10s "ملفاتك وتعليماتك بالمشروع"
  projReuse: 1185, // 39.50s "ترجع تستخدمها بدل ما تعيد إرسالها"

  // Scene 6: Habit 4 — Effort Level
  effortMaxMyth: 1296, // 43.20s "مش كل مهمة بدها أعلى مستوى تفكير"
  effortSimple: 1363, // 45.43s "للمهام البسيطة"
  effortLower: 1414, // 47.13s "استخدم مستوى effort أقل"

  // Scene 7: Habit 5 — Tools & Connectors
  connContext: 1527, // 50.90s "انتبه للسياق اللي بتضيفه الأدوات والـ Connectors"
  connNeeded: 1613, // 53.77s "استخدم اللي بتحتاجه"
  connAvoid: 1668, // 55.60s "وتجنب تحميل المحادثة معلومات وأدوات مش ضرورية"

  // Scene 8: Shared Usage Pool
  sharedSurprise: 1777, // 59.23s "والمعلومة اللي ممكن تفاجئك"
  sharedWeb: 1851, // 61.70s "Claude على الموقع"
  sharedCode: 1889, // 62.97s "و Claude Code"
  sharedDesktop: 1915, // 63.83s "و Desktop"
  sharedPool: 1930, // 64.33s "بشارك نفس حدود الاستخدام"
  sharedNotSeparate: 1997, // 66.57s "مش لكل واحد limit منفصل"

  // Scene 9: Ending & Loop
  endingTry: 2048, // 68.27s "جرّب هالنصائح"
  endingShare: 2094, // 69.80s "وابعت الفيديو لصاحبك"
  loopMorph: 2152, // 71.73s -> smooth handoff to exact Frame 0 hero card
} as const;

export type CaptionWord = {
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly isLtr: boolean;
};

export type CaptionWord = {
  readonly text: string;
  readonly start: number;
  readonly end: number;
  readonly isLtr: boolean;
};

export type CaptionCue = {
  readonly start: number;
  readonly end: number;
  readonly text: string;
  readonly accent?: "cyan" | "orange" | "white";
  readonly words: readonly CaptionWord[];
};

export const MINIMAL_CAPTIONS: readonly CaptionCue[] = [
  {
    "start": 0,
    "end": 49,
    "text": "خمس عادات بتحرق limit",
    "accent": "cyan",
    "words": [
      {
        "text": "خمس",
        "start": 0,
        "end": 12,
        "isLtr": false
      },
      {
        "text": "عادات",
        "start": 12,
        "end": 25,
        "isLtr": false
      },
      {
        "text": "بتحرق",
        "start": 25,
        "end": 40,
        "isLtr": false
      },
      {
        "text": "limit",
        "start": 40,
        "end": 49,
        "isLtr": true
      }
    ]
  },
  {
    "start": 49,
    "end": 97,
    "text": "Claude وأنت مش منتبه",
    "accent": "orange",
    "words": [
      {
        "text": "Claude",
        "start": 49,
        "end": 63,
        "isLtr": true
      },
      {
        "text": "وأنت",
        "start": 63,
        "end": 74,
        "isLtr": false
      },
      {
        "text": "مش",
        "start": 74,
        "end": 82,
        "isLtr": false
      },
      {
        "text": "منتبه",
        "start": 82,
        "end": 97,
        "isLtr": false
      }
    ]
  },
  {
    "start": 97,
    "end": 155,
    "text": "limit Claude مش بخلص",
    "accent": "cyan",
    "words": [
      {
        "text": "limit",
        "start": 97,
        "end": 119,
        "isLtr": true
      },
      {
        "text": "Claude",
        "start": 119,
        "end": 131,
        "isLtr": true
      },
      {
        "text": "مش",
        "start": 131,
        "end": 136,
        "isLtr": false
      },
      {
        "text": "بخلص",
        "start": 136,
        "end": 155,
        "isLtr": false
      }
    ]
  },
  {
    "start": 155,
    "end": 216,
    "text": "بس لأنك بتسأل كتير",
    "accent": "orange",
    "words": [
      {
        "text": "بس",
        "start": 155,
        "end": 173,
        "isLtr": false
      },
      {
        "text": "لأنك",
        "start": 173,
        "end": 182,
        "isLtr": false
      },
      {
        "text": "بتسأل",
        "start": 182,
        "end": 192,
        "isLtr": false
      },
      {
        "text": "كتير",
        "start": 192,
        "end": 216,
        "isLtr": false
      }
    ]
  },
  {
    "start": 216,
    "end": 272,
    "text": "في خمس عادات بتحرقه",
    "accent": "cyan",
    "words": [
      {
        "text": "في",
        "start": 216,
        "end": 224,
        "isLtr": false
      },
      {
        "text": "خمس",
        "start": 224,
        "end": 236,
        "isLtr": false
      },
      {
        "text": "عادات",
        "start": 236,
        "end": 248,
        "isLtr": false
      },
      {
        "text": "بتحرقه",
        "start": 248,
        "end": 272,
        "isLtr": false
      }
    ]
  },
  {
    "start": 272,
    "end": 314,
    "text": "وأنت مش منتبه",
    "accent": "orange",
    "words": [
      {
        "text": "وأنت",
        "start": 272,
        "end": 283,
        "isLtr": false
      },
      {
        "text": "مش",
        "start": 283,
        "end": 290,
        "isLtr": false
      },
      {
        "text": "منتبه",
        "start": 290,
        "end": 314,
        "isLtr": false
      }
    ]
  },
  {
    "start": 314,
    "end": 347,
    "text": "أول شي،",
    "accent": "cyan",
    "words": [
      {
        "text": "أول",
        "start": 314,
        "end": 325,
        "isLtr": false
      },
      {
        "text": "شي،",
        "start": 325,
        "end": 347,
        "isLtr": false
      }
    ]
  },
  {
    "start": 347,
    "end": 392,
    "text": "راقب استهلاكك",
    "accent": "orange",
    "words": [
      {
        "text": "راقب",
        "start": 347,
        "end": 357,
        "isLtr": false
      },
      {
        "text": "استهلاكك",
        "start": 357,
        "end": 392,
        "isLtr": false
      }
    ]
  },
  {
    "start": 392,
    "end": 451,
    "text": "من Settings ادخل على Usage",
    "accent": "cyan",
    "words": [
      {
        "text": "من",
        "start": 392,
        "end": 400,
        "isLtr": false
      },
      {
        "text": "Settings",
        "start": 400,
        "end": 413,
        "isLtr": true
      },
      {
        "text": "ادخل",
        "start": 413,
        "end": 428,
        "isLtr": false
      },
      {
        "text": "على",
        "start": 428,
        "end": 436,
        "isLtr": false
      },
      {
        "text": "Usage",
        "start": 436,
        "end": 451,
        "isLtr": true
      }
    ]
  },
  {
    "start": 451,
    "end": 532,
    "text": "وشوف شريط الجلسة والحد الأسبوعي",
    "accent": "orange",
    "words": [
      {
        "text": "وشوف",
        "start": 451,
        "end": 463,
        "isLtr": false
      },
      {
        "text": "شريط",
        "start": 463,
        "end": 473,
        "isLtr": false
      },
      {
        "text": "الجلسة",
        "start": 473,
        "end": 492,
        "isLtr": false
      },
      {
        "text": "والحد",
        "start": 492,
        "end": 502,
        "isLtr": false
      },
      {
        "text": "الأسبوعي",
        "start": 502,
        "end": 532,
        "isLtr": false
      }
    ]
  },
  {
    "start": 532,
    "end": 557,
    "text": "واحد،",
    "accent": "cyan",
    "words": [
      {
        "text": "واحد،",
        "start": 532,
        "end": 557,
        "isLtr": false
      }
    ]
  },
  {
    "start": 557,
    "end": 636,
    "text": "المحادثات الطويلة بتراكم سياق أكتر",
    "accent": "orange",
    "words": [
      {
        "text": "المحادثات",
        "start": 557,
        "end": 574,
        "isLtr": false
      },
      {
        "text": "الطويلة",
        "start": 574,
        "end": 596,
        "isLtr": false
      },
      {
        "text": "بتراكم",
        "start": 596,
        "end": 609,
        "isLtr": false
      },
      {
        "text": "سياق",
        "start": 609,
        "end": 619,
        "isLtr": false
      },
      {
        "text": "أكتر",
        "start": 619,
        "end": 636,
        "isLtr": false
      }
    ]
  },
  {
    "start": 636,
    "end": 690,
    "text": "لما تخلص مهمة وتبدأ",
    "accent": "cyan",
    "words": [
      {
        "text": "لما",
        "start": 636,
        "end": 651,
        "isLtr": false
      },
      {
        "text": "تخلص",
        "start": 651,
        "end": 662,
        "isLtr": false
      },
      {
        "text": "مهمة",
        "start": 662,
        "end": 677,
        "isLtr": false
      },
      {
        "text": "وتبدأ",
        "start": 677,
        "end": 690,
        "isLtr": false
      }
    ]
  },
  {
    "start": 690,
    "end": 749,
    "text": "غيرها، افتح محادثة جديدة",
    "accent": "orange",
    "words": [
      {
        "text": "غيرها،",
        "start": 690,
        "end": 716,
        "isLtr": false
      },
      {
        "text": "افتح",
        "start": 716,
        "end": 719,
        "isLtr": false
      },
      {
        "text": "محادثة",
        "start": 719,
        "end": 736,
        "isLtr": false
      },
      {
        "text": "جديدة",
        "start": 736,
        "end": 749,
        "isLtr": false
      }
    ]
  },
  {
    "start": 873,
    "end": 874,
    "text": "ثنين،",
    "accent": "cyan",
    "words": [
      {
        "text": "ثنين،",
        "start": 873,
        "end": 899,
        "isLtr": false
      }
    ]
  },
  {
    "start": 776,
    "end": 831,
    "text": "بدل ما تبعت رسائل متفرقة",
    "accent": "orange",
    "words": [
      {
        "text": "بدل",
        "start": 776,
        "end": 788,
        "isLtr": false
      },
      {
        "text": "ما",
        "start": 788,
        "end": 793,
        "isLtr": false
      },
      {
        "text": "تبعت",
        "start": 793,
        "end": 800,
        "isLtr": false
      },
      {
        "text": "رسائل",
        "start": 800,
        "end": 811,
        "isLtr": false
      },
      {
        "text": "متفرقة",
        "start": 811,
        "end": 831,
        "isLtr": false
      }
    ]
  },
  {
    "start": 831,
    "end": 878,
    "text": "وترجع توضح كل شوي",
    "accent": "cyan",
    "words": [
      {
        "text": "وترجع",
        "start": 831,
        "end": 846,
        "isLtr": false
      },
      {
        "text": "توضح",
        "start": 846,
        "end": 859,
        "isLtr": false
      },
      {
        "text": "كل",
        "start": 859,
        "end": 866,
        "isLtr": false
      },
      {
        "text": "شوي",
        "start": 866,
        "end": 878,
        "isLtr": false
      }
    ]
  },
  {
    "start": 878,
    "end": 968,
    "text": "اجمع طلبك برسالة واضحة ومتكاملة",
    "accent": "orange",
    "words": [
      {
        "text": "اجمع",
        "start": 878,
        "end": 899,
        "isLtr": false
      },
      {
        "text": "طلبك",
        "start": 899,
        "end": 913,
        "isLtr": false
      },
      {
        "text": "برسالة",
        "start": 913,
        "end": 931,
        "isLtr": false
      },
      {
        "text": "واضحة",
        "start": 931,
        "end": 946,
        "isLtr": false
      },
      {
        "text": "ومتكاملة",
        "start": 946,
        "end": 968,
        "isLtr": false
      }
    ]
  },
  {
    "start": 968,
    "end": 1003,
    "text": "ثلاثة،",
    "accent": "cyan",
    "words": [
      {
        "text": "ثلاثة،",
        "start": 968,
        "end": 1003,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1003,
    "end": 1063,
    "text": "بترفع نفس الملفات كل مرة؟",
    "accent": "orange",
    "words": [
      {
        "text": "بترفع",
        "start": 1003,
        "end": 1012,
        "isLtr": false
      },
      {
        "text": "نفس",
        "start": 1012,
        "end": 1018,
        "isLtr": false
      },
      {
        "text": "الملفات",
        "start": 1018,
        "end": 1034,
        "isLtr": false
      },
      {
        "text": "كل",
        "start": 1034,
        "end": 1039,
        "isLtr": false
      },
      {
        "text": "مرة؟",
        "start": 1039,
        "end": 1063,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1063,
    "end": 1107,
    "text": "استخدم Projects",
    "accent": "cyan",
    "words": [
      {
        "text": "استخدم",
        "start": 1063,
        "end": 1076,
        "isLtr": false
      },
      {
        "text": "Projects",
        "start": 1076,
        "end": 1107,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1107,
    "end": 1185,
    "text": "حط ملفاتك وتعليماتك بالمشروع عشان",
    "accent": "orange",
    "words": [
      {
        "text": "حط",
        "start": 1107,
        "end": 1113,
        "isLtr": false
      },
      {
        "text": "ملفاتك",
        "start": 1113,
        "end": 1132,
        "isLtr": false
      },
      {
        "text": "وتعليماتك",
        "start": 1132,
        "end": 1151,
        "isLtr": false
      },
      {
        "text": "بالمشروع",
        "start": 1151,
        "end": 1173,
        "isLtr": false
      },
      {
        "text": "عشان",
        "start": 1173,
        "end": 1185,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1185,
    "end": 1236,
    "text": "ترجع تستخدمها بدل ما تعيد",
    "accent": "cyan",
    "words": [
      {
        "text": "ترجع",
        "start": 1185,
        "end": 1194,
        "isLtr": false
      },
      {
        "text": "تستخدمها",
        "start": 1194,
        "end": 1217,
        "isLtr": false
      },
      {
        "text": "بدل",
        "start": 1217,
        "end": 1224,
        "isLtr": false
      },
      {
        "text": "ما",
        "start": 1224,
        "end": 1229,
        "isLtr": false
      },
      {
        "text": "تعيد",
        "start": 1229,
        "end": 1236,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1236,
    "end": 1268,
    "text": "إرسالها كل مرة",
    "accent": "orange",
    "words": [
      {
        "text": "إرسالها",
        "start": 1236,
        "end": 1250,
        "isLtr": false
      },
      {
        "text": "كل",
        "start": 1250,
        "end": 1256,
        "isLtr": false
      },
      {
        "text": "مرة",
        "start": 1256,
        "end": 1268,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1268,
    "end": 1296,
    "text": "أربعة،",
    "accent": "cyan",
    "words": [
      {
        "text": "أربعة،",
        "start": 1268,
        "end": 1296,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1296,
    "end": 1330,
    "text": "مش كل مهمة بدها",
    "accent": "orange",
    "words": [
      {
        "text": "مش",
        "start": 1296,
        "end": 1304,
        "isLtr": false
      },
      {
        "text": "كل",
        "start": 1304,
        "end": 1310,
        "isLtr": false
      },
      {
        "text": "مهمة",
        "start": 1310,
        "end": 1322,
        "isLtr": false
      },
      {
        "text": "بدها",
        "start": 1322,
        "end": 1330,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1330,
    "end": 1363,
    "text": "أعلى مستوى تفكير",
    "accent": "cyan",
    "words": [
      {
        "text": "أعلى",
        "start": 1330,
        "end": 1337,
        "isLtr": false
      },
      {
        "text": "مستوى",
        "start": 1337,
        "end": 1348,
        "isLtr": false
      },
      {
        "text": "تفكير",
        "start": 1348,
        "end": 1363,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1363,
    "end": 1450,
    "text": "للمهام البسيطة استخدم مستوى effort",
    "accent": "orange",
    "words": [
      {
        "text": "للمهام",
        "start": 1363,
        "end": 1388,
        "isLtr": false
      },
      {
        "text": "البسيطة",
        "start": 1388,
        "end": 1415,
        "isLtr": false
      },
      {
        "text": "استخدم",
        "start": 1415,
        "end": 1428,
        "isLtr": false
      },
      {
        "text": "مستوى",
        "start": 1428,
        "end": 1441,
        "isLtr": false
      },
      {
        "text": "effort",
        "start": 1441,
        "end": 1450,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1450,
    "end": 1493,
    "text": "أقل إذا كان متاح",
    "accent": "cyan",
    "words": [
      {
        "text": "أقل",
        "start": 1450,
        "end": 1465,
        "isLtr": false
      },
      {
        "text": "إذا",
        "start": 1465,
        "end": 1474,
        "isLtr": false
      },
      {
        "text": "كان",
        "start": 1474,
        "end": 1479,
        "isLtr": false
      },
      {
        "text": "متاح",
        "start": 1479,
        "end": 1493,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1493,
    "end": 1532,
    "text": "وخمسة،",
    "accent": "orange",
    "words": [
      {
        "text": "وخمسة،",
        "start": 1493,
        "end": 1532,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1532,
    "end": 1577,
    "text": "انتبه للسياق اللي بتضيفه",
    "accent": "cyan",
    "words": [
      {
        "text": "انتبه",
        "start": 1532,
        "end": 1541,
        "isLtr": false
      },
      {
        "text": "للسياق",
        "start": 1541,
        "end": 1558,
        "isLtr": false
      },
      {
        "text": "اللي",
        "start": 1558,
        "end": 1563,
        "isLtr": false
      },
      {
        "text": "بتضيفه",
        "start": 1563,
        "end": 1577,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1577,
    "end": 1613,
    "text": "الأدوات والـ Connectors",
    "accent": "orange",
    "words": [
      {
        "text": "الأدوات",
        "start": 1577,
        "end": 1589,
        "isLtr": false
      },
      {
        "text": "والـ",
        "start": 1589,
        "end": 1596,
        "isLtr": false
      },
      {
        "text": "Connectors",
        "start": 1596,
        "end": 1613,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1618,
    "end": 1697,
    "text": "استخدم اللي بتحتاجه وتجنب تحميل",
    "accent": "cyan",
    "words": [
      {
        "text": "استخدم",
        "start": 1618,
        "end": 1641,
        "isLtr": false
      },
      {
        "text": "اللي",
        "start": 1641,
        "end": 1645,
        "isLtr": false
      },
      {
        "text": "بتحتاجه",
        "start": 1645,
        "end": 1672,
        "isLtr": false
      },
      {
        "text": "وتجنب",
        "start": 1672,
        "end": 1685,
        "isLtr": false
      },
      {
        "text": "تحميل",
        "start": 1685,
        "end": 1697,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1697,
    "end": 1774,
    "text": "المحادثة معلومات وأدوات مش ضرورية",
    "accent": "orange",
    "words": [
      {
        "text": "المحادثة",
        "start": 1697,
        "end": 1718,
        "isLtr": false
      },
      {
        "text": "معلومات",
        "start": 1718,
        "end": 1732,
        "isLtr": false
      },
      {
        "text": "وأدوات",
        "start": 1732,
        "end": 1747,
        "isLtr": false
      },
      {
        "text": "مش",
        "start": 1747,
        "end": 1753,
        "isLtr": false
      },
      {
        "text": "ضرورية",
        "start": 1753,
        "end": 1774,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1774,
    "end": 1837,
    "text": "والمعلومة اللي ممكن تفاجئك،",
    "accent": "cyan",
    "words": [
      {
        "text": "والمعلومة",
        "start": 1774,
        "end": 1796,
        "isLtr": false
      },
      {
        "text": "اللي",
        "start": 1796,
        "end": 1799,
        "isLtr": false
      },
      {
        "text": "ممكن",
        "start": 1799,
        "end": 1805,
        "isLtr": false
      },
      {
        "text": "تفاجئك،",
        "start": 1805,
        "end": 1837,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1837,
    "end": 1883,
    "text": "استخدام Claude على الموقع",
    "accent": "orange",
    "words": [
      {
        "text": "استخدام",
        "start": 1837,
        "end": 1851,
        "isLtr": false
      },
      {
        "text": "Claude",
        "start": 1851,
        "end": 1861,
        "isLtr": true
      },
      {
        "text": "على",
        "start": 1861,
        "end": 1865,
        "isLtr": false
      },
      {
        "text": "الموقع",
        "start": 1865,
        "end": 1883,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1883,
    "end": 1952,
    "text": "و Claude Code و Desktop بشارك",
    "accent": "cyan",
    "words": [
      {
        "text": "و",
        "start": 1883,
        "end": 1885,
        "isLtr": false
      },
      {
        "text": "Claude",
        "start": 1885,
        "end": 1899,
        "isLtr": true
      },
      {
        "text": "Code",
        "start": 1899,
        "end": 1909,
        "isLtr": true
      },
      {
        "text": "و",
        "start": 1909,
        "end": 1911,
        "isLtr": false
      },
      {
        "text": "Desktop",
        "start": 1911,
        "end": 1930,
        "isLtr": true
      },
      {
        "text": "بشارك",
        "start": 1930,
        "end": 1952,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1952,
    "end": 1997,
    "text": "نفس حدود الاستخدام",
    "accent": "orange",
    "words": [
      {
        "text": "نفس",
        "start": 1952,
        "end": 1959,
        "isLtr": false
      },
      {
        "text": "حدود",
        "start": 1959,
        "end": 1969,
        "isLtr": false
      },
      {
        "text": "الاستخدام",
        "start": 1969,
        "end": 1997,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1997,
    "end": 2047,
    "text": "مش لكل واحد limit منفصل",
    "accent": "cyan",
    "words": [
      {
        "text": "مش",
        "start": 1997,
        "end": 2005,
        "isLtr": false
      },
      {
        "text": "لكل",
        "start": 2005,
        "end": 2012,
        "isLtr": false
      },
      {
        "text": "واحد",
        "start": 2012,
        "end": 2024,
        "isLtr": false
      },
      {
        "text": "limit",
        "start": 2024,
        "end": 2029,
        "isLtr": true
      },
      {
        "text": "منفصل",
        "start": 2029,
        "end": 2047,
        "isLtr": false
      }
    ]
  },
  {
    "start": 2047,
    "end": 2130,
    "text": "جرب هالنصائح وابعت الفيديو لصاحبك",
    "accent": "orange",
    "words": [
      {
        "text": "جرب",
        "start": 2047,
        "end": 2066,
        "isLtr": false
      },
      {
        "text": "هالنصائح",
        "start": 2066,
        "end": 2089,
        "isLtr": false
      },
      {
        "text": "وابعت",
        "start": 2089,
        "end": 2100,
        "isLtr": false
      },
      {
        "text": "الفيديو",
        "start": 2100,
        "end": 2110,
        "isLtr": false
      },
      {
        "text": "لصاحبك",
        "start": 2110,
        "end": 2130,
        "isLtr": false
      }
    ]
  },
  {
    "start": 2130,
    "end": 2180,
    "text": "اللي ليمته دايمًا بخلص",
    "accent": "cyan",
    "words": [
      {
        "text": "اللي",
        "start": 2130,
        "end": 2137,
        "isLtr": false
      },
      {
        "text": "ليمته",
        "start": 2137,
        "end": 2146,
        "isLtr": false
      },
      {
        "text": "دايمًا",
        "start": 2146,
        "end": 2164,
        "isLtr": false
      },
      {
        "text": "بخلص",
        "start": 2164,
        "end": 2180,
        "isLtr": false
      }
    ]
  }
];
