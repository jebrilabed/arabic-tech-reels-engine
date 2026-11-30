import { SfxEvent, VoiceoverSegment } from "../config/audio";
import { SubtitleSegment } from "../components/typography/ReelSubtitles";
import { ReelScene, ReelScript, reelScriptSchema } from "../schemas/reelSchema";

// ─── Types ───────────────────────────────────────────────────────────────────

export interface SceneTimelineEntry {
  scene: ReelScene;
  index: number;
  globalStartFrame: number;
  globalEndFrame: number;
  transitionAfterFrames: number;
}

export interface ComputedTimeline {
  totalDurationInFrames: number;
  scenes: SceneTimelineEntry[];
  voiceoverSegments: VoiceoverSegment[];
  sfxEvents: SfxEvent[];
  subtitleSegments: SubtitleSegment[];
}

export interface ReelValidationResult {
  valid: boolean;
  errors: string[];
  warnings: string[];
  data?: ReelScript;
  timeline?: ComputedTimeline;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

function isValidAssetPath(src: string): boolean {
  const trimmed = src.trim();
  if (!trimmed) return false;
  // Allow https:// URLs or relative public/ paths without leading slash or ".."
  if (trimmed.startsWith("https://")) return true;
  if (trimmed.startsWith("/") || trimmed.includes("..")) return false;
  return /\.(mp3|wav|ogg|m4a|aac|png|jpg|jpeg|webp)$/i.test(trimmed);
}

// ─── Timeline Computation ────────────────────────────────────────────────────

export function computeReelTimeline(script: ReelScript): ComputedTimeline {
  const scenes: SceneTimelineEntry[] = [];
  const voiceoverSegments: VoiceoverSegment[] = [];
  const sfxEvents: SfxEvent[] = [];
  const subtitleSegments: SubtitleSegment[] = [];

  let cursor = 0;

  for (let i = 0; i < script.scenes.length; i++) {
    const scene = script.scenes[i];
    const hasNext = i < script.scenes.length - 1;
    const transitionDuration =
      hasNext && scene.transition && scene.transition.type !== "none"
        ? scene.transition.durationInFrames
        : 0;

    const globalStartFrame = cursor;
    const globalEndFrame = cursor + scene.durationInFrames;

    scenes.push({
      scene,
      index: i,
      globalStartFrame,
      globalEndFrame,
      transitionAfterFrames: transitionDuration,
    });

    // Synchronize voiceover segment to global timeline
    if (scene.voiceover) {
      voiceoverSegments.push({
        src: scene.voiceover.src,
        startFrame: globalStartFrame + scene.voiceover.startOffsetFrames,
        durationInFrames: scene.voiceover.durationInFrames,
        volume: scene.voiceover.volume,
      });
    }

    // Synchronize SFX events to global timeline
    if (scene.sfx) {
      for (const evt of scene.sfx) {
        sfxEvents.push({
          frame: globalStartFrame + evt.offsetFrame,
          type: evt.type,
          volume: evt.volume,
        });
      }
    }

    // Synchronize subtitle segment to global timeline
    if (scene.subtitle) {
      const startOffset = scene.subtitle.startOffsetFrames;
      const endOffset =
        scene.subtitle.endOffsetFrames ??
        Math.max(startOffset + 1, scene.durationInFrames - 5);

      subtitleSegments.push({
        text: scene.subtitle.text,
        startFrame: globalStartFrame + startOffset,
        endFrame: globalStartFrame + endOffset,
        words: scene.subtitle.words?.map((w) => ({
          text: w.text,
          startFrame: globalStartFrame + w.startFrame,
          endFrame: globalStartFrame + w.endFrame,
        })),
      });
    }

    // Advance cursor accounting for TransitionSeries overlap
    cursor += scene.durationInFrames - transitionDuration;
  }

  const totalDurationInFrames =
    scenes.length > 0
      ? scenes[scenes.length - 1].globalEndFrame
      : script.fps * 5;

  return {
    totalDurationInFrames,
    scenes,
    voiceoverSegments,
    sfxEvents,
    subtitleSegments,
  };
}

// ─── Full Validation ─────────────────────────────────────────────────────────

export function validateReelScript(input: unknown): ReelValidationResult {
  const parsed = reelScriptSchema.safeParse(input);

  if (!parsed.success) {
    const errors = parsed.error.issues.map(
      (issue) => `[Schema] ${issue.path.join(".") || "root"}: ${issue.message}`,
    );
    return { valid: false, errors, warnings: [] };
  }

  const script = parsed.data;
  const errors: string[] = [];
  const warnings: string[] = [];

  // 1. Validate background music asset path
  if (script.audio?.musicSrc && !isValidAssetPath(script.audio.musicSrc)) {
    errors.push(
      `[Asset] Invalid audio.musicSrc "${script.audio.musicSrc}". Expected a relative path under public/ (e.g. "audio/music.mp3") or https:// URL.`,
    );
  }

  // 2. Validate duplicate scene IDs
  const seenIds = new Set<string>();
  for (let i = 0; i < script.scenes.length; i++) {
    const scene = script.scenes[i];
    if (seenIds.has(scene.id)) {
      errors.push(`[Scene ${i}] Duplicate scene id "${scene.id}".`);
    }
    seenIds.add(scene.id);

    // 3. Validate transition overlap against adjacent scenes
    if (i < script.scenes.length - 1 && scene.transition && scene.transition.type !== "none") {
      const tDur = scene.transition.durationInFrames;
      const nextScene = script.scenes[i + 1];
      if (tDur >= scene.durationInFrames) {
        errors.push(
          `[Timing] Scene "${scene.id}" transition (${tDur}f) must be shorter than scene duration (${scene.durationInFrames}f).`,
        );
      }
      if (tDur >= nextScene.durationInFrames) {
        errors.push(
          `[Timing] Scene "${scene.id}" transition (${tDur}f) must be shorter than next scene "${nextScene.id}" duration (${nextScene.durationInFrames}f).`,
        );
      }
    }

    // 4. Validate voiceover asset path & timing
    if (scene.voiceover) {
      if (!isValidAssetPath(scene.voiceover.src)) {
        errors.push(
          `[Asset] Scene "${scene.id}" has invalid voiceover.src "${scene.voiceover.src}".`,
        );
      }
      if (scene.voiceover.startOffsetFrames >= scene.durationInFrames) {
        errors.push(
          `[Timing] Scene "${scene.id}" voiceover startOffsetFrames (${scene.voiceover.startOffsetFrames}) exceeds scene duration (${scene.durationInFrames}).`,
        );
      }
      const voDur = scene.voiceover.durationInFrames ?? 0;
      if (scene.voiceover.startOffsetFrames + voDur > scene.durationInFrames) {
        warnings.push(
          `[Timing] Scene "${scene.id}" voiceover extends beyond scene end (${scene.voiceover.startOffsetFrames + voDur} > ${scene.durationInFrames}).`,
        );
      }
    }

    // 5. Validate subtitle timing
    if (scene.subtitle) {
      const start = scene.subtitle.startOffsetFrames;
      const end = scene.subtitle.endOffsetFrames ?? scene.durationInFrames - 5;
      if (start >= end) {
        errors.push(
          `[Timing] Scene "${scene.id}" subtitle startOffsetFrames (${start}) must be less than endOffsetFrames (${end}).`,
        );
      }
      if (end > scene.durationInFrames) {
        warnings.push(
          `[Timing] Scene "${scene.id}" subtitle endOffsetFrames (${end}) exceeds scene duration (${scene.durationInFrames}).`,
        );
      }
    }

    // 6. Validate SFX timing
    if (scene.sfx) {
      for (const evt of scene.sfx) {
        if (evt.offsetFrame >= scene.durationInFrames) {
          warnings.push(
            `[Timing] Scene "${scene.id}" SFX "${evt.type}" at offset ${evt.offsetFrame}f is outside scene duration (${scene.durationInFrames}f).`,
          );
        }
      }
    }

    // 7. Validate node/edge integrity for diagrams & pipelines
    if (scene.type === "ai-pipeline" || scene.type === "concept-diagram") {
      const nodeIds = new Set(scene.nodes.map((n) => n.id));
      for (const edge of scene.edges ?? []) {
        if (!nodeIds.has(edge.from)) {
          errors.push(
            `[Config] Scene "${scene.id}" edge references missing source node "${edge.from}".`,
          );
        }
        if (!nodeIds.has(edge.to)) {
          errors.push(
            `[Config] Scene "${scene.id}" edge references missing target node "${edge.to}".`,
          );
        }
      }
    }
  }

  if (errors.length > 0) {
    return { valid: false, errors, warnings };
  }

  const timeline = computeReelTimeline(script);
  return { valid: true, errors, warnings, data: script, timeline };
}
