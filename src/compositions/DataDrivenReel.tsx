import React from "react";
import { CalculateMetadataFunction } from "remotion";
import { z } from "zod";
import { ReelComposer } from "../components/composer/ReelComposer";
import { reelScriptSchema } from "../schemas/reelSchema";
import { computeReelTimeline } from "../utils/reelValidator";

export const dataDrivenReelPropsSchema = z.object({
  script: reelScriptSchema,
});

export type DataDrivenReelProps = z.infer<typeof dataDrivenReelPropsSchema>;

/**
 * Dynamically computes Remotion composition duration, FPS, and dimensions
 * directly from the supplied ReelScript.
 */
export const calculateReelMetadata: CalculateMetadataFunction<
  DataDrivenReelProps
> = ({ props }) => {
  const timeline = computeReelTimeline(props.script);
  return {
    durationInFrames: timeline.totalDurationInFrames,
    fps: props.script.fps,
    width: props.script.width,
    height: props.script.height,
  };
};

export const DataDrivenReel: React.FC<DataDrivenReelProps> = ({ script }) => {
  return <ReelComposer script={script} />;
};
