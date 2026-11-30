/**
 * Audio system configuration for Arabic tech Reels production.
 * All volume values are 0.0–1.0.
 */

// ─── Voiceover ────────────────────────────────────────────────────────────────

export type VoiceoverSegment = {
  /** Path relative to public/ — use staticFile() at call site — OR a full https:// URL */
  readonly src: string;
  /** Frame at which this voiceover segment starts playing */
  readonly startFrame: number;
  /** Frames to play; omit to play to end of file */
  readonly durationInFrames?: number;
  /** Override volume for this segment (default: voiceoverVolume from AudioConfig) */
  readonly volume?: number;
};

// ─── SFX ──────────────────────────────────────────────────────────────────────

/**
 * Event types mapped to local studio-grade WAV files in public/audio/sfx/.
 * Includes both semantic sound-design types and backward-compatible aliases.
 */
export const SFX_URLS = {
  /** Soft cinematic whoosh for scene transitions & camera movement */
  whoosh: "audio/sfx/whoosh.wav",
  /** Crisp, subtle UI cursor click */
  click: "audio/sfx/click.wav",
  /** Soft digital pop for text, badge, and card reveals */
  pop: "audio/sfx/pop.wav",
  /** Soft two-note notification chime for success states */
  notify: "audio/sfx/notify.wav",
  /** Gentle muted keystroke for code & terminal reveals */
  type: "audio/sfx/type.wav",
  /** Digital data-flow pulse for animated diagram connections */
  dataflow: "audio/sfx/dataflow.wav",
  /** Short, warm low-mid impact for important title reveals */
  impact: "audio/sfx/impact.wav",
  /** Subtle cinematic riser for hook & outro */
  riser: "audio/sfx/riser.wav",
  // Backward-compatible aliases
  switch: "audio/sfx/click.wav",
  ding: "audio/sfx/notify.wav",
  pageTurn: "audio/sfx/whoosh.wav",
  whip: "audio/sfx/whoosh.wav",
} as const;

export type SfxType = keyof typeof SFX_URLS;

export type SfxEvent = {
  /** Frame at which the SFX fires */
  readonly frame: number;
  readonly type: SfxType;
  /** Volume override (default: sfxVolume from AudioConfig) */
  readonly volume?: number;
};

// ─── Master Audio Config ───────────────────────────────────────────────────────

export type AudioConfig = {
  /** Voiceover segments with frame-precise start times */
  readonly voiceoverSegments?: readonly VoiceoverSegment[];
  /** Path to royalty-free background music in public/audio/ (e.g. "audio/music.mp3") */
  readonly musicSrc?: string | null;
  /** Base background music volume (0–1, default 0.35) */
  readonly musicVolume?: number;
  /**
   * Ducked music volume during voiceover (0–1, default 0.07).
   * Fade in/out over duckFadeFrames on either side.
   */
  readonly duckVolume?: number;
  /** Frames over which music fades when ducking (default 15) */
  readonly duckFadeFrames?: number;
  /** Master voiceover volume (0–1, default 0.95) */
  readonly voiceoverVolume?: number;
  /** Master SFX volume (0–1, default 0.55) */
  readonly sfxVolume?: number;
  /** SFX events tied to visual frame events */
  readonly sfxEvents?: readonly SfxEvent[];
  /** Smooth music fade-in frames at start (default 20) */
  readonly musicFadeInFrames?: number;
  /** Smooth music fade-out frames at end (default 30) */
  readonly musicFadeOutFrames?: number;
  /** Apply subtle music ducking around key SFX events (impact, notify, click) */
  readonly duckOnSfx?: boolean;
  /** Mute all audio (silent export / visual-only render) */
  readonly silent?: boolean;
};

export const DEFAULT_AUDIO_CONFIG: Required<
  Omit<AudioConfig, "voiceoverSegments" | "musicSrc" | "sfxEvents">
> = {
  musicVolume: 0.35,
  duckVolume: 0.07,
  duckFadeFrames: 15,
  voiceoverVolume: 0.95,
  sfxVolume: 0.55,
  musicFadeInFrames: 20,
  musicFadeOutFrames: 30,
  duckOnSfx: false,
  silent: false,
};
