import { Composition, Folder } from "remotion";
import { HelloWorld } from "./HelloWorld";
import { Logo } from "./HelloWorld/Logo";
import { Title } from "./HelloWorld/Title";
import {
  ArabicTechReel,
  arabicTechReelSchema,
} from "./compositions/ArabicTechReel";
import { Milestone2VisualTest } from "./compositions/Milestone2VisualTest";
import { WebsiteToolReviewSample } from "./compositions/WebsiteToolReviewSample";
import { EducationalConceptSample } from "./compositions/EducationalConceptSample";
import { AudioReelSample } from "./compositions/AudioReelSample";
import {
  DataDrivenReel,
  calculateReelMetadata,
  dataDrivenReelPropsSchema,
} from "./compositions/DataDrivenReel";
import { TechAiReelSample } from "./compositions/TechAiReelSample";
import {
  techAiZodReelScript,
  webToolsRaySoReelScript,
} from "./data/sampleReels";
import { productionReel60sScript } from "./data/productionReel60s";
import { REEL_SPEC } from "./config/brand";
import { QualityTestReel, QUALITY_TEST_DURATION } from "./compositions/QualityTestReel";
import {
  MotionQualityTest,
  MOTION_QUALITY_TEST_DURATION,
} from "./compositions/MotionQualityTest";
import { SoundDesignTest } from "./compositions/SoundDesignTest";
import { MusicDesignTest } from "./compositions/MusicDesignTest";
import { JebrilPersonalBrandIntro } from "../projects/personal-brand-intro/src/JebrilPersonalBrandIntro";
import { JebrilPersonalBrandIntro11s } from "../projects/personal-brand-intro/src/JebrilPersonalBrandIntro11s";
import { JebrilPersonalBrandIntroV2 } from "../projects/personal-brand-intro/src/JebrilPersonalBrandIntroV2";
import { JebrilPersonalBrandIntroV4 } from "../projects/personal-brand-intro/src/JebrilPersonalBrandIntroV4";
import { JebrilPersonalBrandIntroV5 } from "../projects/personal-brand-intro/src/JebrilPersonalBrandIntroV5";
import { PersonalBrandTeaser } from "../projects/personal-brand-teaser/src/PersonalBrandTeaser";
import { R37Reel } from "../projects/R3.7-MCP-Skills-Plugins/src/R37Reel";
import {
  R37_DURATION_FRAMES,
  R37_FPS,
  R37_HEIGHT,
  R37_WIDTH,
} from "../projects/R3.7-MCP-Skills-Plugins/src/timeline";
import { R71Reel } from "../projects/R7.1-Claude-Usage-Limits/src/R71Reel";
import {
  R71_DURATION_FRAMES,
  R71_FPS,
  R71_HEIGHT,
  R71_WIDTH,
} from "../projects/R7.1-Claude-Usage-Limits/src/timeline";

// Each <Composition> is an entry in the sidebar!

export const RemotionRoot: React.FC = () => {
  return (
    <>
      <Folder name="Elements">
        <Composition
          id="Logo"
          component={Logo}
          durationInFrames={150}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{ logoColor1: "#2aa8e0", logoColor2: "#0b84f3" }}
        />
        <Composition
          id="Title"
          component={Title}
          durationInFrames={115}
          fps={30}
          width={1920}
          height={1080}
          defaultProps={{
            titleText: "Welcome to Remotion",
            titleColor: "#000000",
          }}
        />
      </Folder>
      <Composition
        // You can take the "id" to render a video:
        // bunx remotion render HelloWorld
        id="HelloWorld"
        component={HelloWorld}
        durationInFrames={150}
        fps={30}
        width={1920}
        height={1080}
        // You can override these props for each render:
        // https://www.remotion.dev/docs/parametrized-rendering
        defaultProps={{
          titleText: "Welcome to Remotion",
          titleColor: "#000000",
        }}
      />

      <Composition
        id="ArabicTechReel"
        component={ArabicTechReel}
        schema={arabicTechReelSchema}
        durationInFrames={REEL_SPEC.durationInFrames}
        fps={REEL_SPEC.fps}
        width={REEL_SPEC.width}
        height={REEL_SPEC.height}
        defaultProps={{
          badgeText: "سلسلة الريلز التقنية",
          titleText: "كيف تبني نظام إنتاج فيديوهات تقنية",
          subtitleText:
            "اختبار الهوية البصرية، الخط العربي، وظهور الشخصية الرسمية على الخلفية الداكنة.",
        }}
      />
      <Folder name="Production">
        <Composition
          id="FullProductionReel60s"
          component={DataDrivenReel}
          schema={dataDrivenReelPropsSchema}
          calculateMetadata={calculateReelMetadata}
          durationInFrames={REEL_SPEC.durationInFrames}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
          defaultProps={{ script: productionReel60sScript }}
        />
        <Composition
          id="DataDrivenTechAiReel"
          component={DataDrivenReel}
          schema={dataDrivenReelPropsSchema}
          calculateMetadata={calculateReelMetadata}
          durationInFrames={REEL_SPEC.durationInFrames}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
          defaultProps={{ script: techAiZodReelScript }}
        />
        <Composition
          id="DataDrivenWebToolsReel"
          component={DataDrivenReel}
          schema={dataDrivenReelPropsSchema}
          calculateMetadata={calculateReelMetadata}
          durationInFrames={REEL_SPEC.durationInFrames}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
          defaultProps={{ script: webToolsRaySoReelScript }}
        />
      </Folder>
      <Folder name="Tests">
        <Composition
          id="Milestone2VisualTest"
          component={Milestone2VisualTest}
          durationInFrames={300}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="TechAiReelSample"
          component={TechAiReelSample}
          durationInFrames={390}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="AudioReelSample"
          component={AudioReelSample}
          durationInFrames={420}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="WebsiteToolReviewSample"
          component={WebsiteToolReviewSample}
          durationInFrames={352}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="EducationalConceptSample"
          component={EducationalConceptSample}
          durationInFrames={420}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="QualityTestReel"
          component={QualityTestReel}
          durationInFrames={QUALITY_TEST_DURATION}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="MotionQualityTest"
          component={MotionQualityTest}
          durationInFrames={MOTION_QUALITY_TEST_DURATION}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="SoundDesignTest"
          component={SoundDesignTest}
          durationInFrames={MOTION_QUALITY_TEST_DURATION}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
        <Composition
          id="MusicDesignTest"
          component={MusicDesignTest}
          durationInFrames={MOTION_QUALITY_TEST_DURATION}
          fps={REEL_SPEC.fps}
          width={REEL_SPEC.width}
          height={REEL_SPEC.height}
        />
      </Folder>
      <Folder name="Personal-Brand">
        <Composition
          id="R71ClaudeUsageLimits"
          component={R71Reel}
          durationInFrames={R71_DURATION_FRAMES}
          fps={R71_FPS}
          width={R71_WIDTH}
          height={R71_HEIGHT}
        />
        <Composition
          id="R37McpSkillsPlugins"
          component={R37Reel}
          durationInFrames={R37_DURATION_FRAMES}
          fps={R37_FPS}
          width={R37_WIDTH}
          height={R37_HEIGHT}
        />
        <Composition
          id="JebrilPersonalBrandIntro"
          component={JebrilPersonalBrandIntro}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JebrilPersonalBrandIntro11s"
          component={JebrilPersonalBrandIntro11s}
          durationInFrames={330}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JebrilPersonalBrandIntroV2"
          component={JebrilPersonalBrandIntroV2}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JebrilPersonalBrandIntroV4"
          component={JebrilPersonalBrandIntroV4}
          durationInFrames={330}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="JebrilPersonalBrandIntroV5"
          component={JebrilPersonalBrandIntroV5}
          durationInFrames={330}
          fps={30}
          width={1080}
          height={1920}
        />
        <Composition
          id="PersonalBrandTeaser"
          component={PersonalBrandTeaser}
          durationInFrames={450}
          fps={30}
          width={1080}
          height={1920}
        />
      </Folder>
    </>
  );
};
