import React from "react";
import { Composition, registerRoot } from "remotion";
import { R71Reel } from "./R71Reel";
import {
  R71_DURATION_FRAMES,
  R71_FPS,
  R71_HEIGHT,
  R71_WIDTH,
} from "./timeline";

const R71Root: React.FC = () => (
  <Composition
    id="R71ClaudeUsageLimits"
    component={R71Reel}
    durationInFrames={R71_DURATION_FRAMES}
    fps={R71_FPS}
    width={R71_WIDTH}
    height={R71_HEIGHT}
  />
);

registerRoot(R71Root);
