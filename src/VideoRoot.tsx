/* eslint-disable @remotion/non-pure-animation -- Composition defaults are data; scene animation uses useCurrentFrame(). */
import React from "react";
import { Composition } from "remotion";
import { AutomatedReel, calculateAutomatedReelMetadata, automatedReelPropsValidation } from "./compositions/AutomatedReel";
import { REEL_SPEC } from "./config/brand";
import { AutomatedReelProps } from "./schemas/videoProjectSchema";

const previewProps: AutomatedReelProps = {
  scenePlan: {
    schemaVersion: 1,
    projectId: "preview",
    title: "معاينة الريل",
    fps: REEL_SPEC.fps,
    durationInFrames: 150,
    status: "approved",
    reviewRequired: false,
    alignment: { scriptWordCount: 4, transcriptWordCount: 4, wordErrorRate: 0, matchedWordCount: 4, threshold: 0.2, timingSource: "whisper-dtw-estimated", warnings: [] },
    scenes: [{ id: "scene-preview", title: "معاينة", spokenText: "معاينة الريل", startFrame: 0, endFrame: 150, transcriptWordIds: [], storyBeat: "hook", visual: { type: "hook", purpose: "Arabic title preview", emphasis: [] }, transition: "fade", notes: [] }],
    generatedAt: "2026-01-01T00:00:00.000Z",
    director: { provider: "local", model: null, transcriptSentExternally: false },
  },
  transcript: { schemaVersion: 1, text: "", language: "ar", task: "transcribe", source: { engine: "openai-whisper-local", model: "small", wordTiming: "whisper-dtw-estimated", translated: false, recordingSha256: "0000000000000000000000000000000000000000000000000000000000000000" }, segments: [] },
  wordsPerCaption: 5,
  musicVolume: 0.14,
  duckedMusicVolume: 0.035,
  includeAudio: false,
};

export const VideoRoot: React.FC = () => (
  <Composition
    id="AutomatedReel"
    component={AutomatedReel}
    schema={automatedReelPropsValidation}
    calculateMetadata={calculateAutomatedReelMetadata}
    durationInFrames={REEL_SPEC.fps * 5}
    fps={REEL_SPEC.fps}
    width={REEL_SPEC.width}
    height={REEL_SPEC.height}
    defaultProps={previewProps}
  />
);

