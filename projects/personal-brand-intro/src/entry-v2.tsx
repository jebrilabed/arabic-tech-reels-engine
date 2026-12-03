import React from "react";
import { Composition, registerRoot } from "remotion";
import { JebrilPersonalBrandIntroV2 } from "./JebrilPersonalBrandIntroV2";

const PersonalBrandV2Root: React.FC = () => (
  <Composition
    id="JebrilPersonalBrandIntroV2"
    component={JebrilPersonalBrandIntroV2}
    durationInFrames={450}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(PersonalBrandV2Root);
