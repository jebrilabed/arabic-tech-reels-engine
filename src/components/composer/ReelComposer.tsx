import React from "react";
import { AbsoluteFill } from "remotion";
import {
  TransitionSeries,
  linearTiming,
  springTiming,
} from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { wipe } from "@remotion/transitions/wipe";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { ReelScene, ReelScript } from "../../schemas/reelSchema";
import { validateReelScript } from "../../utils/reelValidator";
import { AudioLayer } from "../audio/AudioLayer";
import { ReelBackground } from "../branding/ReelBackground";
import { BrandCharacter } from "../character/BrandCharacter";
import { AiWorkflowPipeline } from "../scenes/AiWorkflowPipeline";
import { AnimatedCursor } from "../scenes/AnimatedCursor";
import { AppMockupFrame } from "../scenes/AppMockupFrame";
import { BrowserWindow } from "../scenes/BrowserWindow";
import { CodeBlock } from "../scenes/CodeBlock";
import { ComparisonSplit } from "../scenes/ComparisonSplit";
import { ConceptDiagram } from "../scenes/ConceptDiagram";
import { HookScene } from "../scenes/HookScene";
import { OutroCtaScene } from "../scenes/OutroCtaScene";
import { StatCounterCard } from "../scenes/StatCounterCard";
import { StepListCard } from "../scenes/StepListCard";
import { TerminalWindow } from "../scenes/TerminalWindow";
import { KineticTitle } from "../typography/KineticTitle";
import { ReelSubtitles } from "../typography/ReelSubtitles";

export interface ReelComposerProps {
  readonly script: ReelScript;
}

// ─── Scene Renderer (dispatches to existing Milestone 2–5 components) ────────

const SceneContent: React.FC<{ scene: ReelScene }> = ({ scene }) => {
  const showGrid = scene.background?.showGrid ?? true;
  const accentGlow = scene.background?.accentGlow ?? "center";

  switch (scene.type) {
    case "hook":
      return (
        <HookScene
          badgeText={scene.badgeText}
          titleText={scene.titleText}
          highlightTerms={scene.highlightTerms}
          subtitleText={scene.subtitleText}
          characterHeight={scene.characterHeight}
        />
      );

    case "outro":
      return (
        <OutroCtaScene
          titleText={scene.titleText}
          highlightTerms={scene.highlightTerms}
          subtitleText={scene.subtitleText}
          ctaHandle={scene.ctaHandle}
        />
      );

    case "code":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            {scene.heading && (
              <KineticTitle
                text={scene.heading}
                size={52}
                highlightTerms={["RAG", "TypeScript", "API", "AI", "React", "Next.js"]}
                highlightColor="cyan"
              />
            )}
            <CodeBlock
              code={scene.code}
              language={scene.language}
              fileName={scene.fileName}
              startRevealFrame={scene.startRevealFrame}
              framesPerLine={scene.framesPerLine}
              activeLine={scene.activeLine}
              fontSize={Math.max(scene.fontSize, 24)}
              width={920}
              showLineNumbers={scene.showLineNumbers}
            />
          </div>
        </AbsoluteFill>
      );

    case "terminal":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            {scene.heading && (
              <KineticTitle
                text={scene.heading}
                size={52}
                highlightTerms={["RAG", "TypeScript", "API", "AI", "React", "Next.js"]}
                highlightColor="orange"
              />
            )}
            <TerminalWindow
              prompt={scene.prompt}
              title={scene.title}
              commands={scene.commands}
              fontSize={Math.max(scene.fontSize, 24)}
              width={920}
              showCursor={scene.showCursor}
            />
          </div>
        </AbsoluteFill>
      );

    case "ai-pipeline":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            {scene.heading && (
              <KineticTitle
                text={scene.heading}
                size={56}
                highlightTerms={scene.highlightTerms}
                highlightColor="cyan"
              />
            )}
            <AiWorkflowPipeline
              width={920}
              height={scene.height}
              nodeStaggerFrames={scene.nodeStaggerFrames}
              particlesPerEdge={scene.particlesPerEdge}
              nodes={scene.nodes}
              edges={scene.edges}
            />
          </div>
        </AbsoluteFill>
      );

    case "browser":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 28,
            }}
          >
            {scene.heading && (
              <KineticTitle
                text={scene.heading}
                size={50}
                highlightTerms={scene.highlightTerms}
                highlightColor={scene.accentColor}
              />
            )}
            <div style={{ position: "relative" }}>
              <BrowserWindow
                url={scene.url}
                title={scene.browserTitle}
                width={920}
                height={880}
                accentColor={
                  scene.accentColor === "orange"
                    ? BRAND_COLORS.orange
                    : BRAND_COLORS.cyan
                }
              >
                {scene.mockup ? (
                  <div
                    style={{
                      width: "100%",
                      height: "100%",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "center",
                    }}
                  >
                    <AppMockupFrame
                      appName={scene.mockup.appName}
                      badgeText={scene.mockup.badgeText}
                      variant={scene.mockup.variant}
                      accentColor={
                        scene.accentColor === "orange"
                          ? BRAND_COLORS.orange
                          : BRAND_COLORS.cyan
                      }
                      width={scene.mockup.variant === "mobile" ? 420 : 820}
                      height={scene.mockup.variant === "mobile" ? 700 : 580}
                    />
                  </div>
                ) : undefined}
              </BrowserWindow>
              {scene.cursorWaypoints && scene.cursorWaypoints.length > 0 && (
                <AnimatedCursor
                  waypoints={scene.cursorWaypoints}
                  accentColor={
                    scene.accentColor === "orange"
                      ? BRAND_COLORS.orange
                      : BRAND_COLORS.cyan
                  }
                />
              )}
            </div>
          </div>
        </AbsoluteFill>
      );

    case "comparison":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <ComparisonSplit
              title={scene.title}
              leftSide={scene.leftSide}
              rightSide={scene.rightSide}
              layout={scene.layout}
              width={920}
            />
          </div>
        </AbsoluteFill>
      );

    case "steps":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <StepListCard
              heading={scene.heading}
              steps={scene.steps}
              accentColor={scene.accentColor}
              staggerFrames={scene.staggerFrames}
              width={920}
            />
          </div>
        </AbsoluteFill>
      );

    case "stats":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            {scene.heading && (
              <KineticTitle
                text={scene.heading}
                size={60}
                highlightTerms={scene.highlightTerms}
                highlightColor="orange"
              />
            )}
            <StatCounterCard width={920} stats={scene.stats} />
          </div>
          {scene.showCharacterBadge && (
            <div
              style={{
                position: "absolute",
                bottom: REEL_SAFE_ZONE.bottom + 160,
                right: REEL_SAFE_ZONE.horizontal + 20,
              }}
            >
              <BrandCharacter
                framing="badge"
                height={160}
                glow
                animate={false}
              />
            </div>
          )}
        </AbsoluteFill>
      );

    case "concept-diagram":
      return (
        <AbsoluteFill>
          <ReelBackground showGrid={showGrid} accentGlow={accentGlow} />
          <div
            style={{
              position: "absolute",
              top: REEL_SAFE_ZONE.top,
              bottom: REEL_SAFE_ZONE.bottom + 140,
              left: REEL_SAFE_ZONE.horizontal,
              right: REEL_SAFE_ZONE.horizontal,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 32,
            }}
          >
            {scene.heading && (
              <KineticTitle
                text={scene.heading}
                size={54}
                highlightTerms={scene.highlightTerms}
                highlightColor="cyan"
              />
            )}
            <ConceptDiagram
              nodes={scene.nodes}
              edges={scene.edges}
              width={920}
              height={scene.height}
            />
          </div>
        </AbsoluteFill>
      );
  }
};

// ─── Transition Builder ──────────────────────────────────────────────────────

function renderTransition(scene: ReelScene, key: string) {
  const cfg = scene.transition;
  if (!cfg || cfg.type === "none" || cfg.durationInFrames <= 0) {
    return null;
  }

  const dur = cfg.durationInFrames;

  if (cfg.type === "fade") {
    return (
      <TransitionSeries.Transition
        key={key}
        presentation={fade()}
        timing={linearTiming({ durationInFrames: dur })}
      />
    );
  }

  if (cfg.type === "wipe") {
    return (
      <TransitionSeries.Transition
        key={key}
        presentation={wipe({
          direction: cfg.direction ?? "from-bottom-left",
        })}
        timing={springTiming({ config: { damping: 200 }, durationInFrames: dur })}
      />
    );
  }

  const slideDir =
    cfg.direction === "from-bottom-left"
      ? "from-left"
      : (cfg.direction ?? "from-right");

  return (
    <TransitionSeries.Transition
      key={key}
      presentation={slide({ direction: slideDir })}
      timing={springTiming({ config: { damping: 200 }, durationInFrames: dur })}
    />
  );
}

// ─── Main Composer ───────────────────────────────────────────────────────────

export const ReelComposer: React.FC<ReelComposerProps> = ({ script }) => {
  const validation = validateReelScript(script);

  if (!validation.valid || !validation.data || !validation.timeline) {
    return (
      <AbsoluteFill
        style={{
          backgroundColor: BRAND_COLORS.darkNavy,
          color: BRAND_COLORS.offWhite,
          fontFamily: BRAND_FONTS.code,
          padding: 64,
          display: "flex",
          flexDirection: "column",
          justifyContent: "center",
          gap: 20,
          direction: "ltr",
        }}
      >
        <div
          style={{
            fontSize: 34,
            fontWeight: 700,
            color: "#FF5F56",
          }}
        >
          ReelScript Validation Failed
        </div>
        {validation.errors.map((err, idx) => (
          <div
            key={idx}
            style={{
              fontSize: 22,
              color: BRAND_COLORS.offWhite,
              background: "rgba(255, 95, 86, 0.12)",
              borderLeft: "4px solid #FF5F56",
              padding: "14px 18px",
              borderRadius: 8,
            }}
          >
            {err}
          </div>
        ))}
      </AbsoluteFill>
    );
  }

  const validatedScript = validation.data;
  const { timeline } = validation;
  const audioCfg = validatedScript.audio;
  const subtitlesCfg = validatedScript.subtitles;

  return (
    <AbsoluteFill>
      {/* ── Synchronized Audio Layer ───────────────────────────────────────── */}
      <AudioLayer
        voiceoverSegments={timeline.voiceoverSegments}
        musicSrc={audioCfg?.musicSrc ?? null}
        musicVolume={audioCfg?.musicVolume}
        duckVolume={audioCfg?.duckVolume}
        duckFadeFrames={audioCfg?.duckFadeFrames}
        voiceoverVolume={audioCfg?.voiceoverVolume}
        sfxVolume={audioCfg?.sfxVolume}
        sfxEvents={timeline.sfxEvents}
        silent={audioCfg?.silent ?? false}
      />

      {/* ── Dynamic Scene Sequence ─────────────────────────────────────────── */}
      <TransitionSeries>
        {validatedScript.scenes.map((scene, index) => {
          const isLast = index === validatedScript.scenes.length - 1;
          const transitionNode = !isLast
            ? renderTransition(scene, `tr-${scene.id}`)
            : null;

          return (
            <React.Fragment key={scene.id}>
              <TransitionSeries.Sequence
                durationInFrames={scene.durationInFrames}
                name={scene.id}
              >
                <SceneContent scene={scene} />
              </TransitionSeries.Sequence>
              {transitionNode}
            </React.Fragment>
          );
        })}
      </TransitionSeries>

      {/* ── Synchronized RTL Subtitles ─────────────────────────────────────── */}
      {subtitlesCfg?.enabled !== false &&
        timeline.subtitleSegments.length > 0 && (
          <ReelSubtitles
            segments={timeline.subtitleSegments}
            accentColor={subtitlesCfg?.accentColor ?? "cyan"}
            bottomOffset={subtitlesCfg?.bottomOffset}
          />
        )}
    </AbsoluteFill>
  );
};
