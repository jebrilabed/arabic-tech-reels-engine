/**
 * Milestone 8 Quality Test Reel
 * 
 * Demonstrates all Milestone 8 improvements in a 15-second composition:
 * 1. HookScene — spring badge + character entrance, floating background
 * 2. KineticTitle with mixed Arabic/English terms
 * 3. TerminalWindow — spring entrance, left-border output styling
 * 4. ComparisonSplit — spring card entrances, staggered items
 * 5. StatCounterCard — spring count-up with glow completion pulse
 * 6. OutroCtaScene — badge pop + pulsing CTA handle
 * 7. ReelSubtitles — slide-up segments, bottom safely within safe zone
 */

import React from "react";
import { AbsoluteFill, Sequence } from "remotion";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../config/brand";
import { BRAND_FONTS } from "../config/fonts";
import { ReelBackground } from "../components/branding/ReelBackground";
import { HookScene } from "../components/scenes/HookScene";
import { OutroCtaScene } from "../components/scenes/OutroCtaScene";
import { ComparisonSplit } from "../components/scenes/ComparisonSplit";
import { StatCounterCard } from "../components/scenes/StatCounterCard";
import { TerminalWindow } from "../components/scenes/TerminalWindow";
import { KineticTitle } from "../components/typography/KineticTitle";
import { ReelSubtitles } from "../components/typography/ReelSubtitles";
import { AudioLayer } from "../components/audio/AudioLayer";

// ─── Timing constants (frames at 30fps) ──────────────────────────────────────

const FPS = 30;

// Scene durations
const HOOK_DURATION = 3 * FPS;           // 0–90   | 3s  HookScene
const TITLE_DURATION = 2.5 * FPS;        // 90–165 | 2.5s KineticTitle demo
const TERMINAL_DURATION = 3 * FPS;       // 165–255| 3s  TerminalWindow
const COMPARISON_DURATION = 2.5 * FPS;   // 255–330| 2.5s ComparisonSplit
const STATS_DURATION = 2.5 * FPS;        // 330–405| 2.5s StatCounterCard
const OUTRO_DURATION = 3 * FPS;          // 405–495| 3s  OutroCtaScene

const HOOK_START = 0;
const TITLE_START = HOOK_START + HOOK_DURATION;
const TERMINAL_START = TITLE_START + TITLE_DURATION;
const COMPARISON_START = TERMINAL_START + TERMINAL_DURATION;
const STATS_START = COMPARISON_START + COMPARISON_DURATION;
const OUTRO_START = STATS_START + STATS_DURATION;

export const QUALITY_TEST_DURATION =
  HOOK_DURATION + TITLE_DURATION + TERMINAL_DURATION +
  COMPARISON_DURATION + STATS_DURATION + OUTRO_DURATION;

// ─── Subtitle segments ─────────────────────────────────────────────────────

const SUBTITLE_SEGMENTS = [
  {
    text: "مرحبًا! هذا اختبار جودة الإنتاج",
    startFrame: HOOK_START + 15,
    endFrame: HOOK_START + HOOK_DURATION - 5,
  },
  {
    text: "React و TypeScript و Next.js",
    startFrame: TITLE_START + 10,
    endFrame: TITLE_START + TITLE_DURATION - 5,
  },
  {
    text: "نثبّت التبعيات ونبدأ المشروع",
    startFrame: TERMINAL_START + 10,
    endFrame: TERMINAL_START + TERMINAL_DURATION - 5,
  },
  {
    text: "مقارنة بين المكتبات والأدوات",
    startFrame: COMPARISON_START + 8,
    endFrame: COMPARISON_START + COMPARISON_DURATION - 5,
  },
  {
    text: "أرقام تحكي نجاح المنتج",
    startFrame: STATS_START + 8,
    endFrame: STATS_START + STATS_DURATION - 5,
  },
  {
    text: "تابعونا للمزيد من المحتوى التقني",
    startFrame: OUTRO_START + 12,
    endFrame: OUTRO_START + OUTRO_DURATION - 5,
  },
];

// ─── Shared content scene wrapper ─────────────────────────────────────────────

const ContentScene: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <AbsoluteFill>
    <ReelBackground showGrid accentGlow="center" subtleZoom floatingGlow />
    <div
      style={{
        position: "absolute",
        top: REEL_SAFE_ZONE.top,
        bottom: REEL_SAFE_ZONE.bottom,
        left: REEL_SAFE_ZONE.horizontal,
        right: REEL_SAFE_ZONE.horizontal,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 32,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

// ─── Title Demo Scene ─────────────────────────────────────────────────────────

const TitleDemoScene: React.FC = () => (
  <ContentScene>
    <div
      dir="rtl"
      lang="ar"
      style={{
        fontFamily: BRAND_FONTS.arabic,
        fontSize: 32,
        color: BRAND_COLORS.mutedGray,
        fontWeight: 400,
      }}
    >
      الأدوات الحديثة لمطور الواجهات
    </div>
    <KineticTitle
      text="React · TypeScript · Next.js"
      highlightTerms={["React", "TypeScript", "Next.js"]}
      highlightColor="cyan"
      size={72}
      delayFrames={8}
      staggerFrames={5}
      align="center"
    />
    <div
      dir="rtl"
      lang="ar"
      style={{
        fontFamily: BRAND_FONTS.arabic,
        fontSize: 30,
        color: BRAND_COLORS.mutedGray,
        fontWeight: 400,
        textAlign: "center",
        maxWidth: 820,
      }}
    >
      مكتبات موثوقة يستخدمها ملايين المطورين حول العالم
    </div>
  </ContentScene>
);

// ─── Terminal Demo Scene ──────────────────────────────────────────────────────

const TerminalDemoScene: React.FC = () => (
  <ContentScene>
    <TerminalWindow
      title="project-setup.sh"
      prompt="~/dev $"
      fontSize={26}
      width={900}
      commands={[
        {
          command: "npx create-next-app@latest my-app --typescript",
          startFrame: 5,
          typingDurationFrames: 40,
          outputDelayFrames: 8,
          output: [
            { text: "Creating a new Next.js app in ~/dev/my-app...", style: "info" },
            { text: "Installing dependencies...", style: "plain" },
            { text: "✓ Dependencies installed successfully!", style: "success" },
          ],
          outputStaggerFrames: 7,
        },
        {
          command: "npm run dev",
          startFrame: 55,
          typingDurationFrames: 20,
          outputDelayFrames: 8,
          output: [
            { text: "ready - started server on 0.0.0.0:3000", style: "success" },
            { text: "event - compiled client and server successfully", style: "info" },
          ],
          outputStaggerFrames: 8,
        },
      ]}
    />
  </ContentScene>
);

// ─── Comparison Demo Scene ────────────────────────────────────────────────────

const ComparisonDemoScene: React.FC = () => (
  <ContentScene>
    <ComparisonSplit
      title="مقارنة: REST مقابل GraphQL"
      leftSide={{
        label: "REST API",
        accent: "orange",
        items: [
          "نقاط نهاية متعددة",
          "بيانات زائدة أحيانًا",
          "أسهل في البداية",
        ],
      }}
      rightSide={{
        label: "GraphQL",
        accent: "cyan",
        items: [
          "استعلام واحد مرن",
          "بيانات دقيقة فقط",
          "schema قوي ومرن",
        ],
      }}
      layout="side-by-side"
      width={900}
      height={560}
    />
  </ContentScene>
);

// ─── Stats Demo Scene ─────────────────────────────────────────────────────────

const StatsDemoScene: React.FC = () => (
  <ContentScene>
    <StatCounterCard
      heading="أرقام النمو 2024"
      width={900}
      stats={[
        { value: 98, unit: "%", label: "رضا المستخدمين", accentColor: "cyan" },
        { value: 2, unit: "M+", label: "مستخدم نشط", accentColor: "orange" },
        { value: 45, unit: "k", label: "مشروع منشور", accentColor: "cyan" },
      ]}
    />
  </ContentScene>
);

// ─── Main Composition ─────────────────────────────────────────────────────────

export const QualityTestReel: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* ── Scene 1: Hook ── */}
      <Sequence from={HOOK_START} durationInFrames={HOOK_DURATION}>
        <HookScene
          badgeText="اختبار الجودة M8"
          titleText="إنتاج احترافي بالعربي"
          highlightTerms={["احترافي"]}
          subtitleText="مشاهد متحركة، أصوات حقيقية، تصميم عصري"
          characterHeight={760}
        />
      </Sequence>

      {/* ── Scene 2: KineticTitle mixed Arabic/English ── */}
      <Sequence from={TITLE_START} durationInFrames={TITLE_DURATION}>
        <TitleDemoScene />
      </Sequence>

      {/* ── Scene 3: Terminal window ── */}
      <Sequence from={TERMINAL_START} durationInFrames={TERMINAL_DURATION}>
        <TerminalDemoScene />
      </Sequence>

      {/* ── Scene 4: Comparison split ── */}
      <Sequence from={COMPARISON_START} durationInFrames={COMPARISON_DURATION}>
        <ComparisonDemoScene />
      </Sequence>

      {/* ── Scene 5: Stat counters ── */}
      <Sequence from={STATS_START} durationInFrames={STATS_DURATION}>
        <StatsDemoScene />
      </Sequence>

      {/* ── Scene 6: Outro CTA ── */}
      <Sequence from={OUTRO_START} durationInFrames={OUTRO_DURATION}>
        <OutroCtaScene
          titleText="تابعونا على المنصات"
          highlightTerms={["المنصات"]}
          subtitleText="محتوى تقني عربي أسبوعيًا"
          ctaHandle="@ArabicTechReels"
        />
      </Sequence>

      {/* ── Subtitles overlay (all scenes) ── */}
      <ReelSubtitles segments={SUBTITLE_SEGMENTS} accentColor="cyan" />

      {/* ── Audio Layer ── */}
      <AudioLayer
        musicSrc="audio/music-ambient.mp3"
        musicVolume={0.25}
        duckVolume={0.06}
        duckFadeFrames={8}
        voiceoverVolume={1.0}
        voiceoverSegments={[
          // m8-vo-1 — Arabic only: "أهلاً بكم في اختبار الجودة الاحترافي"
          { src: "audio/m8-vo-1.mp3", startFrame: HOOK_START + 15, durationInFrames: 98 },
          // m8-vo-2 — Mixed: "نجمع بين React و Next.js و TypeScript"
          { src: "audio/m8-vo-2.mp3", startFrame: TITLE_START + 10, durationInFrames: 159 },
          // m8-vo-3 — Arabic: "نثبّت التبعيات ونشغّل خادم التطوير"
          { src: "audio/m8-vo-3.mp3", startFrame: TERMINAL_START + 10, durationInFrames: 108 },
          // m8-vo-4 — Mixed: "ونختار بين REST و GraphQL"
          { src: "audio/m8-vo-4.mp3", startFrame: COMPARISON_START + 8, durationInFrames: 130 },
          // m8-vo-5 — Mixed: "مع RAG و LLM تتحسن نتائج AI"
          { src: "audio/m8-vo-5.mp3", startFrame: STATS_START + 8, durationInFrames: 167 },
          // m8-vo-6 — Arabic: "تابعونا للمزيد من المحتوى التقني"
          { src: "audio/m8-vo-6.mp3", startFrame: OUTRO_START + 12, durationInFrames: 94 },
        ]}
        sfxEvents={[]}
      />
    </AbsoluteFill>
  );
};
