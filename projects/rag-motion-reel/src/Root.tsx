import React from "react";
import { Composition } from "remotion";
import { RagMotionReel, RAG_REEL_DURATION_FRAMES } from "./RagMotionReel";

export const Root: React.FC = () => (
  <Composition
    id="RagMotionReel"
    component={RagMotionReel}
    width={1080}
    height={1920}
    fps={30}
    durationInFrames={RAG_REEL_DURATION_FRAMES}
    defaultProps={{}}
  />
);
