/**
 * MotionQualityTest — Visual-Only Motion Design Showcase (18s / 540 frames)
 *
 * ZERO AUDIO: No AudioLayer, no voiceover, no music, no SFX.
 * Evaluates pure motion design, visual storytelling, camera movement,
 * parallax, progressive reveals, and scene transitions across 7 scenes:
 *
 *   1. Animated Hook (0–85)            — Camera push-in + orbital ring + spring badge & character
 *   2. Kinetic Arabic Typography (75–160) — Word-level motion, animated underlines, parallax rule
 *   3. Dynamic Code Scene (150–245)    — Sequential line reveal + animated active-line focus shift
 *   4. Modern Browser/UI (235–325)     — Smooth scroll, AnimatedCursor click, live state transition
 *   5. Animated Concept Diagram (315–405) — Sequential nodes, flowing data packets, active node glow
 *   6. Comparison Scene (395–475)      — Opposing spring split + winner highlight glow
 *   7. Polished Outro (465–540)        — Concentric pulse rings + kinetic CTA + glowing handle
 */

import React from "react";
import {
  AbsoluteFill,
  interpolate,
  Sequence,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../config/brand";
import { BRAND_FONTS } from "../config/fonts";
import {
  cameraDrift,
  EASE_CINEMATIC,
  floatOffset,
  springEntrance,
  SPRING_SMOOTH,
} from "../utils/motionUtils";
import { ReelBackground } from "../components/branding/ReelBackground";
import { SceneTransition } from "../components/motion/SceneTransition";
import { HookScene } from "../components/scenes/HookScene";
import { CodeBlock } from "../components/scenes/CodeBlock";
import { BrowserWindow } from "../components/scenes/BrowserWindow";
import { AnimatedCursor } from "../components/scenes/AnimatedCursor";
import { ConceptDiagram } from "../components/scenes/ConceptDiagram";
import { ComparisonSplit } from "../components/scenes/ComparisonSplit";
import { OutroCtaScene } from "../components/scenes/OutroCtaScene";
import { ArabicText } from "../components/typography/ArabicText";
import { KineticTitle } from "../components/typography/KineticTitle";

// ─── Timeline (30fps, 18s = 540 frames, 10-frame cross-overlaps) ────────────

const OVERLAP = 10;

const S1_START = 0;
const S1_DUR = 85; // 0 -> 85

const S2_START = S1_START + S1_DUR - OVERLAP; // 75
const S2_DUR = 85; // 75 -> 160

const S3_START = S2_START + S2_DUR - OVERLAP; // 150
const S3_DUR = 95; // 150 -> 245

const S4_START = S3_START + S3_DUR - OVERLAP; // 235
const S4_DUR = 90; // 235 -> 325

const S5_START = S4_START + S4_DUR - OVERLAP; // 315
const S5_DUR = 90; // 315 -> 405

const S6_START = S5_START + S5_DUR - OVERLAP; // 395
const S6_DUR = 80; // 395 -> 475

const S7_START = S6_START + S6_DUR - OVERLAP; // 465
const S7_DUR = 75; // 465 -> 540

export const MOTION_QUALITY_TEST_DURATION = S7_START + S7_DUR; // 540 frames (18s)

// ─── Shared Safe-Zone Content Wrapper ────────────────────────────────────────

const SafeCanvas: React.FC<{
  accentGlow?: "top" | "center" | "bottom" | "none";
  ambientParticles?: boolean;
  children: React.ReactNode;
}> = ({ accentGlow = "center", ambientParticles = true, children }) => (
  <AbsoluteFill>
    <ReelBackground
      showGrid
      accentGlow={accentGlow}
      subtleZoom
      floatingGlow
      ambientParticles={ambientParticles}
      dualGradientLight
    />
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
        gap: 28,
      }}
    >
      {children}
    </div>
  </AbsoluteFill>
);

// ─── Scene 1: Animated Hook with Camera Push-In ──────────────────────────────

const AnimatedHookScene: React.FC = () => {
  const frame = useCurrentFrame();
  const cam = cameraDrift(frame, S1_DUR, {
    startScale: 1.05,
    endScale: 1.0,
    panY: 8,
  });

  return (
    <AbsoluteFill
      style={{
        transform: `scale(${cam.scale}) translateY(${cam.y}px)`,
        transformOrigin: "50% 45%",
      }}
    >
      <HookScene
        badgeText="جودة الحركة · Motion Design"
        titleText="تصميم بصري حديث وسلس"
        highlightTerms={["حديث", "وسلس"]}
        subtitleText="حركة مدروسة، عمق بصري، وتفاصيل احترافية"
        characterHeight={720}
        ambientParticles
        orbitalRing
      />
    </AbsoluteFill>
  );
};

// ─── Scene 2: Kinetic Arabic Typography ──────────────────────────────────────

const KineticTypographyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const eyebrow = springEntrance(frame, fps, 4, "bottom", SPRING_SMOOTH, 20);
  const lineProgress = interpolate(frame, [10, 34], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMATIC,
  });

  const pill1 = springEntrance(frame, fps, 28, "scale", SPRING_SMOOTH);
  const pill2 = springEntrance(frame, fps, 34, "scale", SPRING_SMOOTH);
  const pill3 = springEntrance(frame, fps, 40, "scale", SPRING_SMOOTH);

  const float1 = floatOffset(frame, fps, 5, 0.7);
  const float2 = floatOffset(frame + 12, fps, 5, 0.7);
  const float3 = floatOffset(frame + 24, fps, 5, 0.7);

  return (
    <SafeCanvas accentGlow="center" ambientParticles>
      <div
        dir="rtl"
        lang="ar"
        style={{
          fontFamily: BRAND_FONTS.arabic,
          fontSize: 30,
          fontWeight: 600,
          color: BRAND_COLORS.orange,
          letterSpacing: 0,
          opacity: eyebrow.opacity,
          transform: eyebrow.transform,
        }}
      >
        تايبوغرافي عربية متحركة
      </div>

      <KineticTitle
        text="نحوّل الأفكار المعقدة إلى تجربة بصرية واضحة"
        highlightTerms={["الأفكار", "تجربة", "واضحة"]}
        highlightColor="cyan"
        highlightUnderline
        size={64}
        delayFrames={8}
        staggerFrames={3}
        align="center"
      />

      {/* Animated editorial divider */}
      <div
        style={{
          width: 420,
          height: 3,
          borderRadius: 2,
          background: `linear-gradient(90deg, transparent, ${BRAND_COLORS.cyan}, ${BRAND_COLORS.orange}, transparent)`,
          transform: `scaleX(${lineProgress})`,
          opacity: lineProgress,
        }}
      />

      {/* Floating mixed-language tech pills */}
      <div
        dir="ltr"
        style={{
          display: "flex",
          gap: 18,
          marginTop: 12,
        }}
      >
        {[
          { label: "React", anim: pill1, y: float1, color: BRAND_COLORS.cyan },
          { label: "Next.js", anim: pill2, y: float2, color: BRAND_COLORS.offWhite },
          { label: "TypeScript", anim: pill3, y: float3, color: BRAND_COLORS.orange },
        ].map((item) => (
          <div
            key={item.label}
            style={{
              padding: "12px 26px",
              borderRadius: 14,
              border: `1.5px solid ${item.color}55`,
              backgroundColor: "rgba(15, 22, 43, 0.85)",
              fontFamily: BRAND_FONTS.code,
              fontSize: 26,
              fontWeight: 600,
              color: item.color,
              opacity: item.anim.opacity,
              transform: `${item.anim.transform} translateY(${item.y}px)`,
              boxShadow: `0 8px 24px rgba(0, 0, 0, 0.35)`,
            }}
          >
            {item.label}
          </div>
        ))}
      </div>
    </SafeCanvas>
  );
};

// ─── Scene 3: Dynamic Code Scene (Animated Focus Shift) ─────────────────────

const SAMPLE_CODE = `export async function generateReel(id: string) {
  const script = await loadScript(id);
  const scenes = buildTimeline(script);

  return renderComposition({
    fps: 30,
    resolution: "1080x1920",
    scenes,
  });
}`;

const DynamicCodeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const header = springEntrance(frame, fps, 2, "bottom", SPRING_SMOOTH, 20);
  const cam = cameraDrift(frame, S3_DUR, {
    startScale: 0.99,
    endScale: 1.025,
    panY: -6,
  });

  return (
    <SafeCanvas accentGlow="top" ambientParticles={false}>
      <div
        style={{
          width: "100%",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
          transform: `scale(${cam.scale}) translateY(${cam.y}px)`,
        }}
      >
        <div style={{ opacity: header.opacity, transform: header.transform }}>
          <ArabicText size={42} weight={700} color={BRAND_COLORS.offWhite} align="center">
            تركيز ديناميكي على الكود
          </ArabicText>
        </div>

        <CodeBlock
          code={SAMPLE_CODE}
          language="typescript"
          fileName="reelPipeline.ts"
          fontSize={24}
          width={910}
          startRevealFrame={6}
          framesPerLine={4}
          dimInactiveLines
          activeLineTimeline={[
            { fromFrame: 22, line: 2 },
            { fromFrame: 46, line: 3 },
            { fromFrame: 68, line: 5 },
          ]}
        />
      </div>
    </SafeCanvas>
  );
};

// ─── Scene 4: Modern Browser / UI Interaction ────────────────────────────────

const BrowserInteractionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const header = springEntrance(frame, fps, 2, "bottom", SPRING_SMOOTH, 18);

  // Smooth scroll inside browser viewport (frames 22 -> 48)
  const scrollY = interpolate(frame, [22, 48], [0, -55], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: EASE_CINEMATIC,
  });

  // Button clicked at frame 60
  const isActivated = frame >= 60;
  const cardSpring = spring({
    frame: Math.max(0, frame - 60),
    fps,
    config: SPRING_SMOOTH,
  });

  return (
    <SafeCanvas accentGlow="center" ambientParticles={false}>
      <div style={{ opacity: header.opacity, transform: header.transform }}>
        <ArabicText size={42} weight={700} color={BRAND_COLORS.offWhite} align="center">
          محاكاة تفاعلية للواجهات
        </ArabicText>
      </div>

      <div style={{ position: "relative" }}>
        <BrowserWindow
          url="https://studio.arabictech.dev/preview"
          title="لوحة المعاينة"
          width={900}
          height={760}
        >
          {/* Scrollable UI container */}
          <div
            style={{
              display: "flex",
              flexDirection: "column",
              gap: 18,
              transform: `translateY(${scrollY}px)`,
            }}
          >
            {/* Top metric bar */}
            <div style={{ display: "flex", gap: 16 }}>
              {[
                { label: "معدل الإطارات", val: "30 FPS", color: BRAND_COLORS.cyan },
                { label: "الدقة", val: "1080×1920", color: BRAND_COLORS.orange },
              ].map((m) => (
                <div
                  key={m.label}
                  style={{
                    flex: 1,
                    padding: "18px 22px",
                    borderRadius: 16,
                    backgroundColor: "rgba(11, 16, 32, 0.78)",
                    border: "1px solid rgba(244, 244, 248, 0.1)",
                    display: "flex",
                    flexDirection: "column",
                    gap: 6,
                  }}
                >
                  <ArabicText size={22} color={BRAND_COLORS.mutedGray} align="right">
                    {m.label}
                  </ArabicText>
                  <div
                    dir="ltr"
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 30,
                      fontWeight: 700,
                      color: m.color,
                    }}
                  >
                    {m.val}
                  </div>
                </div>
              ))}
            </div>

            {/* Interactive target card */}
            <div
              style={{
                padding: "24px 26px",
                borderRadius: 18,
                backgroundColor: isActivated
                  ? "rgba(41, 221, 224, 0.12)"
                  : "rgba(11, 16, 32, 0.78)",
                border: `1.5px solid ${
                  isActivated ? BRAND_COLORS.cyan : "rgba(244, 244, 248, 0.12)"
                }`,
                boxShadow: isActivated
                  ? `0 0 ${Math.round(28 * cardSpring)}px rgba(41, 221, 224, 0.25)`
                  : "none",
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
              }}
            >
              <div
                dir="ltr"
                style={{
                  padding: "12px 24px",
                  borderRadius: 12,
                  backgroundColor: isActivated
                    ? BRAND_COLORS.cyan
                    : "rgba(41, 221, 224, 0.18)",
                  color: isActivated ? BRAND_COLORS.darkNavy : BRAND_COLORS.cyan,
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 22,
                  fontWeight: 700,
                  transform: `scale(${isActivated ? 1 + (1 - cardSpring) * 0.06 : 1})`,
                }}
              >
                {isActivated ? "✓ Active" : "Enable Motion"}
              </div>
              <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
                <ArabicText size={26} weight={700} color={BRAND_COLORS.offWhite} align="right">
                  تفعيل الحركة السينمائية
                </ArabicText>
                <ArabicText size={20} color={BRAND_COLORS.mutedGray} align="right">
                  انتقالات سلسة وتأثيرات عمق متوازنة
                </ArabicText>
              </div>
            </div>

            {/* Lower preview block revealed on scroll */}
            <div
              style={{
                padding: "22px 26px",
                borderRadius: 18,
                backgroundColor: "rgba(11, 16, 32, 0.72)",
                border: "1px solid rgba(255, 173, 36, 0.25)",
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <span
                dir="ltr"
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 22,
                  color: BRAND_COLORS.orange,
                }}
              >
                Safe Zone OK
              </span>
              <ArabicText size={24} weight={600} color={BRAND_COLORS.offWhite} align="right">
                توافق كامل مع شاشات الهواتف
              </ArabicText>
            </div>
          </div>
        </BrowserWindow>

        {/* Smooth cursor gliding to the interactive button */}
        <AnimatedCursor
          waypoints={[
            { frame: 10, x: 700, y: 620 },
            { frame: 36, x: 380, y: 380 },
            { frame: 56, x: 185, y: 255 },
            { frame: 60, x: 185, y: 255, click: true },
            { frame: 82, x: 205, y: 245 },
          ]}
        />
      </div>
    </SafeCanvas>
  );
};

// ─── Scene 5: Animated Concept Diagram ───────────────────────────────────────

const ConceptDiagramScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const header = springEntrance(frame, fps, 2, "bottom", SPRING_SMOOTH, 18);

  return (
    <SafeCanvas accentGlow="center" ambientParticles>
      <div style={{ opacity: header.opacity, transform: header.transform }}>
        <ArabicText size={42} weight={700} color={BRAND_COLORS.offWhite} align="center">
          مخطط تدفق البيانات التفاعلي
        </ArabicText>
      </div>

      <ConceptDiagram
        width={900}
        height={640}
        flowPulse
        activeNodeTimeline={[
          { fromFrame: 15, nodeId: "input" },
          { fromFrame: 35, nodeId: "engine" },
          { fromFrame: 55, nodeId: "motion" },
          { fromFrame: 72, nodeId: "output" },
        ]}
        nodes={[
          {
            id: "input",
            label: "السيناريو",
            sublabel: "بيانات منظمة",
            accent: "muted",
            x: 50,
            y: 14,
          },
          {
            id: "engine",
            label: "محرك المشاهد",
            sublabel: "Composer",
            accent: "cyan",
            x: 24,
            y: 50,
          },
          {
            id: "motion",
            label: "طبقة الحركة",
            sublabel: "Springs & Depth",
            accent: "orange",
            x: 76,
            y: 50,
          },
          {
            id: "output",
            label: "فيديو احترافي",
            sublabel: "1080×1920 MP4",
            accent: "cyan",
            x: 50,
            y: 86,
          },
        ]}
        edges={[
          { from: "input", to: "engine", color: "cyan" },
          { from: "input", to: "motion", color: "orange" },
          { from: "engine", to: "output", color: "cyan" },
          { from: "motion", to: "output", color: "orange" },
        ]}
      />
    </SafeCanvas>
  );
};

// ─── Scene 6: Comparison Scene ───────────────────────────────────────────────

const ComparisonShowcaseScene: React.FC = () => (
  <SafeCanvas accentGlow="center" ambientParticles={false}>
    <ComparisonSplit
      title="الفرق في جودة الحركة"
      width={910}
      height={580}
      winnerSide="right"
      leftSide={{
        label: "الأسلوب السابق",
        accent: "muted",
        items: [
          "بطاقات ثابتة بعد الظهور",
          "انتقالات خطية مفاجئة",
          "غياب العمق والكاميرا",
        ],
      }}
      rightSide={{
        label: "الأسلوب المحدّث",
        accent: "cyan",
        items: [
          "تدفق مستمر وتفاصيل حية",
          "منحنيات حركة طبيعية",
          "توجيه بصري وعمق متدرج",
        ],
      }}
    />
  </SafeCanvas>
);

// ─── Main Visual-Only Composition ────────────────────────────────────────────

export const MotionQualityTest: React.FC = () => {
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.darkNavy }}>
      {/* 1. Animated Hook */}
      <Sequence from={S1_START} durationInFrames={S1_DUR}>
        <SceneTransition durationInFrames={S1_DUR} enterFrames={0} exitFrames={12} styleType="reveal">
          <AnimatedHookScene />
        </SceneTransition>
      </Sequence>

      {/* 2. Kinetic Arabic Typography */}
      <Sequence from={S2_START} durationInFrames={S2_DUR}>
        <SceneTransition durationInFrames={S2_DUR} enterFrames={12} exitFrames={12} styleType="zoom-fade">
          <KineticTypographyScene />
        </SceneTransition>
      </Sequence>

      {/* 3. Dynamic Code Scene */}
      <Sequence from={S3_START} durationInFrames={S3_DUR}>
        <SceneTransition durationInFrames={S3_DUR} enterFrames={12} exitFrames={12} styleType="slide-up">
          <DynamicCodeScene />
        </SceneTransition>
      </Sequence>

      {/* 4. Modern Browser / UI Scene */}
      <Sequence from={S4_START} durationInFrames={S4_DUR}>
        <SceneTransition durationInFrames={S4_DUR} enterFrames={12} exitFrames={12} styleType="zoom-fade">
          <BrowserInteractionScene />
        </SceneTransition>
      </Sequence>

      {/* 5. Animated Concept Diagram */}
      <Sequence from={S5_START} durationInFrames={S5_DUR}>
        <SceneTransition durationInFrames={S5_DUR} enterFrames={12} exitFrames={12} styleType="slide-up">
          <ConceptDiagramScene />
        </SceneTransition>
      </Sequence>

      {/* 6. Comparison Scene */}
      <Sequence from={S6_START} durationInFrames={S6_DUR}>
        <SceneTransition durationInFrames={S6_DUR} enterFrames={12} exitFrames={12} styleType="zoom-fade">
          <ComparisonShowcaseScene />
        </SceneTransition>
      </Sequence>

      {/* 7. Polished Outro */}
      <Sequence from={S7_START} durationInFrames={S7_DUR}>
        <SceneTransition durationInFrames={S7_DUR} enterFrames={12} exitFrames={0} styleType="reveal">
          <OutroCtaScene
            titleText="جاهزون للمرحلة القادمة"
            highlightTerms={["القادمة"]}
            subtitleText="اختبار بصري صامت · جودة الحركة أولاً"
            ctaHandle="@ArabicTechReels"
          />
        </SceneTransition>
      </Sequence>
    </AbsoluteFill>
  );
};
