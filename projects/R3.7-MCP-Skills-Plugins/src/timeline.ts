export const R37_FPS = 30;
export const R37_WIDTH = 1080;
export const R37_HEIGHT = 1920;
export const R37_DURATION_FRAMES = 1631; // 54.367s @ 30fps

export const SCENES = {
  hook: { start: 0, end: 155, duration: 155 }, // 0.00s - 5.16s
  concepts: { start: 155, end: 409, duration: 254 }, // 5.16s - 13.64s
  mcp: { start: 409, end: 692, duration: 283 }, // 13.64s - 23.06s
  skills: { start: 692, end: 1014, duration: 322 }, // 23.06s - 33.80s
  plugins: { start: 1014, end: 1214, duration: 200 }, // 33.80s - 40.48s
  rule: { start: 1214, end: 1508, duration: 294 }, // 40.48s - 50.28s
  ending: { start: 1508, end: 1631, duration: 123 }, // 50.28s - 54.36s
} as const;

/** Exact frame triggers derived from local Whisper word-level timestamps */
export const CUES = {
  // Scene 1: Hook
  hookSkill: 18, // 0.60s "سكيل"
  hookEmails: 61, // 2.02s "إيميلاتي"
  hookFailed: 88, // 2.92s "وما صار شي؟"
  hookWhy: 130, // 4.32s "ليش؟"

  // Scene 2: 3 Concepts
  conceptsMcp: 231, // 7.70s "MCP"
  conceptsSkills: 262, // 8.74s "Skills"
  conceptsPlugins: 299, // 9.96s "Plugins"
  conceptsEmployee: 377, // 12.58s "موظف جديد"

  // Scene 3: MCP
  mcpBadge: 450, // 15.00s "الباج اللي بيفتح الأبواب" -> تصريح الوصول
  mcpEmail: 496, // 16.52s "الإيميل"
  mcpFiles: 532, // 17.74s "الملفات"
  mcpCalendar: 550, // 18.34s "والتقويم"
  mcpContrast: 634, // 21.13s "بس ما عنده وصول للأدوات"

  // Scene 4: Skills
  skillPlaybook: 733, // 24.42s "دليل الإجراءات"
  skillReport: 803, // 26.78s "تقرير بأسلوب شركتك"
  skillInstructions: 850, // 28.32s "ملف تعليمات"
  skillAlone: 944, // 31.46s "بس لحاله ما بيوصله لأي خدمة"

  // Scene 5: Plugins
  pluginBundle: 1051, // 35.02s "الحزم الجاهزة"
  pluginTools: 1111, // 37.04s "أدوات الربط"
  pluginSkills: 1135, // 37.84s "والتعليمات"
  pluginCommands: 1160, // 38.68s "والأوامر"

  // Scene 6: Practical Rule
  ruleRow1: 1263, // 42.10s "بدك كلود يوصل لشي؟"
  ruleMcp: 1318, // 43.92s "MCP"
  ruleRow2: 1341, // 44.70s "بدك يشتغل بطريقتك؟"
  ruleSkill: 1393, // 46.44s "Skill"
  ruleRow3: 1407, // 46.90s "بدك تجمع قدرات وتشاركها؟"
  rulePlugin: 1486, // 49.52s "Plugin"

  // Scene 7: Ending & Loop
  saveCta: 1508, // 50.28s "احفظ الفيديو"
  loopMorph: 1585, // 52.82s "وهيك بتفهم ليش…"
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
    "end": 88,
    "text": "ركبت سكيل وانتظرته يقرأ إيميلاتي",
    "accent": "cyan",
    "words": [
      {
        "text": "ركبت",
        "start": 0,
        "end": 18,
        "isLtr": false
      },
      {
        "text": "سكيل",
        "start": 18,
        "end": 28,
        "isLtr": false
      },
      {
        "text": "وانتظرته",
        "start": 28,
        "end": 53,
        "isLtr": false
      },
      {
        "text": "يقرأ",
        "start": 53,
        "end": 61,
        "isLtr": false
      },
      {
        "text": "إيميلاتي",
        "start": 61,
        "end": 88,
        "isLtr": false
      }
    ]
  },
  {
    "start": 88,
    "end": 114,
    "text": "وما صار شي",
    "accent": "orange",
    "words": [
      {
        "text": "وما",
        "start": 88,
        "end": 101,
        "isLtr": false
      },
      {
        "text": "صار",
        "start": 101,
        "end": 107,
        "isLtr": false
      },
      {
        "text": "شي",
        "start": 107,
        "end": 114,
        "isLtr": false
      }
    ]
  },
  {
    "start": 114,
    "end": 154,
    "text": "ليش؟",
    "accent": "cyan",
    "words": [
      {
        "text": "ليش؟",
        "start": 114,
        "end": 154,
        "isLtr": false
      }
    ]
  },
  {
    "start": 154,
    "end": 233,
    "text": "السبب إنك خلطت بين ثلاث أشياء:",
    "accent": "orange",
    "words": [
      {
        "text": "السبب",
        "start": 154,
        "end": 171,
        "isLtr": false
      },
      {
        "text": "إنك",
        "start": 171,
        "end": 182,
        "isLtr": false
      },
      {
        "text": "خلطت",
        "start": 182,
        "end": 194,
        "isLtr": false
      },
      {
        "text": "بين",
        "start": 194,
        "end": 201,
        "isLtr": false
      },
      {
        "text": "ثلاث",
        "start": 201,
        "end": 210,
        "isLtr": false
      },
      {
        "text": "أشياء:",
        "start": 210,
        "end": 233,
        "isLtr": false
      }
    ]
  },
  {
    "start": 243,
    "end": 262,
    "text": "MCP",
    "accent": "cyan",
    "words": [
      {
        "text": "MCP",
        "start": 243,
        "end": 262,
        "isLtr": true
      }
    ]
  },
  {
    "start": 262,
    "end": 285,
    "text": "Skills",
    "accent": "orange",
    "words": [
      {
        "text": "Skills",
        "start": 262,
        "end": 285,
        "isLtr": true
      }
    ]
  },
  {
    "start": 285,
    "end": 316,
    "text": "و Plugins",
    "accent": "cyan",
    "words": [
      {
        "text": "و",
        "start": 285,
        "end": 287,
        "isLtr": false
      },
      {
        "text": "Plugins",
        "start": 287,
        "end": 316,
        "isLtr": true
      }
    ]
  },
  {
    "start": 316,
    "end": 410,
    "text": "خليني أشرحلك إياهم بمثال موظف جديد:",
    "accent": "orange",
    "words": [
      {
        "text": "خليني",
        "start": 316,
        "end": 339,
        "isLtr": false
      },
      {
        "text": "أشرحلك",
        "start": 339,
        "end": 353,
        "isLtr": false
      },
      {
        "text": "إياهم",
        "start": 353,
        "end": 364,
        "isLtr": false
      },
      {
        "text": "بمثال",
        "start": 364,
        "end": 377,
        "isLtr": false
      },
      {
        "text": "موظف",
        "start": 377,
        "end": 389,
        "isLtr": false
      },
      {
        "text": "جديد:",
        "start": 389,
        "end": 410,
        "isLtr": false
      }
    ]
  },
  {
    "start": 422,
    "end": 496,
    "text": "الـ MCP هو الباج اللي بيفتحله الأبواب:",
    "accent": "cyan",
    "words": [
      {
        "text": "الـ",
        "start": 422,
        "end": 424,
        "isLtr": false
      },
      {
        "text": "MCP",
        "start": 424,
        "end": 443,
        "isLtr": true
      },
      {
        "text": "هو",
        "start": 443,
        "end": 449,
        "isLtr": false
      },
      {
        "text": "الباج",
        "start": 449,
        "end": 461,
        "isLtr": false
      },
      {
        "text": "اللي",
        "start": 461,
        "end": 466,
        "isLtr": false
      },
      {
        "text": "بيفتحله",
        "start": 466,
        "end": 480,
        "isLtr": false
      },
      {
        "text": "الأبواب:",
        "start": 480,
        "end": 496,
        "isLtr": false
      }
    ]
  },
  {
    "start": 512,
    "end": 572,
    "text": "الإيميل، الملفات، والتقويم.",
    "accent": "orange",
    "words": [
      {
        "text": "الإيميل،",
        "start": 512,
        "end": 531,
        "isLtr": false
      },
      {
        "text": "الملفات،",
        "start": 531,
        "end": 552,
        "isLtr": false
      },
      {
        "text": "والتقويم.",
        "start": 552,
        "end": 572,
        "isLtr": false
      }
    ]
  },
  {
    "start": 589,
    "end": 640,
    "text": "بدونه، كلود بعرف شو يعمل",
    "accent": "cyan",
    "words": [
      {
        "text": "بدونه،",
        "start": 589,
        "end": 605,
        "isLtr": false
      },
      {
        "text": "كلود",
        "start": 605,
        "end": 612,
        "isLtr": false
      },
      {
        "text": "بعرف",
        "start": 612,
        "end": 622,
        "isLtr": false
      },
      {
        "text": "شو",
        "start": 622,
        "end": 628,
        "isLtr": false
      },
      {
        "text": "يعمل",
        "start": 628,
        "end": 640,
        "isLtr": false
      }
    ]
  },
  {
    "start": 640,
    "end": 691,
    "text": "بس ما عنده وصول للأدوات.",
    "accent": "orange",
    "words": [
      {
        "text": "بس",
        "start": 640,
        "end": 650,
        "isLtr": false
      },
      {
        "text": "ما",
        "start": 650,
        "end": 655,
        "isLtr": false
      },
      {
        "text": "عنده",
        "start": 655,
        "end": 663,
        "isLtr": false
      },
      {
        "text": "وصول",
        "start": 663,
        "end": 672,
        "isLtr": false
      },
      {
        "text": "للأدوات.",
        "start": 672,
        "end": 691,
        "isLtr": false
      }
    ]
  },
  {
    "start": 705,
    "end": 779,
    "text": "والسكيل هو دليل الإجراءات،",
    "accent": "cyan",
    "words": [
      {
        "text": "والسكيل",
        "start": 705,
        "end": 723,
        "isLtr": false
      },
      {
        "text": "هو",
        "start": 723,
        "end": 733,
        "isLtr": false
      },
      {
        "text": "دليل",
        "start": 733,
        "end": 743,
        "isLtr": false
      },
      {
        "text": "الإجراءات،",
        "start": 743,
        "end": 779,
        "isLtr": false
      }
    ]
  },
  {
    "start": 779,
    "end": 849,
    "text": "يعني كيف تكتب تقرير بأسلوب شركتك.",
    "accent": "orange",
    "words": [
      {
        "text": "يعني",
        "start": 779,
        "end": 783,
        "isLtr": false
      },
      {
        "text": "كيف",
        "start": 783,
        "end": 794,
        "isLtr": false
      },
      {
        "text": "تكتب",
        "start": 794,
        "end": 803,
        "isLtr": false
      },
      {
        "text": "تقرير",
        "start": 803,
        "end": 818,
        "isLtr": false
      },
      {
        "text": "بأسلوب",
        "start": 818,
        "end": 829,
        "isLtr": false
      },
      {
        "text": "شركتك.",
        "start": 829,
        "end": 849,
        "isLtr": false
      }
    ]
  },
  {
    "start": 850,
    "end": 911,
    "text": "ملف تعليمات بعلم كلود",
    "accent": "cyan",
    "words": [
      {
        "text": "ملف",
        "start": 850,
        "end": 870,
        "isLtr": false
      },
      {
        "text": "تعليمات",
        "start": 870,
        "end": 891,
        "isLtr": false
      },
      {
        "text": "بعلم",
        "start": 891,
        "end": 903,
        "isLtr": false
      },
      {
        "text": "كلود",
        "start": 903,
        "end": 911,
        "isLtr": false
      }
    ]
  },
  {
    "start": 911,
    "end": 967,
    "text": "الطريقة بس لحاله ما",
    "accent": "orange",
    "words": [
      {
        "text": "الطريقة",
        "start": 911,
        "end": 928,
        "isLtr": false
      },
      {
        "text": "بس",
        "start": 928,
        "end": 944,
        "isLtr": false
      },
      {
        "text": "لحاله",
        "start": 944,
        "end": 960,
        "isLtr": false
      },
      {
        "text": "ما",
        "start": 960,
        "end": 967,
        "isLtr": false
      }
    ]
  },
  {
    "start": 967,
    "end": 1013,
    "text": "بيوصله لأي خدمة.",
    "accent": "cyan",
    "words": [
      {
        "text": "بيوصله",
        "start": 967,
        "end": 983,
        "isLtr": false
      },
      {
        "text": "لأي",
        "start": 983,
        "end": 991,
        "isLtr": false
      },
      {
        "text": "خدمة.",
        "start": 991,
        "end": 1013,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1018,
    "end": 1088,
    "text": "أما الـ Plugin فهو الحزمة الجاهزة.",
    "accent": "orange",
    "words": [
      {
        "text": "أما",
        "start": 1018,
        "end": 1021,
        "isLtr": false
      },
      {
        "text": "الـ",
        "start": 1021,
        "end": 1023,
        "isLtr": false
      },
      {
        "text": "Plugin",
        "start": 1023,
        "end": 1039,
        "isLtr": true
      },
      {
        "text": "فهو",
        "start": 1039,
        "end": 1050,
        "isLtr": false
      },
      {
        "text": "الحزمة",
        "start": 1050,
        "end": 1062,
        "isLtr": false
      },
      {
        "text": "الجاهزة.",
        "start": 1062,
        "end": 1088,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1093,
    "end": 1135,
    "text": "ممكن تجمع أدوات الربط",
    "accent": "cyan",
    "words": [
      {
        "text": "ممكن",
        "start": 1093,
        "end": 1098,
        "isLtr": false
      },
      {
        "text": "تجمع",
        "start": 1098,
        "end": 1110,
        "isLtr": false
      },
      {
        "text": "أدوات",
        "start": 1110,
        "end": 1122,
        "isLtr": false
      },
      {
        "text": "الربط",
        "start": 1122,
        "end": 1135,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1135,
    "end": 1210,
    "text": "والتعليمات والأوامر بمكان واحد.",
    "accent": "orange",
    "words": [
      {
        "text": "والتعليمات",
        "start": 1135,
        "end": 1160,
        "isLtr": false
      },
      {
        "text": "والأوامر",
        "start": 1160,
        "end": 1182,
        "isLtr": false
      },
      {
        "text": "بمكان",
        "start": 1182,
        "end": 1196,
        "isLtr": false
      },
      {
        "text": "واحد.",
        "start": 1196,
        "end": 1210,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1221,
    "end": 1262,
    "text": "فالقاعدة بسيطة:",
    "accent": "cyan",
    "words": [
      {
        "text": "فالقاعدة",
        "start": 1221,
        "end": 1238,
        "isLtr": false
      },
      {
        "text": "بسيطة:",
        "start": 1238,
        "end": 1262,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1269,
    "end": 1316,
    "text": "بدك كلود يوصل لشي؟",
    "accent": "orange",
    "words": [
      {
        "text": "بدك",
        "start": 1269,
        "end": 1272,
        "isLtr": false
      },
      {
        "text": "كلود",
        "start": 1272,
        "end": 1282,
        "isLtr": false
      },
      {
        "text": "يوصل",
        "start": 1282,
        "end": 1292,
        "isLtr": false
      },
      {
        "text": "لشي؟",
        "start": 1292,
        "end": 1316,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1316,
    "end": 1338,
    "text": "MCP.",
    "accent": "cyan",
    "words": [
      {
        "text": "MCP.",
        "start": 1316,
        "end": 1338,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1348,
    "end": 1393,
    "text": "بدك يشتغل بطريقتك؟",
    "accent": "orange",
    "words": [
      {
        "text": "بدك",
        "start": 1348,
        "end": 1354,
        "isLtr": false
      },
      {
        "text": "يشتغل",
        "start": 1354,
        "end": 1365,
        "isLtr": false
      },
      {
        "text": "بطريقتك؟",
        "start": 1365,
        "end": 1393,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1393,
    "end": 1406,
    "text": "Skill.",
    "accent": "cyan",
    "words": [
      {
        "text": "Skill.",
        "start": 1393,
        "end": 1406,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1424,
    "end": 1485,
    "text": "بدك تجمع قدرات وتشاركها؟",
    "accent": "orange",
    "words": [
      {
        "text": "بدك",
        "start": 1424,
        "end": 1429,
        "isLtr": false
      },
      {
        "text": "تجمع",
        "start": 1429,
        "end": 1440,
        "isLtr": false
      },
      {
        "text": "قدرات",
        "start": 1440,
        "end": 1454,
        "isLtr": false
      },
      {
        "text": "وتشاركها؟",
        "start": 1454,
        "end": 1485,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1485,
    "end": 1500,
    "text": "Plugin.",
    "accent": "cyan",
    "words": [
      {
        "text": "Plugin.",
        "start": 1485,
        "end": 1500,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1514,
    "end": 1587,
    "text": "احفظ الفيديو، المرة الجاية بترجعله،",
    "accent": "orange",
    "words": [
      {
        "text": "احفظ",
        "start": 1514,
        "end": 1520,
        "isLtr": false
      },
      {
        "text": "الفيديو،",
        "start": 1520,
        "end": 1542,
        "isLtr": false
      },
      {
        "text": "المرة",
        "start": 1542,
        "end": 1548,
        "isLtr": false
      },
      {
        "text": "الجاية",
        "start": 1548,
        "end": 1559,
        "isLtr": false
      },
      {
        "text": "بترجعله،",
        "start": 1559,
        "end": 1587,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1587,
    "end": 1628,
    "text": "وهيك بتفهم ليش…",
    "accent": "cyan",
    "words": [
      {
        "text": "وهيك",
        "start": 1587,
        "end": 1597,
        "isLtr": false
      },
      {
        "text": "بتفهم",
        "start": 1597,
        "end": 1609,
        "isLtr": false
      },
      {
        "text": "ليش…",
        "start": 1609,
        "end": 1628,
        "isLtr": false
      }
    ]
  }
];
