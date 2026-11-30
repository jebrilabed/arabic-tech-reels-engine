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
import { BrandCharacter } from "../components/character/BrandCharacter";
import { HookScene } from "../components/scenes/HookScene";
import { OutroCtaScene } from "../components/scenes/OutroCtaScene";
import { BrowserWindow } from "../components/scenes/BrowserWindow";
import { AnimatedCursor } from "../components/scenes/AnimatedCursor";
import { ComparisonSplit } from "../components/scenes/ComparisonSplit";
import {
  ReelSubtitles,
  type SubtitleSegment,
} from "../components/typography/ReelSubtitles";
import { ArabicText } from "../components/typography/ArabicText";

// 10s demo @ 30fps — four scenes with transitions
// Hook(90) + trans(15) + Browser(90) + trans(15) + Comparison(90) + trans(15) + Outro(90) = 405 frames
// But TransitionSeries overlaps, so actual = 90+90+90+90 - 3*15 = 315

const SUBTITLES: readonly SubtitleSegment[] = [
  {
    text: "اليوم نستعرض Perplexity AI وكيف يختلف عن ChatGPT و Google",
    startFrame: 10,
    endFrame: 85,
  },
  {
    text: "جرّب بحث الويب المباشر عبر https://perplexity.ai الآن",
    startFrame: 108,
    endFrame: 190,
  },
  {
    text: "المقارنة بين البحث التقليدي و AI Tools مثل Perplexity",
    startFrame: 208,
    endFrame: 290,
  },
];

export const WebsiteToolReviewSample: React.FC = () => {
  return (
    <AbsoluteFill>
      <TransitionSeries>
        {/* Scene 1 — Hook */}
        <TransitionSeries.Sequence durationInFrames={90} name="Hook">
          <HookScene
            badgeText="مراجعة أداة AI"
            titleText="Perplexity AI — محرك البحث الذكي الذي يتحدى Google"
            highlightTerms={["Perplexity AI", "Google"]}
            subtitleText="اكتشف كيف يستخدم AI Tools للإجابة الفورية مع المصادر المباشرة"
            characterHeight={700}
          />
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-bottom" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 2 — Browser Demo */}
        <TransitionSeries.Sequence durationInFrames={90} name="Browser Demo">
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
                gap: 24,
              }}
            >
              <ArabicText
                size={38}
                weight={700}
                color={BRAND_COLORS.offWhite}
                align="center"
              >
                واجهة Perplexity AI — بحث ذكي مع مصادر فورية
              </ArabicText>

              <div style={{ position: "relative", width: 920 }}>
                <BrowserWindow
                  url="https://perplexity.ai"
                  title="Perplexity AI"
                  width={920}
                  height={780}
                >
                  {/* Placeholder UI: search bar + result cards */}
                  <div
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      gap: 16,
                      height: "100%",
                    }}
                  >
                    {/* Search bar */}
                    <div
                      dir="rtl"
                      style={{
                        height: 64,
                        borderRadius: 16,
                        border: `1.5px solid ${BRAND_COLORS.cyan}`,
                        backgroundColor: BRAND_COLORS.darkNavy,
                        display: "flex",
                        alignItems: "center",
                        padding: "0 20px",
                        gap: 14,
                      }}
                    >
                      <span style={{ color: BRAND_COLORS.cyan, fontSize: 28 }}>🔍</span>
                      <span
                        style={{
                          fontFamily: "IBM Plex Sans Arabic",
                          fontSize: 24,
                          color: BRAND_COLORS.mutedGray,
                        }}
                      >
                        اسأل أي شيء…
                      </span>
                    </div>
                    {/* Result cards */}
                    {["المصدر الأول: Wikipedia", "المصدر الثاني: Nature.com", "المصدر الثالث: MIT Tech Review"].map(
                      (src, idx) => (
                        <div
                          key={idx}
                          style={{
                            height: 80,
                            borderRadius: 14,
                            border: `1px solid rgba(41,221,224,0.2)`,
                            backgroundColor: "rgba(41,221,224,0.05)",
                            padding: "0 20px",
                            display: "flex",
                            alignItems: "center",
                          }}
                        >
                          <ArabicText size={22} color={BRAND_COLORS.offWhite}>
                            {src}
                          </ArabicText>
                        </div>
                      ),
                    )}
                  </div>
                </BrowserWindow>

                {/* Animated cursor overlaying the browser */}
                <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
                  <AnimatedCursor
                    waypoints={[
                      { frame: 5, x: 320, y: 350 },
                      { frame: 25, x: 500, y: 68, click: true },
                      { frame: 50, x: 500, y: 68 },
                      { frame: 70, x: 640, y: 240, click: true },
                      { frame: 85, x: 640, y: 240 },
                    ]}
                  />
                </div>
              </div>

              {/* Badge character bottom-right */}
              <div style={{ position: "absolute", bottom: -60, right: 60 }}>
                <BrandCharacter framing="badge" height={160} glow animate={false} />
              </div>
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={fade()}
          timing={linearTiming({ durationInFrames: 18 })}
        />

        {/* Scene 3 — Comparison */}
        <TransitionSeries.Sequence durationInFrames={90} name="Comparison">
          <AbsoluteFill>
            <ReelBackground showGrid={false} accentGlow="top" />
            <div
              style={{
                position: "absolute",
                top: REEL_SAFE_ZONE.top + 20,
                left: REEL_SAFE_ZONE.horizontal,
                right: REEL_SAFE_ZONE.horizontal,
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                gap: 24,
              }}
            >
              <ComparisonSplit
                title="Perplexity AI مقابل Google Search"
                leftSide={{
                  label: "Perplexity AI",
                  accent: "cyan",
                  items: [
                    "إجابة مباشرة بالمصادر",
                    "يفهم السياق والأسئلة المعقدة",
                    "لا إعلانات في النتائج",
                    "يدعم AI Tools المتعددة",
                  ],
                }}
                rightSide={{
                  label: "Google Search",
                  accent: "orange",
                  items: [
                    "روابط مواقع تقليدية",
                    "نتائج مدفوعة وإعلانات",
                    "يتطلب فتح عدة روابط",
                    "لا يفهم السياق بعمق",
                  ],
                }}
                width={920}
              />
            </div>
          </AbsoluteFill>
        </TransitionSeries.Sequence>

        <TransitionSeries.Transition
          presentation={slide({ direction: "from-left" })}
          timing={springTiming({ config: { damping: 200 }, durationInFrames: 20 })}
        />

        {/* Scene 4 — Outro */}
        <TransitionSeries.Sequence durationInFrames={90} name="Outro">
          <OutroCtaScene
            titleText="جرّب Perplexity AI الآن واكتشف فرق AI Tools"
            highlightTerms={["Perplexity AI", "AI Tools"]}
            subtitleText="شاركنا رأيك — هل تفضّله على Google؟"
            ctaHandle="@your_channel"
          />
        </TransitionSeries.Sequence>
      </TransitionSeries>

      <ReelSubtitles segments={SUBTITLES} accentColor="cyan" />
    </AbsoluteFill>
  );
};
