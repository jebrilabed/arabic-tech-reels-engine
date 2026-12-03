import React from "react";
import { Composition, registerRoot } from "remotion";
import { JebrilPersonalBrandIntroV5 } from "./JebrilPersonalBrandIntroV5";

const PersonalBrandV5Root: React.FC = () => (
  <Composition
    id="JebrilPersonalBrandIntroV5"
    component={JebrilPersonalBrandIntroV5}
    durationInFrames={330}
    fps={30}
    width={1080}
    height={1920}
  />
);

registerRoot(PersonalBrandV5Root);
