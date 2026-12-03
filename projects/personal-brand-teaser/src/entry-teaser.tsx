import React from "react";
import { Composition, registerRoot } from "remotion";
import { PersonalBrandTeaser } from "./PersonalBrandTeaser";

const PersonalBrandTeaserRoot: React.FC = () => (
  <Composition
    id="PersonalBrandTeaser"
    component={PersonalBrandTeaser}
    durationInFrames={450}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(PersonalBrandTeaserRoot);
