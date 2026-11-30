import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../config/brand";
import { ReelBackground } from "../components/branding/ReelBackground";
import { HookScene } from "../components/scenes/HookScene";
import { OutroCtaScene } from "../components/scenes/OutroCtaScene";
import { ConceptDiagram } from "../components/scenes/ConceptDiagram";
import { StatCounterCard } from "../components/scenes/StatCounterCard";
import { StepListCard } from "../components/scenes/StepListCard";
import {
  ReelSubtitles,
  type SubtitleSegment,
} from "../components/typography/ReelSubtitles";
import { ArabicText } from "../components/typography/ArabicText";

const SUBTITLES: readonly SubtitleSegment[] = [
  {
    text: "كيف تعمل الذاكرة عند الإنسان؟ ثلاثة أنواع تحتاج أن تعرفها",
    startFrame: 10,
    endFrame: 85,
  },
  {
    text: "الذاكرة قصيرة المدى تحتفظ فقط بـ 7 معلومات في وقت واحد",
    startFrame: 108,
    endFrame: 190,
  },
  {
    text: "اتبع هذه الخطوات لتحسين ذاكرتك بشكل فعّال ومنهجي",
    startFrame: 208,
    endFrame: 310,
  },
];

export const EducationalConceptSample: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Scene 1 — Hook */}
        <TransitionSeries.Sequence durationInFrames={90} name="Hook">
          <HookScene
            badgeText="علم وتعليم"
            titleText="كيف تعمل الذاكرة البشرية؟ شرح علمي مبسّط"
            highlightTerms={["الذاكرة البشرية"]}
            subtitleText="فهم بنية الذاكرة يساعدك على التعلم أسرع والاحتفاظ بالمعلومات أطول"
            characterHeight={700}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        {/* Scene 2 — Concept Diagram */}
        <TransitionSeries.Sequence durationInFrames={110} name="Concept Diagram">
          <AbsoluteFill>
            <ReelBackground showGrid accentGlow="center" />
            <div
              style={{
                position: "absolute",
                top: REEL_SAFE_ZONE.top + 10,
                left: REEL_SAFE_ZONE.horizontal,
                right: REEL_SAFE_ZONE.horizontal,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 28,
              }}
            >
              <ArabicText
                size={42}
                weight={700}
                color={BRAND_COLORS.offWhite}
                align="center"
              >
                ثلاثة أنواع رئيسية للذاكرة البشرية
              </ArabicText>

              <ConceptDiagram
                width={900}
                height={900}
                nodes={[
                  {
                    id: "sensory",
                    label: "الذاكرة الحسية",
                    sublabel: "أقل من ثانية",
                    accent: "muted",
                    x: 50,
                    y: 2,
                  },
                  {
                    id: "short",
                    label: "الذاكرة قصيرة المدى",
                    sublabel: "15–30 ثانية • 7 عناصر",
                    accent: "orange",
                    x: 50,
                    y: 36,
                  },
                  {
                    id: "long",
                    label: "الذاكرة طويلة المدى",
                    sublabel: "مدى الحياة • سعة غير محدودة",
                    accent: "cyan",
                    x: 50,
                    y: 72,
                  },
                ]}
                edges={[
                  {
                    from: "sensory",
                    to: "short",
                    label: "الانتباه",
                    color: "orange",
                  },
                  {
                    from: "short",
                    to: "long",
                    label: "التكرار والترميز",
                    color: "cyan",
                  },
                ]}
              />
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 3 — Statistics */}
        <TransitionSeries.Sequence durationInFrames={90} name="Statistics">
          <AbsoluteFill>
            <ReelBackground showGrid={false} accentGlow="center" />
            <div
              style={{
                position: "absolute",
                top: REEL_SAFE_ZONE.top + 20,
                left: REEL_SAFE_ZONE.horizontal,
                right: REEL_SAFE_ZONE.horizontal,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 28,
              }}
            >
              <StatCounterCard
                heading="أرقام مثيرة عن الذاكرة البشرية"
                width={900}
                stats={[
                  {
                    value: 7,
                    unit: "±2",
                    label: "أقصى سعة الذاكرة قصيرة المدى",
                    accentColor: "orange",
                  },
                  {
                    value: 70,
                    unit: "%",
                    label: "نسبة النسيان خلال 24 ساعة بدون مراجعة",
                    accentColor: "cyan",
                  },
                  {
                    value: 4,
                    unit: "x",
                    label: "زيادة التذكر مع التكرار المتباعد",
                    accentColor: "cyan",
                  },
                ]}
              />
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 16 })}
        />

        {/* Scene 4 — Step List */}
        <TransitionSeries.Sequence durationInFrames={110} name="Step List">
          <AbsoluteFill>
            <ReelBackground showGrid accentGlow="bottom" />
            <div
              style={{
                position: "absolute",
                top: REEL_SAFE_ZONE.top + 10,
                left: REEL_SAFE_ZONE.horizontal,
                right: REEL_SAFE_ZONE.horizontal,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
              }}
            >
              <StepListCard
                heading="كيف تقوي ذاكرتك في 4 خطوات؟"
                accentColor="cyan"
                width={900}
                steps={[
                  {
                    title: "استخدم التكرار المتباعد",
                    description: "راجع المعلومة بعد يوم، ثم أسبوع، ثم شهر",
                  },
                  {
                    title: "ربط المعلومات بقصص",
                    description: "الدماغ يحفظ القصص أفضل من الحقائق المجردة",
                  },
                  {
                    title: "النوم الكافي لا يقل عن 7 ساعات",
                    description: "النوم يثبّت الذكريات وينقلها للذاكرة طويلة المدى",
                  },
                  {
                    title: "علّم الآخرين ما تعلمته",
                    description: "الشرح يرسّخ الفهم ويكشف الثغرات",
                  },
                ]}
              />
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 5 — Outro */}
        <TransitionSeries.Sequence durationInFrames={90} name="Outro">
          <OutroCtaScene
            titleText="احفظ هذا الفيديو لمراجعته لاحقاً"
            highlightTerms={["احفظ هذا الفيديو"]}
            subtitleText="شارك مع شخص يحتاج تحسين ذاكرته"
            ctaHandle="@your_channel"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <ReelSubtitles segments={SUBTITLES} accentColor="cyan" />
    </AbsoluteFill>
  );
};
