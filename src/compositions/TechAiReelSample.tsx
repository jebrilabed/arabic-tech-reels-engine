import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  springTiming,
  linearTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../config/brand";
import { BRAND_FONTS } from "../config/fonts";
import { AudioLayer } from "../components/audio/AudioLayer";
import { ReelBackground } from "../components/branding/ReelBackground";
import { HookScene } from "../components/scenes/HookScene";
import { OutroCtaScene } from "../components/scenes/OutroCtaScene";
import { CodeBlock } from "../components/scenes/CodeBlock";
import { TerminalWindow } from "../components/scenes/TerminalWindow";
import { AiWorkflowPipeline } from "../components/scenes/AiWorkflowPipeline";
import { KineticTitle } from "../components/typography/KineticTitle";
import { ReelSubtitles } from "../components/typography/ReelSubtitles";

/**
 * TechAiReelSample — Milestone 5 demonstration composition (13s @ 30fps = 390 frames)
 *
 * Scenes:
 *  1. Hook               — 70 frames
 *  2. CodeBlock          — 100 frames  (TypeScript RAG snippet)
 *  3. TerminalWindow     — 100 frames  (npm install + run commands)
 *  4. AiWorkflowPipeline — 110 frames  (Prompt→LLM→RAG→Response)
 *  5. Outro              — 70 frames
 *
 * Net after 4 × 15-frame transitions: 390 frames
 */

// ─── Shared sample content ───────────────────────────────────────────────────

const RAG_CODE = `import { OpenAI } from "openai";
import { retrieveContext } from "./retrieval";

async function ragQuery(question: string) {
  const context = await retrieveContext(question);

  const response = await openai.chat.completions.create({
    model: "gpt-4o",
    messages: [
      { role: "system", content: context },
      { role: "user", content: question },
    ],
  });

  return response.choices[0].message.content;
}`;

// ─── Scene: CodeBlock ─────────────────────────────────────────────────────────

const CodeScene: React.FC = () => (
  <AbsoluteFill>
    <ReelBackground showGrid={false} accentGlow="top" />
    <div
      style={{
        position: "absolute",
        top: REEL_SAFE_ZONE.top,
        left: REEL_SAFE_ZONE.horizontal,
        right: REEL_SAFE_ZONE.horizontal,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
      }}
    >
      {/* Arabic section header — RTL */}
      <div
        style={{
          direction: "rtl",
          textAlign: "right",
          width: "100%",
          fontFamily: BRAND_FONTS.arabic,
          fontSize: 36,
          fontWeight: 700,
          color: BRAND_COLORS.offWhite,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ color: BRAND_COLORS.cyan }}>{"</>"}</span>
        <span>بناء نظام RAG بالذكاء الاصطناعي</span>
      </div>

      {/* Code block */}
      <CodeBlock
        code={RAG_CODE}
        language="typescript"
        fileName="rag-query.ts"
        startRevealFrame={5}
        framesPerLine={5}
        activeLine={7}
        fontSize={22}
        width={936}
        showLineNumbers
      />
    </div>
  </AbsoluteFill>
);

// ─── Scene: TerminalWindow ────────────────────────────────────────────────────

const TerminalScene: React.FC = () => (
  <AbsoluteFill>
    <ReelBackground showGrid accentGlow="bottom" />
    <div
      style={{
        position: "absolute",
        top: REEL_SAFE_ZONE.top,
        left: REEL_SAFE_ZONE.horizontal,
        right: REEL_SAFE_ZONE.horizontal,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 28,
      }}
    >
      {/* Arabic header */}
      <div
        style={{
          direction: "rtl",
          textAlign: "right",
          width: "100%",
          fontFamily: BRAND_FONTS.arabic,
          fontSize: 36,
          fontWeight: 700,
          color: BRAND_COLORS.offWhite,
          display: "flex",
          alignItems: "center",
          gap: 12,
        }}
      >
        <span style={{ color: BRAND_COLORS.orange }}>{">"}_</span>
        <span>التثبيت والتشغيل</span>
      </div>

      <TerminalWindow
        prompt="~/ai-project $"
        title="Terminal — bash"
        fontSize={21}
        width={936}
        commands={[
          {
            command: "npm install openai langchain",
            startFrame: 5,
            typingDurationFrames: 24,
            outputDelayFrames: 6,
            output: [
              { text: "added 142 packages in 3.2s", style: "success" },
              { text: "4 packages are looking for funding", style: "info" },
            ],
          },
          {
            command: "node scripts/generate-tts.mjs --out vo.mp3",
            startFrame: 48,
            typingDurationFrames: 26,
            outputDelayFrames: 6,
            output: [
              { text: "Provider: Azure Neural TTS", style: "info" },
              { text: "Voice: ar-SA-ZariyahNeural", style: "plain" },
              { text: "Saved to public/audio/vo.mp3 (48 KB)", style: "success" },
            ],
          },
        ]}
      />
    </div>
  </AbsoluteFill>
);

// ─── Scene: AiWorkflowPipeline ────────────────────────────────────────────────

const PipelineScene: React.FC = () => (
  <AbsoluteFill>
    <ReelBackground showGrid={false} accentGlow="center" />
    <div
      style={{
        position: "absolute",
        top: REEL_SAFE_ZONE.top,
        left: REEL_SAFE_ZONE.horizontal,
        right: REEL_SAFE_ZONE.horizontal,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 32,
      }}
    >
      <KineticTitle
        text="آلية عمل نظام RAG"
        size={56}
        highlightTerms={["RAG"]}
        highlightColor="cyan"
      />

      <AiWorkflowPipeline
        width={936}
        height={860}
        startFrame={10}
        nodeStaggerFrames={10}
        particlesPerEdge={4}
        nodes={[
          { id: "user",      label: "المستخدم",      sublabel: "السؤال",           icon: "👤", accent: "muted",  x: 50, y: 8  },
          { id: "embed",     label: "Embedding",     sublabel: "تحويل النص",       icon: "🔡", accent: "orange", x: 20, y: 28 },
          { id: "retrieval", label: "Retrieval",     sublabel: "البحث في القاعدة", icon: "🔍", accent: "orange", x: 80, y: 28 },
          { id: "context",   label: "Context",       sublabel: "السياق المسترجع",  icon: "📄", accent: "cyan",   x: 50, y: 50 },
          { id: "llm",       label: "LLM",           sublabel: "GPT-4o",           icon: "🤖", accent: "purple", x: 50, y: 72 },
          { id: "response",  label: "الإجابة",       sublabel: "الرد النهائي",     icon: "💬", accent: "cyan",   x: 50, y: 92 },
        ]}
        edges={[
          { from: "user",      to: "embed",     particleColor: "orange" },
          { from: "user",      to: "retrieval", particleColor: "orange" },
          { from: "embed",     to: "context",   particleColor: "cyan"   },
          { from: "retrieval", to: "context",   particleColor: "cyan"   },
          { from: "context",   to: "llm",       particleColor: "purple" },
          { from: "llm",       to: "response",  particleColor: "cyan"   },
        ]}
      />
    </div>
  </AbsoluteFill>
);

// ─── Root Composition ─────────────────────────────────────────────────────────

export const TechAiReelSample: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* Audio Layer with scene-specific SFX */}
      <AudioLayer
        voiceoverSegments={[
          {
            src: "audio/voiceover-placeholder.wav",
            startFrame: 10,
            durationInFrames: 50,
            volume: 0.95,
          },
          {
            src: "audio/voiceover-placeholder.wav",
            startFrame: 85,
            durationInFrames: 65,
            volume: 0.95,
          },
          {
            src: "audio/voiceover-placeholder.wav",
            startFrame: 165,
            durationInFrames: 65,
            volume: 0.95,
          },
          {
            src: "audio/voiceover-placeholder.wav",
            startFrame: 250,
            durationInFrames: 85,
            volume: 0.95,
          },
        ]}
        musicSrc={null}
        sfxVolume={0.55}
        sfxEvents={[
          { frame: 0, type: "whoosh" },
          { frame: 55, type: "switch" },
          { frame: 140, type: "whip" },
          { frame: 185, type: "click" },
          { frame: 225, type: "pageTurn" },
          { frame: 270, type: "ding" },
          { frame: 320, type: "whoosh" },
        ]}
      />

      <TransitionSeries>
        {/* Scene 1 — Hook */}
        <TransitionSeries.Sequence durationInFrames={70} name="Hook">
          <HookScene
            badgeText="ذكاء اصطناعي"
            titleText="ابنِ تطبيق AI بـ 10 أسطر كود فقط"
            highlightTerms={["AI", "كود"]}
            subtitleText="دليل عملي: RAG + LLM + TypeScript"
            characterHeight={680}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-right" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />

        {/* Scene 2 — CodeBlock */}
        <TransitionSeries.Sequence durationInFrames={100} name="CodeBlock">
          <CodeScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={wipe({ direction: "from-bottom-left" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />

        {/* Scene 3 — Terminal */}
        <TransitionSeries.Sequence durationInFrames={100} name="Terminal">
          <TerminalScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 15 })}
        />

        {/* Scene 4 — AI Pipeline */}
        <TransitionSeries.Sequence durationInFrames={110} name="Pipeline">
          <PipelineScene />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 15 })}
        />

        {/* Scene 5 — Outro */}
        <TransitionSeries.Sequence durationInFrames={70} name="Outro">
          <OutroCtaScene
            titleText="ابدأ مع AI Tools واصنع مشاريع مذهلة"
            highlightTerms={["AI Tools", "مذهلة"]}
            subtitleText="الكود موجود — ابدأ الآن"
            ctaHandle="@your_channel"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* Synchronized subtitles */}
      <ReelSubtitles
        accentColor="cyan"
        segments={[
          {
            text: "ابنِ تطبيق AI احترافي بـ RAG وTypeScript",
            startFrame: 10,
            endFrame: 60,
          },
          {
            text: "كود حقيقي — استرجاع السياق وإرسال الطلب للنموذج",
            startFrame: 85,
            endFrame: 150,
          },
          {
            text: "npm install ثم شغّل السكريبت وولّد الفويس أوفر",
            startFrame: 165,
            endFrame: 230,
          },
          {
            text: "هكذا يعمل RAG: استرجاع ← سياق ← LLM ← إجابة",
            startFrame: 250,
            endFrame: 335,
          },
          {
            text: "ابدأ مع AI Tools واصنع مشاريع مذهلة",
            startFrame: 355,
            endFrame: 390,
          },
        ]}
      />
    </AbsoluteFill>
  );
};
