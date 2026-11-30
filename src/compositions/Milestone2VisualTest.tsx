import React from "react";
import { AbsoluteFill } from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { slide } from "@remotion/transitions/slide";
import { HookScene } from "../components/scenes/HookScene";
import { OutroCtaScene } from "../components/scenes/OutroCtaScene";
import {
  ReelSubtitles,
  type SubtitleSegment,
} from "../components/typography/ReelSubtitles";

const TEST_SUBTITLES: readonly SubtitleSegment[] = [
  {
    text: "في هذا الدليل نجمع بين RAG و AI Tools لبناء تطبيقات سريعة",
    startFrame: 10,
    endFrame: 145,
  },
  {
    text: "جرّب تطوير الواجهات مع Next.js عبر https://nextjs.org بسهولة",
    startFrame: 155,
    endFrame: 290,
  },
];

/**
 * Milestone 2 visual verification composition (10s @ 30fps = 300 frames).
 * Verifies mixed Arabic + English/URL RTL rendering, KineticTitle,
 * audio-independent ReelSubtitles, BrandCharacter presets, and TransitionSeries.
 */
export const Milestone2VisualTest: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        <TransitionSeries.Sequence durationInFrames={160}>
          <HookScene
            badgeText="تقنية • ذكاء اصطناعي"
            titleText="كيف تستخدم RAG و AI Tools مع Next.js باحتراف؟"
            highlightTerms={["RAG", "AI Tools", "Next.js"]}
            subtitleText="شرح مبسّط مع أمثلة عملية عبر https://nextjs.org خطوة بخطوة."
            characterHeight={720}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={linearTiming({ durationInFrames: 20 })}
        />

        <TransitionSeries.Sequence durationInFrames={160}>
          <OutroCtaScene
            titleText="احفظ الفيديو وتابعنا لمزيد من أدوات AI Tools المفيدة"
            highlightTerms={["احفظ الفيديو", "AI Tools"]}
            subtitleText="نشارك معك يومياً مواقع وأدوات وتقنيات حديثة بأسلوب واضح."
            ctaHandle="https://nextjs.org"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <ReelSubtitles segments={TEST_SUBTITLES} accentColor="cyan" />
    </AbsoluteFill>
  );
};
