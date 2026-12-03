import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  Img,
  Sequence,
  Track,
  interpolate,
  staticFile,
  useCurrentFrame,
} from "remotion";

const BRAND = {
  navy: "#0B1020",
  cyan: "#29DDE0",
  orange: "#FFAD24",
  offWhite: "#F4F4F8",
  gray: "#9299AA",
} as const;

const rise = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });

const linear = (frame: number, input: number[], output: number[]) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

const KineticText: React.FC<{
  readonly text: string;
  readonly start: number;
  readonly stagger?: number;
  readonly travel?: number;
}> = ({ text, start, stagger = 1.25, travel = 7 }) => {
  const frame = useCurrentFrame();

  return (
    <span aria-label={text} style={{ display: "inline-flex", whiteSpace: "pre" }}>
      {Array.from(text).map((character, index) => {
        const begins = start + index * stagger;
        const ends = begins + travel;
        return (
          <span
            key={`${character}-${index}`}
            style={{
              display: "inline-block",
              opacity: linear(frame, [begins, ends], [0, 1]),
              translate: `0px ${rise(frame, [begins, ends], [16, 0])}px`,
              scale: rise(frame, [begins, ends], [0.94, 1]),
            }}
          >
            {character === " " ? "\u00a0" : character}
          </span>
        );
      })}
    </span>
  );
};

const Grid: React.FC<{ readonly opacity: number }> = ({ opacity }) => (
  <div
    aria-hidden="true"
    style={{
      position: "absolute",
      inset: 0,
      opacity,
      backgroundImage: `linear-gradient(rgba(41,221,224,.24) 1px, transparent 1px), linear-gradient(90deg, rgba(41,221,224,.24) 1px, transparent 1px)`,
      backgroundSize: "96px 96px",
      maskImage: "linear-gradient(90deg, transparent, black 16%, black 84%, transparent)",
    }}
  />
);

const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
  const reveal = rise(frame, [8, 24, 40], [0, 72, 100]);
  const titleOpacity = linear(frame, [10, 17, 34, 42], [0, 1, 1, 0]);
  const gridOpacity = linear(frame, [0, 10, 34, 44], [0.24, 0.17, 0.08, 0]);
  const lineWidth = rise(frame, [25, 39], [0, 360]);
  const finaleOpacity = linear(frame, [36, 48], [1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, opacity: finaleOpacity, overflow: "hidden" }}>
      <Grid opacity={gridOpacity} />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: BRAND.offWhite,
          clipPath: `inset(0 ${100 - reveal}% 0 0)`,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 949,
          width: "100%",
          textAlign: "center",
          color: BRAND.navy,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 112,
          lineHeight: 1,
          fontWeight: 700,
          letterSpacing: 6,
          opacity: titleOpacity,
        }}
      >
        <KineticText text="HELLO" start={12} stagger={2.5} travel={9} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 360,
          top: 1080,
          width: lineWidth,
          height: 3,
          backgroundColor: BRAND.cyan,
          opacity: titleOpacity,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 360 + lineWidth - 4,
          top: 1074,
          width: 14,
          height: 14,
          borderRadius: "50%",
          backgroundColor: BRAND.orange,
          opacity: linear(frame, [29, 38, 43], [0, 1, 0]),
        }}
      />
    </AbsoluteFill>
  );
};

const PROFILE =
  "M280 86 C357 77 443 87 505 119 C559 147 592 201 606 254 C614 281 615 312 610 337 C607 350 596 357 584 361 C578 374 575 389 565 400 C570 414 569 426 560 438 C550 450 545 457 541 476 C536 500 533 527 522 553 C510 584 489 612 456 634 C426 653 399 673 382 706 L363 752 C396 765 427 779 460 794 C546 830 635 875 720 936 L720 1280 L36 1280 L36 1039 C48 990 73 950 111 919 C151 886 201 855 249 829 C279 811 298 782 306 749 L297 720 C272 698 249 674 229 648 C205 626 184 604 172 577 C160 550 156 521 154 493 L151 460 L145 435 L137 411 C132 399 134 389 141 382 L153 374 C157 358 172 347 188 343 C195 321 197 283 196 245 C194 174 221 114 280 86 Z";

const ShadowFigure: React.FC<{
  readonly scale: number;
  readonly x: number;
  readonly y: number;
  readonly castX: number;
  readonly castY: number;
  readonly castOpacity: number;
  readonly labelOpacity: number;
}> = ({ scale, x, y, castX, castY, castOpacity, labelOpacity }) => (
  <svg
    aria-hidden="true"
    viewBox="0 0 720 1280"
    preserveAspectRatio="none"
    style={{
      position: "absolute",
      left: 0,
      top: 0,
      width: 1080,
      height: 1920,
      overflow: "visible",
      scale,
      translate: `${x}px ${y}px`,
      transformOrigin: "left top",
    }}
  >
    <defs>
      <filter id="soft-cast" x="-18%" y="-18%" width="145%" height="145%">
        <feGaussianBlur stdDeviation="18" />
      </filter>
    </defs>
    <g transform={`translate(${castX} ${castY})`} opacity={castOpacity} filter="url(#soft-cast)">
      <path d={PROFILE} fill="#626D81" />
    </g>
    <path d={PROFILE} fill={BRAND.navy} />
    <path
      d="M163 356 C144 351 124 354 104 364 L116 408 C122 423 141 430 155 419 L166 400 M164 360 L190 355"
      fill="none"
      stroke={BRAND.navy}
      strokeWidth="5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <text
      x="378"
      y="428"
      fill={BRAND.offWhite}
      fillOpacity={labelOpacity}
      textAnchor="middle"
      fontFamily="Arial, Helvetica, sans-serif"
      fontSize="82"
      fontWeight="700"
      letterSpacing="1"
    >
      I'M
    </text>
  </svg>
);

const IdentityScene: React.FC = () => {
  const frame = useCurrentFrame();
  const silhouetteScale = rise(frame, [0, 10, 26, 42], [1.05, 0.98, 0.68, 0.43]);
  const silhouetteX = rise(frame, [0, 42], [0, -35]);
  const silhouetteY = rise(frame, [0, 42], [-80, 1050]);
  const lightX = rise(frame, [0, 30, 60], [76, 44, 18]);
  const lightY = rise(frame, [0, 60], [26, 72]);
  const castX = rise(frame, [0, 42], [14, 48]);
  const castY = rise(frame, [0, 42], [6, 24]);
  const castOpacity = linear(frame, [0, 10, 40, 60], [0.18, 0.26, 0.16, 0.08]);
  const introOpacity = linear(frame, [0, 6, 22, 32], [0, 1, 0.8, 0]);
  const nameOpacity = linear(frame, [25, 36, 57, 63], [0, 1, 1, 0]);
  const nameRule = rise(frame, [28, 43], [0, 475]);
  const sceneOpacity = linear(frame, [0, 8, 56, 64], [0, 1, 1, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.offWhite,
        opacity: sceneOpacity,
        overflow: "hidden",
        backgroundImage: `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(41,221,224,.16), transparent 31%), linear-gradient(145deg, rgba(11,16,32,.035), transparent 55%)`,
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(ellipse at ${100 - lightX}% ${100 - lightY}%, rgba(11,16,32,.13), transparent 55%)`,
          opacity: 0.7,
        }}
      />
      <ShadowFigure
        scale={silhouetteScale}
        x={silhouetteX}
        y={silhouetteY}
        castX={castX}
        castY={castY}
        castOpacity={castOpacity}
        labelOpacity={introOpacity}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 734,
          left: 350,
          width: 680,
          textAlign: "center",
          color: BRAND.navy,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 62,
          lineHeight: 1,
          fontWeight: 700,
          letterSpacing: 2.4,
          opacity: nameOpacity,
        }}
      >
        <KineticText text="JEBRIL AABED" start={26} stagger={1.4} travel={7} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 835,
          left: 452,
          width: nameRule,
          height: 3,
          backgroundColor: BRAND.cyan,
          opacity: nameOpacity,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 829,
          left: 452 + nameRule - 2,
          width: 13,
          height: 13,
          borderRadius: "50%",
          backgroundColor: BRAND.orange,
          opacity: linear(frame, [40, 47], [0, 1]) * nameOpacity,
        }}
      />
    </AbsoluteFill>
  );
};

const EyeScene: React.FC = () => {
  const frame = useCurrentFrame();
  const open = rise(frame, [20, 33, 64, 79], [0, 41, 41, 0]);
  const zoom = rise(frame, [18, 43, 68], [1.01, 1.19, 1.31]);
  const panX = rise(frame, [18, 48, 70], [10, -24, -54]);
  const sweepX = rise(frame, [40, 54], [-660, 660]);
  const sweepOpacity = linear(frame, [38, 45, 54, 60], [0, 0.22, 0.16, 0]);
  const firstTitle = linear(frame, [37, 45, 60, 66], [0, 1, 1, 0]);
  const secondTitle = linear(frame, [64, 72, 79, 84], [0, 1, 1, 0]);
  const sceneOpacity = linear(frame, [0, 9, 74, 84], [0, 1, 1, 0]);
  const apertureGlow = linear(frame, [18, 31, 68, 79], [0, 0.7, 0.54, 0]);
  const prelight = linear(frame, [3, 11, 20, 28], [0, 0.9, 0.82, 0]);
  const prelightScale = rise(frame, [3, 12, 21, 28], [0.45, 1, 1.12, 0.25]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, opacity: sceneOpacity, overflow: "hidden" }}>
      <Grid opacity={linear(frame, [0, 20, 75, 84], [0.06, 0.1, 0.06, 0])} />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 725,
          width: "100%",
          height: 470,
          background: `radial-gradient(ellipse at 50% 50%, rgba(41,221,224,${0.13 * apertureGlow}), transparent 63%)`,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 656,
          width: 1080,
          height: 608,
          overflow: "hidden",
          clipPath: `ellipse(52% ${open}% at 50% 50%)`,
          boxShadow: `0 0 70px rgba(41,221,224,${0.48 * apertureGlow})`,
        }}
      >
        <Img
          src={staticFile("projects/personal-brand-intro/references/jebril-eye.png")}
          alt="Original eye photograph"
          style={{
            position: "absolute",
            left: 0,
            top: 0,
            width: 1080,
            height: 608,
            objectFit: "cover",
            scale: zoom,
            translate: `${panX}px 0px`,
            transformOrigin: "50% 50%",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background: "linear-gradient(112deg, transparent 34%, rgba(244,244,248,.54) 49%, rgba(41,221,224,.2) 53%, transparent 69%)",
            translate: `${sweepX}px 0px`,
            opacity: sweepOpacity,
            mixBlendMode: "screen",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 531,
          top: 951,
          width: 18,
          height: 18,
          borderRadius: "50%",
          backgroundColor: BRAND.cyan,
          boxShadow: "0 0 40px rgba(41,221,224,.72)",
          scale: prelightScale,
          opacity: prelight,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.offWhite,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 36,
          lineHeight: 1,
          fontWeight: 650,
          letterSpacing: 2,
          opacity: firstTitle,
          translate: `0px ${rise(frame, [37, 45], [18, 0])}px`,
        }}
      >
        <div style={{ position: "absolute", top: 378, left: 0, width: "100%" }}>
          <KineticText text="FRONTEND DEVELOPER" start={38} stagger={0.9} travel={6} />
        </div>
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 0,
          top: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.cyan,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 34,
          lineHeight: 1,
          fontWeight: 650,
          letterSpacing: 2,
          opacity: secondTitle,
          translate: `0px ${rise(frame, [64, 72], [18, 0])}px`,
        }}
      >
        <div style={{ position: "absolute", top: 378, left: 0, width: "100%" }}>
          <KineticText text="MERN STACK DEVELOPER" start={65} stagger={0.8} travel={6} />
        </div>
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 480,
          top: 1308,
          width: 120,
          height: 2,
          backgroundColor: BRAND.cyan,
          opacity: linear(frame, [38, 48, 64, 74], [0, 0.78, 0.78, 0]),
        }}
      />
    </AbsoluteFill>
  );
};

const PortraitScene: React.FC = () => {
  const frame = useCurrentFrame();
  const revealRadius = rise(frame, [4, 27, 80, 91], [0, 1390, 1390, 0]);
  const cameraScale = rise(frame, [0, 34, 76], [1.095, 1.045, 1.025]);
  const cameraY = rise(frame, [0, 40, 84], [28, 0, -10]);
  const ringRadius = rise(frame, [3, 25, 39], [12, 1320, 1420]);
  const ringOpacity = linear(frame, [2, 8, 25, 38, 47], [0, 0.88, 0.72, 0.2, 0]);
  const sceneOpacity = linear(frame, [0, 12, 87, 96], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, opacity: sceneOpacity, overflow: "hidden" }}>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: `radial-gradient(circle at 50% 47%, rgba(41,221,224,.18), transparent 52%)`,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          overflow: "hidden",
          clipPath: `circle(${revealRadius}px at 50% 48%)`,
        }}
      >
        <Img
          src={staticFile("projects/personal-brand-intro/references/jebril-portrait.png")}
          alt="Original portrait photograph"
          style={{
            position: "absolute",
            inset: 0,
            width: 1080,
            height: 1920,
            objectFit: "cover",
            objectPosition: "center center",
            scale: cameraScale,
            translate: `0px ${cameraY}px`,
            transformOrigin: "50% 50%",
          }}
        />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 540 - ringRadius,
          top: 922 - ringRadius,
          width: ringRadius * 2,
          height: ringRadius * 2,
          border: "3px solid rgba(41,221,224,.9)",
          borderRadius: "50%",
          boxShadow: "0 0 28px rgba(41,221,224,.6), inset 0 0 24px rgba(41,221,224,.18)",
          opacity: ringOpacity,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 532,
          top: 914,
          width: 16,
          height: 16,
          borderRadius: "50%",
          backgroundColor: BRAND.orange,
          boxShadow: "0 0 24px rgba(255,173,36,.7)",
          scale: linear(frame, [0, 4, 12], [0, 1, 0]),
          opacity: linear(frame, [0, 3, 11], [0, 1, 0]),
        }}
      />
    </AbsoluteFill>
  );
};

const FinalBrandScene: React.FC = () => {
  const frame = useCurrentFrame();
  const sceneOpacity = linear(frame, [0, 10], [0, 1]);
  const titleOpacity = linear(frame, [27, 36, 62, 70], [0, 1, 1, 0.94]);
  const lineWidth = rise(frame, [33, 47], [0, 430]);
  const subtitleOne = linear(frame, [38, 44, 66], [0, 1, 1]);
  const subtitleTwo = linear(frame, [45, 51, 66], [0, 1, 1]);
  const ringScale = rise(frame, [0, 22], [1.45, 0.05]);
  const ringOpacity = linear(frame, [0, 10, 23, 30], [0.92, 0.78, 0.3, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, opacity: sceneOpacity, overflow: "hidden" }}>
      <Grid opacity={0.045} />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background: "radial-gradient(ellipse at 50% 48%, rgba(41,221,224,.13), transparent 46%)",
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 540 - 480,
          top: 850 - 480,
          width: 960,
          height: 960,
          border: "3px solid rgba(41,221,224,.82)",
          borderRadius: "50%",
          boxShadow: "0 0 24px rgba(41,221,224,.25)",
          scale: ringScale,
          opacity: ringOpacity,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 794,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.offWhite,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 82,
          lineHeight: 1,
          fontWeight: 700,
          letterSpacing: 4,
          opacity: titleOpacity,
          translate: `0px ${rise(frame, [27, 39], [28, 0])}px`,
        }}
      >
        <KineticText text="JEBRIL AABED" start={28} stagger={0.75} travel={6} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 325,
          top: 916,
          width: lineWidth,
          height: 3,
          backgroundColor: BRAND.cyan,
          opacity: titleOpacity,
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: 325 + lineWidth - 4,
          top: 910,
          width: 13,
          height: 13,
          borderRadius: "50%",
          backgroundColor: BRAND.orange,
          opacity: linear(frame, [44, 52], [0, 1]),
        }}
      />
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 968,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.cyan,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 39,
          lineHeight: 1,
          fontWeight: 600,
          letterSpacing: 2,
          opacity: subtitleOne,
        }}
      >
        <KineticText text="Frontend Developer" start={40} stagger={0.5} travel={4} />
      </div>
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          top: 1034,
          left: 0,
          width: "100%",
          textAlign: "center",
          color: BRAND.offWhite,
          fontFamily: "Arial, Helvetica, sans-serif",
          fontSize: 36,
          lineHeight: 1,
          fontWeight: 600,
          letterSpacing: 1.4,
          opacity: subtitleTwo,
        }}
      >
        <KineticText text="MERN Stack Developer" start={46} stagger={0.42} travel={4} />
      </div>
    </AbsoluteFill>
  );
};

export const JebrilPersonalBrandIntro11s: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BRAND.navy, overflow: "hidden" }}>
    <Track name="01 Opening">
      <Sequence name="HELLO · frames 0–48" from={0} durationInFrames={49}>
        <OpeningScene />
      </Sequence>
    </Track>
    <Track name="02 Human shadow">
      <Sequence name="Profile shadow · frames 37–100" from={37} durationInFrames={64}>
        <IdentityScene />
      </Sequence>
    </Track>
    <Track name="03 Eye and titles">
      <Sequence name="Eye reveal · frames 94–177" from={94} durationInFrames={84}>
        <EyeScene />
      </Sequence>
    </Track>
    <Track name="04 Portrait">
      <Sequence name="Portrait reveal · frames 170–266" from={170} durationInFrames={97}>
        <PortraitScene />
      </Sequence>
    </Track>
    <Track name="05 Final brand">
      <Sequence name="Name and specialties · frames 258–329" from={258} durationInFrames={72}>
        <FinalBrandScene />
      </Sequence>
    </Track>
    <Track name="Original soundtrack">
      <Audio
        name="Original 48 kHz stereo soundtrack · trim to 11 seconds"
        src={staticFile("projects/personal-brand-intro/audio/original-soundtrack-source-48k.wav")}
        volume={1}
        durationInFrames={330}
      />
    </Track>
  </AbsoluteFill>
);
