import React from "react";
import { Composition, registerRoot } from "remotion";
import { JebrilPersonalBrandIntroV4 } from "./JebrilPersonalBrandIntroV4";

const PersonalBrandV4Root: React.FC = () => (
  <Composition
    id="JebrilPersonalBrandIntroV4"
    component={JebrilPersonalBrandIntroV4}
    durationInFrames={330}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(PersonalBrandV4Root);
