import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Interactive,
  Sequence,
  Track,
  interpolate,
  interpolateColors,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const BRAND = {
  navy: "#0B1020",
  cyan: "#29DDE0",
  orange: "#FFAD24",
  offWhite: "#F4F4F8",
  gray: "#9299AA",
} as const;

const smooth = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

const quick = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

type KineticCharsProps = {
  readonly text: string;
  readonly delayFrame?: number;
  readonly staggerFrames?: number;
  readonly entranceFrames?: number;
};

const KineticChars: React.FC<KineticCharsProps> = ({
  text,
  delayFrame = 0,
  staggerFrames = 2,
  entranceFrames = 7,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const timingScale = fps / 30;

  return (
    <span aria-label={text} style={{ display: "inline-flex", whiteSpace: "pre" }}>
      {Array.from(text).map((character, index) => {
        const start = delayFrame + index * staggerFrames * timingScale;
        const end = start + entranceFrames * timingScale;
        const opacity = quick(frame, [start, end], [0, 1]);
        const y = smooth(frame, [start, end], [15, 0]);
        const scale = smooth(frame, [start, end], [0.92, 1]);

        return (
          <span
            key={`${character}-${index}`}
            style={{
              display: "inline-block",
              opacity,
              translate: `0px ${y}px`,
              scale,
            }}
          >
            {character === " " ? "\u00a0" : character}
          </span>
        );
      })}
    </span>
  );
};

const BlueprintGrid: React.FC<{ readonly opacity: number }> = ({ opacity }) => (
  <div
    aria-hidden="true"
    style={{
      position: "absolute",
      inset: 0,
      opacity,
      backgroundImage: `linear-gradient(${BRAND.cyan} 1px, transparent 1px), linear-gradient(90deg, ${BRAND.cyan} 1px, transparent 1px)`,
      backgroundSize: "96px 96px",
      maskImage:
        "linear-gradient(90deg, transparent 0%, black 18%, black 82%, transparent 100%)",
    }}
  />
);

const HelloScene: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = smooth(frame, [13, 28], [0, 100]);
  const lineWidth = smooth(frame, [26, 48], [0, 380]);
  const dotX = smooth(frame, [25, 49], [354, 730]);
  const lightOpacity = quick(frame, [19, 25], [0, 1]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, overflow: "hidden" }}>
      <BlueprintGrid opacity={quick(frame, [0, 10, 24], [0.12, 0.12, 0])} />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 82,
          right: 82,
          top: "50%",
          height: 1,
          backgroundColor: BRAND.cyan,
          opacity: quick(frame, [0, 12, 24], [0.16, 0.16, 0]),
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: BRAND.offWhite,
          opacity: lightOpacity,
          clipPath: `inset(0 ${100 - reveal}% 0 0)`,
        }}
      >
        <Interactive.Div
          name="HELLO"
          style={{
            position: "absolute",
            top: 812,
            left: 0,
            width: "100%",
            textAlign: "center",
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 108,
            lineHeight: 1,
            fontWeight: 700,
            letterSpacing: 1,
            color: BRAND.navy,
          }}
        >
          <KineticChars text="HELLO" delayFrame={20} staggerFrames={4} />
        </Interactive.Div>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 350,
            top: 940,
            width: lineWidth,
            height: 3,
            backgroundColor: BRAND.cyan,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: dotX,
            top: 932,
            width: 16,
            height: 16,
            borderRadius: "50%",
            backgroundColor: BRAND.orange,
            opacity: quick(frame, [25, 32, 49, 54], [0, 1, 1, 0]),
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

const Silhouette: React.FC = () => {
  const frame = useCurrentFrame();
  const scale = smooth(frame, [0, 12, 44], [0.67, 1, 0.42]);
  const x = smooth(frame, [0, 42], [15, -300]);
  const y = smooth(frame, [0, 42], [-10, 500]);
  const opacity = smooth(frame, [0, 8], [0, 1]);
  const imOpacity = quick(frame, [0, 10, 26, 31], [0, 1, 1, 0]);

  return (
    <div
      aria-hidden="true"
      style={{
        position: "absolute",
        left: 305,
        top: 345,
        width: 470,
        height: 1250,
        opacity,
        scale,
        translate: `${x}px ${y}px`,
        transformOrigin: "center top",
      }}
    >
      <div
        style={{
          position: "absolute",
          left: 166,
          top: 265,
          width: 138,
          height: 210,
          backgroundColor: BRAND.navy,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 78,
          top: 0,
          width: 314,
          height: 420,
          borderRadius: "48% 48% 43% 43%",
          backgroundColor: BRAND.navy,
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 14,
          top: 390,
          width: 442,
          height: 860,
          borderRadius: "47% 47% 0 0 / 27% 27% 0 0",
          backgroundColor: BRAND.navy,
        }}
      />
      <div
        style={{
          position: "absolute",
          top: 130,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.offWhite,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 52,
          fontWeight: 700,
          letterSpacing: 1,
          opacity: imOpacity,
        }}
      >
        I'M
      </div>
    </div>
  );
};

const IdentityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const ruleWidth = smooth(frame, [31, 55], [0, 445]);
  const titleOpacity = smooth(frame, [43, 52], [0, 1]);
  const endFade = quick(frame, [84, 90], [1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.offWhite, overflow: "hidden" }}>
      <Silhouette />
      <Interactive.Div
        name="JEBRIL AABED identity reveal"
        style={{
          position: "absolute",
          top: 690,
          left: 245,
          width: 795,
          textAlign: "center",
          color: BRAND.navy,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 76,
          lineHeight: 1,
          fontWeight: 700,
          letterSpacing: 3,
          opacity: endFade,
        }}
      >
        <KineticChars text="JEBRIL AABED" delayFrame={21} staggerFrames={2} />
      </Interactive.Div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 420,
          top: 795,
          width: ruleWidth,
          height: 3,
          backgroundColor: BRAND.cyan,
          opacity: endFade,
        }}
      />
      <Interactive.Div
        name="SOFTWARE ENGINEER identity title"
        style={{
          position: "absolute",
          top: 842,
          left: 245,
          width: 795,
          textAlign: "center",
          color: BRAND.gray,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 36,
          lineHeight: 1,
          fontWeight: 600,
          letterSpacing: 7,
          opacity: titleOpacity * endFade,
        }}
      >
        <KineticChars text="SOFTWARE ENGINEER" delayFrame={47} staggerFrames={1} />
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const EyeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const background = interpolateColors(frame, [0, 77, 90], [BRAND.navy, BRAND.navy, BRAND.offWhite]);
  const open = smooth(frame, [0, 16, 76, 90], [1.5, 38, 38, 0]);
  const zoom = smooth(frame, [0, 78], [1.02, 1.34]);
  const textFade = quick(frame, [0, 8, 76, 84], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: background, overflow: "hidden" }}>
      <BlueprintGrid opacity={quick(frame, [0, 10, 82, 90], [0.075, 0.045, 0.035, 0])} />
      <Interactive.Div
        name="Approved eye photograph"
        style={{
          position: "absolute",
          left: 0,
          top: 656,
          width: 1080,
          height: 608,
          overflow: "hidden",
          clipPath: `ellipse(52% ${open}% at 50% 50%)`,
        }}
      >
        <Img
          src={staticFile("projects/personal-brand-intro/references/jebril-eye.png")}
          alt="Jebril's original amber and olive eye photograph"
          style={{
            position: "absolute",
            width: 1080,
            height: 608,
            inset: 0,
            objectFit: "cover",
            scale: zoom,
          }}
        />
      </Interactive.Div>
      <Interactive.Div
        name="MERN STACK WEB DEVELOPER"
        style={{
          position: "absolute",
          top: 392,
          left: 40,
          width: 1000,
          textAlign: "center",
          color: BRAND.offWhite,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 43,
          lineHeight: 1,
          fontWeight: 700,
          letterSpacing: 1.6,
          opacity: textFade,
        }}
      >
        <KineticChars text="MERN STACK WEB DEVELOPER" delayFrame={10} staggerFrames={1} />
      </Interactive.Div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 462,
          top: 1328,
          width: 156,
          height: 3,
          backgroundColor: BRAND.cyan,
          opacity: textFade,
        }}
      />
      <Interactive.Div
        name="AI ENGINEER"
        style={{
          position: "absolute",
          top: 1371,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.cyan,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 48,
          lineHeight: 1,
          fontWeight: 600,
          letterSpacing: 8,
          opacity: textFade,
        }}
      >
        <KineticChars text="AI ENGINEER" delayFrame={34} staggerFrames={2} />
      </Interactive.Div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 1478,
          left: 0,
          width: "100%",
          color: BRAND.gray,
          textAlign: "center",
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 19,
          letterSpacing: 4,
          opacity: textFade,
        }}
      >
        SPECIALTIES
      </div>
    </AbsoluteFill>
  );
};

const PortraitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const revealRadius = smooth(frame, [0, 28, 102, 120], [0, 1300, 1300, 0]);
  const background = interpolateColors(frame, [0, 103, 120], [BRAND.offWhite, BRAND.offWhite, BRAND.navy]);
  const cameraScale = smooth(frame, [0, 34, 100], [1.1, 1.04, 1.02]);
  const cameraY = smooth(frame, [0, 100], [16, 0]);
  const overlayOpacity = quick(frame, [15, 26, 99, 108], [0, 1, 1, 0]);
  const finalFade = quick(frame, [105, 120], [1, 0]);
  const revealDot = quick(frame, [0, 1, 10], [0.65, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: background, overflow: "hidden" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 531,
          top: 911,
          width: 18,
          height: 18,
          borderRadius: "50%",
          backgroundColor: BRAND.cyan,
          scale: revealDot,
          opacity: quick(frame, [0, 2, 10], [0.65, 1, 0]),
        }}
      />
      <Interactive.Div
        name="Approved portrait reveal"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          clipPath: `circle(${revealRadius}px at 50% 48%)`,
        }}
      >
        <Img
          src={staticFile("projects/personal-brand-intro/references/jebril-portrait.png")}
          alt="Jebril's approved original portrait"
          style={{
            position: "absolute",
            width: 1080,
            height: 1920,
            inset: 0,
            objectFit: "cover",
            objectPosition: "center center",
            scale: cameraScale,
            translate: `0px ${cameraY}px`,
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 50,
            right: 50,
            bottom: 294,
            height: 1,
            backgroundColor: BRAND.cyan,
            opacity: overlayOpacity * 0.72,
          }}
        />
        <Interactive.Div
          name="JEBRIL AABED portrait title"
          style={{
            position: "absolute",
            left: 0,
            right: 0,
            bottom: 318,
            textAlign: "center",
            color: BRAND.offWhite,
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 42,
            lineHeight: 1,
            fontWeight: 700,
            letterSpacing: 3,
            opacity: overlayOpacity,
          }}
        >
          <KineticChars text="JEBRIL AABED" delayFrame={21} staggerFrames={1} />
        </Interactive.Div>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 48,
            right: 48,
            bottom: 253,
            textAlign: "center",
            color: BRAND.gray,
            fontFamily: "Arial, Helvetica, sans-serif",
            fontSize: 22,
            lineHeight: 1.2,
            fontWeight: 500,
            letterSpacing: 0.4,
            opacity: overlayOpacity,
          }}
        >
          React · Next.js · Node.js · Express · MongoDB · Python · FastAPI · RAG
        </div>
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            right: 80,
            top: 84,
            width: 15,
            height: 15,
            borderRadius: "50%",
            backgroundColor: BRAND.cyan,
            opacity: overlayOpacity * finalFade,
          }}
        />
      </Interactive.Div>
    </AbsoluteFill>
  );
};

const SignatureScene: React.FC = () => {
  const frame = useCurrentFrame();
  const ruleWidth = smooth(frame, [18, 45], [0, 450]);
  const fadeIn = smooth(frame, [0, 10], [0, 1]);
  const nameY = smooth(frame, [7, 38], [24, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, overflow: "hidden" }}>
      <BlueprintGrid opacity={0.045} />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 778,
          width: "100%",
          height: 1,
          backgroundColor: BRAND.gray,
          opacity: 0.12,
        }}
      />
      <Interactive.Div
        name="Final signature name"
        style={{
          position: "absolute",
          left: 0,
          top: 806 + nameY,
          width: "100%",
          textAlign: "center",
          color: BRAND.offWhite,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 82,
          lineHeight: 1,
          fontWeight: 700,
          letterSpacing: 4,
          opacity: fadeIn,
        }}
      >
        <KineticChars text="JEBRIL AABED" delayFrame={7} staggerFrames={2} />
      </Interactive.Div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 315,
          top: 923,
          width: ruleWidth,
          height: 3,
          backgroundColor: BRAND.cyan,
          opacity: fadeIn,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 315 + ruleWidth - 2,
          top: 918,
          width: 12,
          height: 12,
          borderRadius: "50%",
          backgroundColor: BRAND.orange,
          opacity: quick(frame, [34, 45], [0, 1]),
        }}
      />
      <Interactive.Div
        name="SOFTWARE ENGINEER final title"
        style={{
          position: "absolute",
          top: 966,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.cyan,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 36,
          lineHeight: 1,
          fontWeight: 600,
          letterSpacing: 8,
        }}
      >
        <KineticChars text="SOFTWARE ENGINEER" delayFrame={38} staggerFrames={1} />
      </Interactive.Div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 1072,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.gray,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 18,
          letterSpacing: 6,
          opacity: quick(frame, [52, 63], [0, 0.82]),
        }}
      >
        SOFTWARE · SYSTEMS · INTELLIGENCE
      </div>
    </AbsoluteFill>
  );
};

export const JebrilPersonalBrandIntro: React.FC = () => {
  const { fps } = useVideoConfig();
  const scene = (seconds: number) => Math.round(seconds * fps);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, overflow: "hidden" }}>
      <Track name="Scenes">
        <Sequence name="01 HELLO" from={0} durationInFrames={scene(2)}>
          <HelloScene />
        </Sequence>
        <Sequence name="02 Identity" from={scene(2)} durationInFrames={scene(3)}>
          <IdentityScene />
        </Sequence>
        <Sequence name="03 Eye and specialties" from={scene(5)} durationInFrames={scene(3)}>
          <EyeScene />
        </Sequence>
        <Sequence name="04 Portrait" from={scene(8)} durationInFrames={scene(4)}>
          <PortraitScene />
        </Sequence>
        <Sequence name="05 Signature" from={scene(12)} durationInFrames={scene(3)}>
          <SignatureScene />
        </Sequence>
      </Track>
      <Track name="Original soundtrack">
        <Audio
          name="Original reference soundtrack extended to 15 seconds"
          src={staticFile("projects/personal-brand-intro/audio/original-soundtrack-15s.wav")}
          volume={1}
          durationInFrames={scene(15)}
        />
      </Track>
    </AbsoluteFill>
  );
};
