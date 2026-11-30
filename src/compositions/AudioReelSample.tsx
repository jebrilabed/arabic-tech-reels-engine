import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { REEL_SAFE_ZONE } from "../config/brand";
import { AudioLayer } from "../components/audio/AudioLayer";
import { ReelBackground } from "../components/branding/ReelBackground";
import { BrandCharacter } from "../components/character/BrandCharacter";
import { HookScene } from "../components/scenes/HookScene";
import { OutroCtaScene } from "../components/scenes/OutroCtaScene";
import { StepListCard } from "../components/scenes/StepListCard";
import { StatCounterCard } from "../components/scenes/StatCounterCard";
import { ReelSubtitles } from "../components/typography/ReelSubtitles";
import { KineticTitle } from "../components/typography/KineticTitle";

/**
 * AudioReelSample — Milestone 4 demonstration composition (12s @ 30fps = 360 frames)
 *
 * Demonstrates:
 *  - AudioLayer with voiceover segments (placeholder WAV)
 *  - Background music (optional, omitted until user provides public/audio/music.mp3)
 *  - Automatic music ducking around voiceover
 *  - SFX events tied to visual transitions and reveals
 *  - Frame-synced subtitles matching voiceover timing
 *
 * To activate real voiceover:
 *  1. Run: node scripts/generate-tts.mjs --text "نص الحلقة هنا" --out public/audio/voiceover.mp3
 *  2. Update voiceoverSegments src below to "audio/voiceover.mp3"
 *
 * To activate background music:
 *  1. Place royalty-free music at public/audio/music.mp3
 *  2. Uncomment musicSrc below
 */
export const AudioReelSample: React.FC = () => {
  return (
    <AbsoluteFill>
      {/* ── Audio Layer ──────────────────────────────────────────────────── */}
      <AudioLayer
        voiceoverSegments={[
          {
            // Placeholder silent WAV — replace with Azure TTS output
            src: "audio/voiceover-placeholder.wav",
            startFrame: 0,
            durationInFrames: 90,
            volume: 0.95,
          },
          {
            src: "audio/voiceover-placeholder.wav",
            startFrame: 110,
            durationInFrames: 90,
            volume: 0.95,
          },
          {
            src: "audio/voiceover-placeholder.wav",
            startFrame: 220,
            durationInFrames: 80,
            volume: 0.95,
          },
        ]}
        // Uncomment once public/audio/music.mp3 is added:
        // musicSrc="audio/music.mp3"
        musicSrc={null}
        musicVolume={0.35}
        duckVolume={0.07}
        duckFadeFrames={12}
        voiceoverVolume={0.95}
        sfxVolume={0.55}
        sfxEvents={[
          { frame: 0, type: "whoosh" },       // Opening scene slide in
          { frame: 100, type: "switch" },     // Transition to scene 2
          { frame: 110, type: "ding" },       // Stats reveal
          { frame: 210, type: "pageTurn" },   // Transition to scene 3
          { frame: 220, type: "whoosh" },     // Step list entrance
          { frame: 320, type: "ding" },       // Outro CTA ping
        ]}
        silent={false}
      />

      {/* ── Visual Scenes ────────────────────────────────────────────────── */}
      <TransitionSeries>
        {/* Scene 1 — Hook (frames 0–99) */}
        <TransitionSeries.Sequence durationInFrames={100} name="Hook">
          <HookScene
            badgeText="ذكاء اصطناعي وإنتاج"
            titleText="هذه الأدوات ستغيّر طريقة إنتاج الفيديوهات إلى الأبد"
            highlightTerms={["AI", "الأدوات"]}
            subtitleText="كيف توفّر 90% من وقت الإنتاج باستخدام AI Tools الحديثة"
            characterHeight={700}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 2 — Statistics (frames ~100–209) */}
        <TransitionSeries.Sequence durationInFrames={110} name="Statistics">
          <AbsoluteFill>
            <ReelBackground showGrid accentGlow="center" />
            <div
              style={{
                position: "absolute",
                top: REEL_SAFE_ZONE.top + 20,
                left: REEL_SAFE_ZONE.horizontal,
                right: REEL_SAFE_ZONE.horizontal,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 32,
              }}
            >
              <KineticTitle
                text="الأرقام لا تكذب"
                size={62}
                highlightTerms={["الأرقام"]}
                highlightColor="orange"
              />
              <StatCounterCard
                width={900}
                stats={[
                  { value: 90, unit: "%", label: "توفير في وقت الإنتاج", accentColor: "cyan" },
                  { value: 10, unit: "x", label: "زيادة في الإنتاجية", accentColor: "orange" },
                  { value: 3, unit: "s", label: "زمن توليد الفويس أوفر", accentColor: "cyan" },
                ]}
              />
            </div>
            {/* Badge character — anchored to screen, not flex column */}
            <div
              style={{
                position: "absolute",
                bottom: REEL_SAFE_ZONE.bottom + 160,
                right: REEL_SAFE_ZONE.horizontal + 20,
              }}
            >
              <BrandCharacter framing="badge" height={160} glow animate={false} />
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* Scene 3 — Steps (frames ~210–319) */}
        <TransitionSeries.Sequence durationInFrames={110} name="Steps">
          <AbsoluteFill>
            <ReelBackground showGrid accentGlow="bottom" />
            <div
              style={{
                position: "absolute",
                top: REEL_SAFE_ZONE.top + 10,
                left: REEL_SAFE_ZONE.horizontal,
                right: REEL_SAFE_ZONE.horizontal,
              }}
            >
              <StepListCard
                heading="كيف تبدأ نظام الإنتاج الآلي؟"
                accentColor="cyan"
                width={900}
                staggerFrames={10}
                steps={[
                  { title: "أعدّ السكريبت العربي", description: "اكتبه بأسلوب واضح ومختصر يناسب 60 ثانية" },
                  { title: "ولّد الفويس أوفر تلقائياً", description: "node scripts/generate-tts.mjs --text \"...\"" },
                  { title: "ابنِ المشاهد في Remotion", description: "اختر المكوّنات المناسبة للمحتوى" },
                  { title: "صدّر وانشر", description: "npx remotion render ArabicTechReel" },
                ]}
              />
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 4 — Outro (frames ~320–419) */}
        <TransitionSeries.Sequence durationInFrames={100} name="Outro">
          <OutroCtaScene
            titleText="وفّر وقتك مع AI Tools واصنع محتوى أفضل"
            highlightTerms={["وفّر وقتك", "AI Tools"]}
            subtitleText="الأدوات موجودة — ابدأ الآن"
            ctaHandle="@your_channel"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      {/* ── Synchronized Subtitles ───────────────────────────────────────── */}
      <ReelSubtitles
        accentColor="cyan"
        segments={[
          {
            text: "هذه الأدوات ستغيّر طريقة إنتاج الفيديوهات باستخدام AI Tools",
            startFrame: 10,
            endFrame: 90,
          },
          {
            text: "90% توفير في وقت الإنتاج و 10x زيادة في الإنتاجية",
            startFrame: 115,
            endFrame: 200,
          },
          {
            text: "اكتب السكريبت — ولّد الصوت — ابنِ المشاهد — صدّر",
            startFrame: 225,
            endFrame: 310,
          },
          {
            text: "وفّر وقتك مع AI Tools واصنع محتوى أفضل الآن",
            startFrame: 325,
            endFrame: 400,
          },
        ]}
      />
    </AbsoluteFill>
  );
};
