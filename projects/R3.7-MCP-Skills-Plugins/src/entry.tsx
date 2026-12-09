import React from "react";
import { Composition, registerRoot } from "remotion";
import { R37Reel } from "./R37Reel";
import {
  R37_DURATION_FRAMES,
  R37_FPS,
  R37_HEIGHT,
  R37_WIDTH,
} from "./timeline";

const R37Root: React.FC = () => (
  <Composition
    id="R37McpSkillsPlugins"
    component={R37Reel}
    durationInFrames={R37_DURATION_FRAMES}
    fps={R37_FPS}
    width={R37_WIDTH}
    height={R37_HEIGHT}
  />
);

registerRoot(R37Root);
