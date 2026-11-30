import React from "react";
import { Audio } from "@remotion/media";
import { staticFile, useCurrentFrame } from "remotion";
import { SFX_URLS, SfxType } from "../../config/audio";
import { DEFAULT_AUDIO_CONFIG } from "../../config/audio";

export type SfxTriggerProps = {
  /** Frame at which the SFX fires */
  readonly atFrame: number;
  readonly type: SfxType;
  /** How many frames the SFX clip plays before being cut (default 54 ≈ 1.8s @30fps) */
  readonly maxFrames?: number;
  readonly volume?: number;
  readonly muted?: boolean;
};

/**
 * Inline single-event SFX trigger.
 * Place it anywhere in the JSX tree at the exact frame of a visual event.
 * Prefer AudioLayer.sfxEvents for bulk SFX management.
 */
export const SfxTrigger: React.FC<SfxTriggerProps> = ({
  atFrame,
  type,
  maxFrames = 54,
  volume = DEFAULT_AUDIO_CONFIG.sfxVolume,
  muted = false,
}) => {
  const frame = useCurrentFrame();

  if (muted || frame < atFrame || frame > atFrame + maxFrames) {
    return null;
  }

  const sfxPath = SFX_URLS[type];
  const sfxSrc = sfxPath.startsWith("http") ? sfxPath : staticFile(sfxPath);

  return (
    <Audio
      name={`SFX:${type}@${atFrame}`}
      src={sfxSrc}
      from={atFrame}
      durationInFrames={maxFrames}
      volume={volume}
    />
  );
};
