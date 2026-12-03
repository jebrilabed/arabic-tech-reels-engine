import React from "react";
import {
  AbsoluteFill,
  Audio,
  CalculateMetadataFunction,
  OffthreadVideo,
  Sequence,
  interpolate,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS, REEL_SAFE_ZONE } from "../config/brand";
import { ReelBackground } from "../components/branding/ReelBackground";
import { AdvancedTechGraphic, AdvancedGraphicType } from "../components/video/AdvancedTechGraphics";
import {
  automatedReelPropsSchema,
  AutomatedReelProps,
  ScenePlanScene,
} from "../schemas/videoProjectSchema";

export const calculateAutomatedReelMetadata: CalculateMetadataFunction<AutomatedReelProps> = ({ props }) => ({
  durationInFrames: props.scenePlan.durationInFrames,
  fps: props.scenePlan.fps,
  width: 1080,
  height: 1920,
});

const SceneArt: React.FC<{ scene: ScenePlanScene; transcript: AutomatedReelProps["transcript"]; durationInFrames: number }> = ({ scene, transcript, durationInFrames }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const fadeIn = interpolate(frame, [0, 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const fadeOut = interpolate(frame, [Math.max(0, durationInFrames - 10), durationInFrames], [1, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const opacity = Math.min(fadeIn, fadeOut);
  const rise = interpolate(frame, [0, 12], [28, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const scanY = 20 + ((frame % Math.max(1, fps * 3)) / Math.max(1, fps * 3)) * 60;
  const numeric = scene.spokenText.match(/\d[\d,.]*/)?.[0];
  const emphasis = scene.visual.emphasis[0] ?? "";
  const transcriptWords = transcript.segments.flatMap((segment) => segment.words);
  const wordTimes = scene.transcriptWordIds.map((id) => transcriptWords.find((word) => word.id === id));
  const textTokens = scene.spokenText.trim().split(/\s+/u);
  const hasWordTimings = textTokens.length > 0 && textTokens.length === wordTimes.length && wordTimes.every(Boolean);

  return (
    <div
      style={{
        position: "absolute",
        top: REEL_SAFE_ZONE.top + 80,
        bottom: REEL_SAFE_ZONE.bottom + 170,
        left: REEL_SAFE_ZONE.horizontal,
        right: REEL_SAFE_ZONE.horizontal,
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        alignItems: "center",
        gap: 42,
        opacity,
        transform: `translateY(${rise}px)`,
      }}
    >
      {scene.visual.type === "documents" && <DocumentGrid scanY={scanY} emphasis={numeric} />}
      {scene.visual.type === "search" && <SearchMark />}
      {scene.visual.type === "keyword" && emphasis && <KeywordMark text={emphasis} />}
      {scene.visual.type === "hook" && <HookMark />}
      {scene.storyBeat === "question" && <QuestionMark />}
      {scene.visual.type === "number" && numeric && <NumberMark value={numeric} />}
      {["process", "comparison", "code", "network", "database", "dataflow"].includes(scene.visual.type) && <AdvancedTechGraphic scene={scene} type={scene.visual.type as AdvancedGraphicType} />}
      <div
        dir="rtl"
        lang="ar"
        style={{
          width: "100%",
          color: BRAND_COLORS.offWhite,
          fontFamily: "'Segoe UI', Arial, sans-serif",
          fontSize: scene.storyBeat === "hook" ? 72 : 66,
          lineHeight: 1.42,
          fontWeight: 700,
          textAlign: "center",
          unicodeBidi: "plaintext",
          textWrap: "balance",
          textShadow: "0 8px 30px rgba(0,0,0,0.34)",
        }}
      >
        {hasWordTimings ? textTokens.map((word, index) => {
          const timing = wordTimes[index];
          const startFrame = Math.floor((timing!.startSec * fps) - scene.startFrame!);
          const endFrame = Math.ceil((timing!.endSec * fps) - scene.startFrame!);
          const revealed = frame >= startFrame;
          const active = revealed && frame < endFrame;
          return (
            <React.Fragment key={timing!.id + "-" + index}>
              <span style={{ opacity: revealed ? 1 : 0.14, color: active ? BRAND_COLORS.cyan : BRAND_COLORS.offWhite }}>{word}</span>
              {index < textTokens.length - 1 ? " " : ""}
            </React.Fragment>
          );
        }) : scene.spokenText}
      </div>
      <div style={{ width: 230, height: 4, borderRadius: 10, background: `linear-gradient(90deg, transparent, ${BRAND_COLORS.cyan}, ${BRAND_COLORS.orange}, transparent)` }} />
    </div>
  );
};

const DocumentGrid: React.FC<{ scanY: number; emphasis?: string }> = ({ scanY, emphasis }) => (
  <div style={{ position: "relative", width: 620, height: 305, display: "grid", gridTemplateColumns: "repeat(6, 1fr)", gap: 15, opacity: 0.92 }}>
    {Array.from({ length: 18 }, (_, index) => (
      <div key={index} style={{ border: `1px solid ${index % 5 === 0 ? BRAND_COLORS.orange : "rgba(41,221,224,.45)"}`, background: "rgba(7,14,33,.82)", borderRadius: 12, padding: "18px 14px", boxShadow: "0 0 18px rgba(41,221,224,.06)" }}>
        <div style={{ width: 24, height: 30, border: `2px solid ${index % 5 === 0 ? BRAND_COLORS.orange : BRAND_COLORS.cyan}`, borderRadius: 4, opacity: 0.8, marginBottom: 14 }} />
        <div style={{ height: 5, borderRadius: 4, background: "rgba(244,244,248,.42)", marginBottom: 7 }} />
        <div style={{ width: "70%", height: 5, borderRadius: 4, background: "rgba(146,153,170,.35)" }} />
      </div>
    ))}
    <div style={{ position: "absolute", left: -10, right: -10, top: `${scanY}%`, height: 2, background: BRAND_COLORS.cyan, boxShadow: `0 0 24px ${BRAND_COLORS.cyan}`, opacity: 0.78 }} />
    {emphasis && <div style={{ position: "absolute", inset: 0, display: "flex", justifyContent: "center", alignItems: "center", background: "radial-gradient(ellipse, rgba(11,16,32,.9), rgba(11,16,32,.18) 74%, transparent)" }}><NumberMark value={emphasis} /></div>}
  </div>
);

const SearchMark: React.FC = () => (
  <div style={{ width: 250, height: 250, position: "relative", border: `5px solid ${BRAND_COLORS.cyan}`, borderRadius: "50%", boxShadow: `0 0 56px rgba(41,221,224,.24), inset 0 0 45px rgba(41,221,224,.1)` }}>
    <div style={{ position: "absolute", width: 90, height: 16, borderRadius: 20, background: BRAND_COLORS.cyan, right: -62, bottom: 6, transform: "rotate(48deg)", boxShadow: `0 0 26px ${BRAND_COLORS.cyan}` }} />
    <div style={{ position: "absolute", inset: 48, border: "1px solid rgba(41,221,224,.32)", borderRadius: "50%" }} />
  </div>
);

const QuestionMark: React.FC = () => (
  <div style={{ fontFamily: "'Segoe UI', Arial, sans-serif", fontSize: 160, lineHeight: 1, fontWeight: 300, color: BRAND_COLORS.cyan, textShadow: `0 0 42px rgba(41,221,224,.28)` }}>؟</div>
);

const HookMark: React.FC = () => (
  <div style={{ width: 132, height: 132, border: `3px solid ${BRAND_COLORS.cyan}`, borderRadius: "50%", boxShadow: `0 0 48px rgba(41,221,224,.2), inset 0 0 32px rgba(41,221,224,.1)`, position: "relative" }}>
    <div style={{ position: "absolute", inset: 20, border: "1px solid rgba(41,221,224,.46)", borderRadius: "50%" }} />
    <div style={{ position: "absolute", width: 10, height: 10, borderRadius: "50%", background: BRAND_COLORS.orange, top: 4, right: 24, boxShadow: `0 0 18px ${BRAND_COLORS.orange}` }} />
  </div>
);

const NumberMark: React.FC<{ value: string }> = ({ value }) => (
  <div style={{ position: "relative", color: BRAND_COLORS.orange, fontFamily: "'Segoe UI', Arial, sans-serif", fontSize: 150, lineHeight: 1, fontWeight: 800, textShadow: "0 10px 48px rgba(255,173,36,.26)" }}>
    {value}
    <div style={{ position: "absolute", inset: -16, border: "1px solid rgba(255,173,36,.35)", borderRadius: 28, transform: "rotate(-4deg)" }} />
  </div>
);

const KeywordMark: React.FC<{ text: string }> = ({ text }) => (
  <div dir="auto" style={{ color: BRAND_COLORS.cyan, fontFamily: "'Segoe UI', Arial, sans-serif", fontSize: 112, lineHeight: 1.1, fontWeight: 800, letterSpacing: 1, textShadow: `0 0 54px rgba(41,221,224,.35)` }}>{text}</div>
);

const SubtitleTrack: React.FC<{ transcript: AutomatedReelProps["transcript"]; fps: number; wordsPerCaption: number }> = ({ transcript, fps, wordsPerCaption }) => {
  const frame = useCurrentFrame();
  const words = transcript.segments.flatMap((segment) => segment.words);
  const cues = words.length > 0
    ? Array.from({ length: Math.ceil(words.length / wordsPerCaption) }, (_, index) => words.slice(index * wordsPerCaption, (index + 1) * wordsPerCaption))
      .map((group) => ({
        startFrame: Math.floor(group[0].startSec * fps),
        endFrame: Math.ceil(group[group.length - 1].endSec * fps),
        words: group.map((word) => ({ ...word, startFrame: Math.floor(word.startSec * fps), endFrame: Math.ceil(word.endSec * fps) })),
        text: group.map((word) => word.text).join(" "),
      }))
    : transcript.segments.map((segment) => ({
      startFrame: Math.floor(segment.startSec * fps),
      endFrame: Math.ceil(segment.endSec * fps),
      words: [],
      text: segment.text,
    }));
  const active = cues.find((cue) => frame >= cue.startFrame && frame < cue.endFrame);
  if (!active) return null;
  const activeWord = active.words.find((word) => frame >= word.startFrame && frame < word.endFrame)?.id;

  return (
    <div
      dir="rtl"
      lang="ar"
      style={{
        position: "absolute",
        left: REEL_SAFE_ZONE.horizontal,
        right: REEL_SAFE_ZONE.horizontal,
        bottom: REEL_SAFE_ZONE.bottom + 26,
        padding: "22px 28px",
        borderRadius: 22,
        background: "rgba(7,11,25,.83)",
        border: "1px solid rgba(41,221,224,.28)",
        color: BRAND_COLORS.offWhite,
        fontFamily: "'Segoe UI', Arial, sans-serif",
        fontSize: 40,
        lineHeight: 1.45,
        textAlign: "center",
        direction: "rtl",
        unicodeBidi: "plaintext",
        boxShadow: "0 12px 38px rgba(0,0,0,.28)",
      }}
    >
      {active.words.length > 0 ? active.words.map((word, index) => (
        <React.Fragment key={word.id}>
          <span style={{ color: word.id === activeWord ? BRAND_COLORS.cyan : BRAND_COLORS.offWhite }}>{word.text}</span>
          {index < active.words.length - 1 ? " " : ""}
        </React.Fragment>
      )) : active.text}
    </div>
  );
};

export const AutomatedReel: React.FC<AutomatedReelProps> = ({
  scenePlan,
  transcript,
  voiceoverSrc,
  musicSrc,
  musicVolume = 0.14,
  duckedMusicVolume = 0.035,
  wordsPerCaption = 5,
  hyperFramesOverlaySrc,
  includeAudio = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const voiceActive = transcript.segments.some((segment) => frame >= segment.startSec * fps && frame < segment.endSec * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.darkNavy, overflow: "hidden" }}>
      <ReelBackground showGrid accentGlow="center" subtleZoom floatingGlow ambientParticles />
      {scenePlan.scenes.map((scene) => {
        if (scene.startFrame === null || scene.endFrame === null || scene.endFrame <= scene.startFrame) return null;
        return (
          <Sequence key={scene.id} from={scene.startFrame} durationInFrames={scene.endFrame - scene.startFrame} name={scene.id}>
            <SceneArt scene={scene} transcript={transcript} durationInFrames={scene.endFrame - scene.startFrame} />
          </Sequence>
        );
      })}
      <SubtitleTrack transcript={transcript} fps={fps} wordsPerCaption={wordsPerCaption} />
      {includeAudio && voiceoverSrc && <Audio src={staticFile(voiceoverSrc)} volume={0.96} />}
      {includeAudio && musicSrc && <Audio src={staticFile(musicSrc)} loop volume={voiceActive ? duckedMusicVolume : musicVolume} />}
      {hyperFramesOverlaySrc && (
        <OffthreadVideo
          src={staticFile(hyperFramesOverlaySrc)}
          transparent
          muted
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "contain", pointerEvents: "none" }}
        />
      )}
    </AbsoluteFill>
  );
};

export const automatedReelPropsValidation = automatedReelPropsSchema;
