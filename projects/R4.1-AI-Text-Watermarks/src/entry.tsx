import React from "react";
import { Composition, registerRoot } from "remotion";
import { R41Reel } from "./R41Reel";
import {
  R41_DURATION_FRAMES,
  R41_FPS,
  R41_HEIGHT,
  R41_WIDTH,
} from "./timeline";
import "../../../src/config/fonts";

const R41Root: React.FC = () => (
  <Composition
    id="R41AiTextWatermarks"
    component={R41Reel}
    durationInFrames={R41_DURATION_FRAMES}
    fps={R41_FPS}
    width={R41_WIDTH}
    height={R41_HEIGHT}
  />
);

registerRoot(R41Root);
