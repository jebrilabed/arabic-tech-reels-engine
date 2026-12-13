export const R41_FPS = 30;
export const R41_WIDTH = 1080;
export const R41_HEIGHT = 1920;
export const R41_DURATION_FRAMES = 2303; // 76.767s @ 30fps matching 76.747750s voiceover

export const SCENES = {
  hook: { start: 0, end: 286, duration: 286 },
  textGrain: { start: 286, end: 598, duration: 312 },
  synthId: { start: 598, end: 954, duration: 356 },
  rollout: { start: 954, end: 1354, duration: 400 },
  limits: { start: 1354, end: 1644, duration: 290 },
  detectors: { start: 1644, end: 2046, duration: 402 },
  closing: { start: 2046, end: 2303, duration: 257 },
} as const;

export const CUES = {
  // Scene 1: Hook
  hookChatGpt: 8,
  hookRumor: 99,
  hookSplit: 218,
  hookTrue: 236,
  hookFalse: 270,

  // Scene 2: textGrain & hidden characters
  scanHiddenChars: 305,
  openAiTextGrain: 364,
  noHiddenChars: 425,
  noInvisibleSpaces: 472,
  unconfirmedReason: 533,

  // Scene 3: Anthropic & SynthID Text (illustrative)
  anthropicStart: 604,
  claudeModels: 656,
  statPattern: 722,
  synthIdText: 784,
  noHiddenSymbols: 859,

  // Scene 4: Dec 2, 2026 EU & Cloud Rollout
  dec2Date: 959,
  euChatGptCodex: 1047,
  euMark: 1118,
  cloudOptIn: 1192,
  azureBedrockVertex: 1205,

  // Scene 5: Limits & 400-token eval decay
  limitsWarn: 1360,
  noAuthorId: 1426,
  absenceNotHuman: 1474,
  editingWeakens: 1567,

  // Scene 6: AI Detectors vs Watermark Check
  aiDetectorVs: 1647,
  watermarkCheck: 1719,
  openAiGate: 1784,
  anthropicGate: 1924,

  // Scene 7: Closing & CTA
  stepVoice: 2053,
  stepReview: 2112,
  stepPolicy: 2154,
  shareCta: 2228,
} as const;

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
    "end": 83,
    "text": "هل ChatGPT بحط علامة مائية بنصك؟",
    "accent": "cyan",
    "words": [
      {
        "text": "هل",
        "start": 0,
        "end": 8,
        "isLtr": false
      },
      {
        "text": "ChatGPT",
        "start": 8,
        "end": 34,
        "isLtr": true
      },
      {
        "text": "بحط",
        "start": 34,
        "end": 43,
        "isLtr": false
      },
      {
        "text": "علامة",
        "start": 43,
        "end": 57,
        "isLtr": false
      },
      {
        "text": "مائية",
        "start": 57,
        "end": 66,
        "isLtr": false
      },
      {
        "text": "بنصك؟",
        "start": 66,
        "end": 83,
        "isLtr": false
      }
    ]
  },
  {
    "start": 99,
    "end": 149,
    "text": "سمعتوا إنه ChatGPT بحط",
    "accent": "orange",
    "words": [
      {
        "text": "سمعتوا",
        "start": 99,
        "end": 110,
        "isLtr": false
      },
      {
        "text": "إنه",
        "start": 110,
        "end": 118,
        "isLtr": false
      },
      {
        "text": "ChatGPT",
        "start": 118,
        "end": 140,
        "isLtr": true
      },
      {
        "text": "بحط",
        "start": 140,
        "end": 149,
        "isLtr": false
      }
    ]
  },
  {
    "start": 149,
    "end": 218,
    "text": "علامة مائية خفية بنصك؟",
    "accent": "cyan",
    "words": [
      {
        "text": "علامة",
        "start": 149,
        "end": 161,
        "isLtr": false
      },
      {
        "text": "مائية",
        "start": 161,
        "end": 174,
        "isLtr": false
      },
      {
        "text": "خفية",
        "start": 174,
        "end": 187,
        "isLtr": false
      },
      {
        "text": "بنصك؟",
        "start": 187,
        "end": 218,
        "isLtr": false
      }
    ]
  },
  {
    "start": 218,
    "end": 281,
    "text": "نص الحكي صح ونصه لأ.",
    "accent": "orange",
    "words": [
      {
        "text": "نص",
        "start": 218,
        "end": 224,
        "isLtr": false
      },
      {
        "text": "الحكي",
        "start": 224,
        "end": 236,
        "isLtr": false
      },
      {
        "text": "صح",
        "start": 236,
        "end": 247,
        "isLtr": false
      },
      {
        "text": "ونصه",
        "start": 247,
        "end": 270,
        "isLtr": false
      },
      {
        "text": "لأ.",
        "start": 270,
        "end": 281,
        "isLtr": false
      }
    ]
  },
  {
    "start": 292,
    "end": 364,
    "text": "إذا ظهرت محارف خفية بعد النسخ،",
    "accent": "cyan",
    "words": [
      {
        "text": "إذا",
        "start": 292,
        "end": 295,
        "isLtr": false
      },
      {
        "text": "ظهرت",
        "start": 295,
        "end": 305,
        "isLtr": false
      },
      {
        "text": "محارف",
        "start": 305,
        "end": 317,
        "isLtr": false
      },
      {
        "text": "خفية",
        "start": 317,
        "end": 329,
        "isLtr": false
      },
      {
        "text": "بعد",
        "start": 329,
        "end": 337,
        "isLtr": false
      },
      {
        "text": "النسخ،",
        "start": 337,
        "end": 364,
        "isLtr": false
      }
    ]
  },
  {
    "start": 364,
    "end": 425,
    "text": "OpenAI بتقول إنه textGrain",
    "accent": "orange",
    "words": [
      {
        "text": "OpenAI",
        "start": 364,
        "end": 379,
        "isLtr": true
      },
      {
        "text": "بتقول",
        "start": 379,
        "end": 394,
        "isLtr": false
      },
      {
        "text": "إنه",
        "start": 394,
        "end": 406,
        "isLtr": false
      },
      {
        "text": "textGrain",
        "start": 406,
        "end": 425,
        "isLtr": true
      }
    ]
  },
  {
    "start": 425,
    "end": 472,
    "text": "ما بيضيف محارف خفية",
    "accent": "cyan",
    "words": [
      {
        "text": "ما",
        "start": 425,
        "end": 435,
        "isLtr": false
      },
      {
        "text": "بيضيف",
        "start": 435,
        "end": 445,
        "isLtr": false
      },
      {
        "text": "محارف",
        "start": 445,
        "end": 457,
        "isLtr": false
      },
      {
        "text": "خفية",
        "start": 457,
        "end": 472,
        "isLtr": false
      }
    ]
  },
  {
    "start": 472,
    "end": 533,
    "text": "ولا مسافات غير مرئية،",
    "accent": "orange",
    "words": [
      {
        "text": "ولا",
        "start": 472,
        "end": 484,
        "isLtr": false
      },
      {
        "text": "مسافات",
        "start": 484,
        "end": 499,
        "isLtr": false
      },
      {
        "text": "غير",
        "start": 499,
        "end": 506,
        "isLtr": false
      },
      {
        "text": "مرئية،",
        "start": 506,
        "end": 533,
        "isLtr": false
      }
    ]
  },
  {
    "start": 533,
    "end": 590,
    "text": "وسبب ظهور غيرها مش مؤكد.",
    "accent": "cyan",
    "words": [
      {
        "text": "وسبب",
        "start": 533,
        "end": 542,
        "isLtr": false
      },
      {
        "text": "ظهور",
        "start": 542,
        "end": 552,
        "isLtr": false
      },
      {
        "text": "غيرها",
        "start": 552,
        "end": 567,
        "isLtr": false
      },
      {
        "text": "مش",
        "start": 567,
        "end": 574,
        "isLtr": false
      },
      {
        "text": "مؤكد.",
        "start": 574,
        "end": 590,
        "isLtr": false
      }
    ]
  },
  {
    "start": 604,
    "end": 656,
    "text": "أما Anthropic فبتقول إنه",
    "accent": "orange",
    "words": [
      {
        "text": "أما",
        "start": 604,
        "end": 607,
        "isLtr": false
      },
      {
        "text": "Anthropic",
        "start": 607,
        "end": 625,
        "isLtr": true
      },
      {
        "text": "فبتقول",
        "start": 625,
        "end": 646,
        "isLtr": false
      },
      {
        "text": "إنه",
        "start": 646,
        "end": 656,
        "isLtr": false
      }
    ]
  },
  {
    "start": 656,
    "end": 722,
    "text": "نماذج Claude المدعومة بتستخدم",
    "accent": "cyan",
    "words": [
      {
        "text": "نماذج",
        "start": 656,
        "end": 668,
        "isLtr": false
      },
      {
        "text": "Claude",
        "start": 668,
        "end": 677,
        "isLtr": true
      },
      {
        "text": "المدعومة",
        "start": 677,
        "end": 705,
        "isLtr": false
      },
      {
        "text": "بتستخدم",
        "start": 705,
        "end": 722,
        "isLtr": false
      }
    ]
  },
  {
    "start": 722,
    "end": 779,
    "text": "نمط إحصائي باختيار الكلمات،",
    "accent": "orange",
    "words": [
      {
        "text": "نمط",
        "start": 722,
        "end": 732,
        "isLtr": false
      },
      {
        "text": "إحصائي",
        "start": 732,
        "end": 747,
        "isLtr": false
      },
      {
        "text": "باختيار",
        "start": 747,
        "end": 761,
        "isLtr": false
      },
      {
        "text": "الكلمات،",
        "start": 761,
        "end": 779,
        "isLtr": false
      }
    ]
  },
  {
    "start": 784,
    "end": 859,
    "text": "مبني على نهج SynthID Text،",
    "accent": "cyan",
    "words": [
      {
        "text": "مبني",
        "start": 784,
        "end": 800,
        "isLtr": false
      },
      {
        "text": "على",
        "start": 800,
        "end": 806,
        "isLtr": false
      },
      {
        "text": "نهج",
        "start": 806,
        "end": 818,
        "isLtr": false
      },
      {
        "text": "SynthID",
        "start": 818,
        "end": 843,
        "isLtr": true
      },
      {
        "text": "Text،",
        "start": 843,
        "end": 859,
        "isLtr": true
      }
    ]
  },
  {
    "start": 859,
    "end": 917,
    "text": "يعني العلامة مش رموز",
    "accent": "orange",
    "words": [
      {
        "text": "يعني",
        "start": 859,
        "end": 877,
        "isLtr": false
      },
      {
        "text": "العلامة",
        "start": 877,
        "end": 896,
        "isLtr": false
      },
      {
        "text": "مش",
        "start": 896,
        "end": 904,
        "isLtr": false
      },
      {
        "text": "رموز",
        "start": 904,
        "end": 917,
        "isLtr": false
      }
    ]
  },
  {
    "start": 917,
    "end": 950,
    "text": "أو حروف مخفية.",
    "accent": "cyan",
    "words": [
      {
        "text": "أو",
        "start": 917,
        "end": 925,
        "isLtr": false
      },
      {
        "text": "حروف",
        "start": 925,
        "end": 932,
        "isLtr": false
      },
      {
        "text": "مخفية.",
        "start": 932,
        "end": 950,
        "isLtr": false
      }
    ]
  },
  {
    "start": 959,
    "end": 1047,
    "text": "وبتحديث الثاني من ديسمبر 2026،",
    "accent": "orange",
    "words": [
      {
        "text": "وبتحديث",
        "start": 959,
        "end": 973,
        "isLtr": false
      },
      {
        "text": "الثاني",
        "start": 973,
        "end": 985,
        "isLtr": false
      },
      {
        "text": "من",
        "start": 985,
        "end": 990,
        "isLtr": false
      },
      {
        "text": "ديسمبر",
        "start": 990,
        "end": 1002,
        "isLtr": false
      },
      {
        "text": "2026،",
        "start": 1002,
        "end": 1047,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1047,
    "end": 1118,
    "text": "مخرجات ChatGPT و Codex المؤهلة",
    "accent": "cyan",
    "words": [
      {
        "text": "مخرجات",
        "start": 1047,
        "end": 1061,
        "isLtr": false
      },
      {
        "text": "ChatGPT",
        "start": 1061,
        "end": 1084,
        "isLtr": true
      },
      {
        "text": "و",
        "start": 1084,
        "end": 1091,
        "isLtr": false
      },
      {
        "text": "Codex",
        "start": 1091,
        "end": 1102,
        "isLtr": true
      },
      {
        "text": "المؤهلة",
        "start": 1102,
        "end": 1118,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1118,
    "end": 1192,
    "text": "بالاتحاد الأوروبي عليها علامة،",
    "accent": "orange",
    "words": [
      {
        "text": "بالاتحاد",
        "start": 1118,
        "end": 1134,
        "isLtr": false
      },
      {
        "text": "الأوروبي",
        "start": 1134,
        "end": 1150,
        "isLtr": false
      },
      {
        "text": "عليها",
        "start": 1150,
        "end": 1171,
        "isLtr": false
      },
      {
        "text": "علامة،",
        "start": 1171,
        "end": 1192,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1192,
    "end": 1245,
    "text": "وعملاء Azure و Bedrock",
    "accent": "cyan",
    "words": [
      {
        "text": "وعملاء",
        "start": 1192,
        "end": 1212,
        "isLtr": false
      },
      {
        "text": "Azure",
        "start": 1212,
        "end": 1225,
        "isLtr": true
      },
      {
        "text": "و",
        "start": 1225,
        "end": 1234,
        "isLtr": false
      },
      {
        "text": "Bedrock",
        "start": 1234,
        "end": 1245,
        "isLtr": true
      }
    ]
  },
  {
    "start": 1245,
    "end": 1298,
    "text": "و Vertex AI بيقدروا",
    "accent": "orange",
    "words": [
      {
        "text": "و",
        "start": 1245,
        "end": 1252,
        "isLtr": false
      },
      {
        "text": "Vertex",
        "start": 1252,
        "end": 1262,
        "isLtr": true
      },
      {
        "text": "AI",
        "start": 1262,
        "end": 1276,
        "isLtr": true
      },
      {
        "text": "بيقدروا",
        "start": 1276,
        "end": 1298,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1298,
    "end": 1348,
    "text": "يفعلوها للنماذج المؤهلة.",
    "accent": "cyan",
    "words": [
      {
        "text": "يفعلوها",
        "start": 1298,
        "end": 1314,
        "isLtr": false
      },
      {
        "text": "للنماذج",
        "start": 1314,
        "end": 1331,
        "isLtr": false
      },
      {
        "text": "المؤهلة.",
        "start": 1331,
        "end": 1348,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1360,
    "end": 1426,
    "text": "بس انتبه، وجود العلامة ما",
    "accent": "orange",
    "words": [
      {
        "text": "بس",
        "start": 1360,
        "end": 1364,
        "isLtr": false
      },
      {
        "text": "انتبه،",
        "start": 1364,
        "end": 1390,
        "isLtr": false
      },
      {
        "text": "وجود",
        "start": 1390,
        "end": 1396,
        "isLtr": false
      },
      {
        "text": "العلامة",
        "start": 1396,
        "end": 1418,
        "isLtr": false
      },
      {
        "text": "ما",
        "start": 1418,
        "end": 1426,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1426,
    "end": 1474,
    "text": "بيحدد مين كتب النص،",
    "accent": "cyan",
    "words": [
      {
        "text": "بيحدد",
        "start": 1426,
        "end": 1438,
        "isLtr": false
      },
      {
        "text": "مين",
        "start": 1438,
        "end": 1444,
        "isLtr": false
      },
      {
        "text": "كتب",
        "start": 1444,
        "end": 1452,
        "isLtr": false
      },
      {
        "text": "النص،",
        "start": 1452,
        "end": 1474,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1474,
    "end": 1550,
    "text": "وغيابها ما بيثبت إنه مكتوب بشريًا،",
    "accent": "orange",
    "words": [
      {
        "text": "وغيابها",
        "start": 1474,
        "end": 1495,
        "isLtr": false
      },
      {
        "text": "ما",
        "start": 1495,
        "end": 1507,
        "isLtr": false
      },
      {
        "text": "بيثبت",
        "start": 1507,
        "end": 1518,
        "isLtr": false
      },
      {
        "text": "إنه",
        "start": 1518,
        "end": 1528,
        "isLtr": false
      },
      {
        "text": "مكتوب",
        "start": 1528,
        "end": 1534,
        "isLtr": false
      },
      {
        "text": "بشريًا،",
        "start": 1534,
        "end": 1550,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1567,
    "end": 1639,
    "text": "وحتى تعديل النص ممكن يصعّب كشفها.",
    "accent": "cyan",
    "words": [
      {
        "text": "وحتى",
        "start": 1567,
        "end": 1577,
        "isLtr": false
      },
      {
        "text": "تعديل",
        "start": 1577,
        "end": 1589,
        "isLtr": false
      },
      {
        "text": "النص",
        "start": 1589,
        "end": 1602,
        "isLtr": false
      },
      {
        "text": "ممكن",
        "start": 1602,
        "end": 1613,
        "isLtr": false
      },
      {
        "text": "يصعّب",
        "start": 1613,
        "end": 1625,
        "isLtr": false
      },
      {
        "text": "كشفها.",
        "start": 1625,
        "end": 1639,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1647,
    "end": 1719,
    "text": "وكمان كاشف نسبة AI مش",
    "accent": "orange",
    "words": [
      {
        "text": "وكمان",
        "start": 1647,
        "end": 1671,
        "isLtr": false
      },
      {
        "text": "كاشف",
        "start": 1671,
        "end": 1684,
        "isLtr": false
      },
      {
        "text": "نسبة",
        "start": 1684,
        "end": 1695,
        "isLtr": false
      },
      {
        "text": "AI",
        "start": 1695,
        "end": 1707,
        "isLtr": true
      },
      {
        "text": "مش",
        "start": 1707,
        "end": 1719,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1719,
    "end": 1775,
    "text": "هو نفسه فحص العلامة المائية:",
    "accent": "cyan",
    "words": [
      {
        "text": "هو",
        "start": 1719,
        "end": 1725,
        "isLtr": false
      },
      {
        "text": "نفسه",
        "start": 1725,
        "end": 1736,
        "isLtr": false
      },
      {
        "text": "فحص",
        "start": 1736,
        "end": 1743,
        "isLtr": false
      },
      {
        "text": "العلامة",
        "start": 1743,
        "end": 1755,
        "isLtr": false
      },
      {
        "text": "المائية:",
        "start": 1755,
        "end": 1775,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1784,
    "end": 1859,
    "text": "كاشف OpenAI للنص متاح لمؤسسات",
    "accent": "orange",
    "words": [
      {
        "text": "كاشف",
        "start": 1784,
        "end": 1793,
        "isLtr": false
      },
      {
        "text": "OpenAI",
        "start": 1793,
        "end": 1809,
        "isLtr": true
      },
      {
        "text": "للنص",
        "start": 1809,
        "end": 1826,
        "isLtr": false
      },
      {
        "text": "متاح",
        "start": 1826,
        "end": 1840,
        "isLtr": false
      },
      {
        "text": "لمؤسسات",
        "start": 1840,
        "end": 1859,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1859,
    "end": 1924,
    "text": "معتمدة بعد مراجعة الطلب،",
    "accent": "cyan",
    "words": [
      {
        "text": "معتمدة",
        "start": 1859,
        "end": 1875,
        "isLtr": false
      },
      {
        "text": "بعد",
        "start": 1875,
        "end": 1882,
        "isLtr": false
      },
      {
        "text": "مراجعة",
        "start": 1882,
        "end": 1896,
        "isLtr": false
      },
      {
        "text": "الطلب،",
        "start": 1896,
        "end": 1924,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1924,
    "end": 1991,
    "text": "وكاشف Anthropic متاح بمعاينة",
    "accent": "orange",
    "words": [
      {
        "text": "وكاشف",
        "start": 1924,
        "end": 1934,
        "isLtr": false
      },
      {
        "text": "Anthropic",
        "start": 1934,
        "end": 1951,
        "isLtr": true
      },
      {
        "text": "متاح",
        "start": 1951,
        "end": 1971,
        "isLtr": false
      },
      {
        "text": "بمعاينة",
        "start": 1971,
        "end": 1991,
        "isLtr": false
      }
    ]
  },
  {
    "start": 1991,
    "end": 2035,
    "text": "خاصة لمؤسسات مؤهلة.",
    "accent": "cyan",
    "words": [
      {
        "text": "خاصة",
        "start": 1991,
        "end": 2003,
        "isLtr": false
      },
      {
        "text": "لمؤسسات",
        "start": 2003,
        "end": 2021,
        "isLtr": false
      },
      {
        "text": "مؤهلة.",
        "start": 2021,
        "end": 2035,
        "isLtr": false
      }
    ]
  },
  {
    "start": 2053,
    "end": 2154,
    "text": "بالنهاية، اكتب بصوتك، راجع كل جملة،",
    "accent": "orange",
    "words": [
      {
        "text": "بالنهاية،",
        "start": 2053,
        "end": 2077,
        "isLtr": false
      },
      {
        "text": "اكتب",
        "start": 2077,
        "end": 2084,
        "isLtr": false
      },
      {
        "text": "بصوتك،",
        "start": 2084,
        "end": 2112,
        "isLtr": false
      },
      {
        "text": "راجع",
        "start": 2112,
        "end": 2123,
        "isLtr": false
      },
      {
        "text": "كل",
        "start": 2123,
        "end": 2130,
        "isLtr": false
      },
      {
        "text": "جملة،",
        "start": 2130,
        "end": 2154,
        "isLtr": false
      }
    ]
  },
  {
    "start": 2154,
    "end": 2228,
    "text": "والتزم بسياسة جامعتك أو شغلك،",
    "accent": "cyan",
    "words": [
      {
        "text": "والتزم",
        "start": 2154,
        "end": 2165,
        "isLtr": false
      },
      {
        "text": "بسياسة",
        "start": 2165,
        "end": 2181,
        "isLtr": false
      },
      {
        "text": "جامعتك",
        "start": 2181,
        "end": 2198,
        "isLtr": false
      },
      {
        "text": "أو",
        "start": 2198,
        "end": 2201,
        "isLtr": false
      },
      {
        "text": "شغلك،",
        "start": 2201,
        "end": 2228,
        "isLtr": false
      }
    ]
  },
  {
    "start": 2228,
    "end": 2295,
    "text": "وابعتها لحدا بخاف من كواشف AI.",
    "accent": "orange",
    "words": [
      {
        "text": "وابعتها",
        "start": 2228,
        "end": 2240,
        "isLtr": false
      },
      {
        "text": "لحدا",
        "start": 2240,
        "end": 2255,
        "isLtr": false
      },
      {
        "text": "بخاف",
        "start": 2255,
        "end": 2266,
        "isLtr": false
      },
      {
        "text": "من",
        "start": 2266,
        "end": 2271,
        "isLtr": false
      },
      {
        "text": "كواشف",
        "start": 2271,
        "end": 2283,
        "isLtr": false
      },
      {
        "text": "AI.",
        "start": 2283,
        "end": 2295,
        "isLtr": true
      }
    ]
  }
];
