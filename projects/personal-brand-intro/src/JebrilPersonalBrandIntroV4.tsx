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

const FONT_SANS = "Arial, Helvetica, sans-serif";

const easeOutExpo = Easing.bezier(0.16, 1, 0.3, 1);
const easeInOutCubic = Easing.bezier(0.65, 0, 0.35, 1);

const clampLerp = (
  frame: number,
  input: number[],
  output: number[],
  easing?: (t: number) => number,
) =>
  interpolate(frame, input, output, {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing,
  });

const BlueprintGrid: React.FC<{ readonly opacity: number }> = ({ opacity }) => (
  <div
    aria-hidden="true"
    style={{
      position: "absolute",
      inset: 0,
      opacity,
      backgroundImage:
        "linear-gradient(rgba(41,221,224,0.22) 1px, transparent 1px), linear-gradient(90deg, rgba(41,221,224,0.22) 1px, transparent 1px)",
      backgroundSize: "96px 96px",
      maskImage:
        "radial-gradient(ellipse at 50% 50%, black 28%, transparent 88%)",
    }}
  />
);

const CursorBar: React.FC<{
  readonly height: number;
  readonly visible?: boolean;
  readonly color?: string;
}> = ({ height, visible = true, color = BRAND.cyan }) => {
  if (!visible) return null;
  return (
    <span
      aria-hidden="true"
      style={{
        display: "inline-block",
        width: 5,
        height,
        marginLeft: 5,
        verticalAlign: "middle",
        backgroundColor: color,
        borderRadius: 2,
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// Scene 1 (frames 0..33): Dark grid -> "H" -> Flash to Off-White -> "Hello" + Wave
// ---------------------------------------------------------------------------
const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame(); // 34 frames (0..33)
  const isLight = frame >= 15;
  const hVisible = frame >= 6;

  // Type "Hello" after flash at frame 15: H -> He -> Hel -> Hell -> Hello
  const typedCount =
    frame < 15
      ? hVisible
        ? 1
        : 0
      : Math.min(5, 1 + Math.floor(Math.max(0, frame - 15) / 3));
  const word = "Hello".slice(0, typedCount);
  const showCursor = frame >= 15 && frame <= 29;

  // Waving hand pops in as "Hello" lands near the 1.05s (frame 32) accent
  const handScale = clampLerp(frame, [21, 27], [0, 1], easeOutExpo);
  const handRotate = interpolate(
    frame,
    [22, 26, 30, 33],
    [-16, 20, -12, 10],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill
      style={{
        backgroundColor: isLight ? BRAND.offWhite : BRAND.navy,
        overflow: "hidden",
        justifyContent: "center",
        alignItems: "center",
      }}
    >
      <BlueprintGrid opacity={isLight ? 0.035 : 0.2} />
      {hVisible && (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            fontFamily: FONT_SANS,
            fontSize: 118,
            fontWeight: 700,
            letterSpacing: -1,
            color: isLight ? BRAND.navy : BRAND.offWhite,
            lineHeight: 1,
          }}
        >
          <span>{word}</span>
          <CursorBar height={94} visible={showCursor} />
          {frame >= 21 && (
            <svg
              aria-hidden="true"
              width="58"
              height="58"
              viewBox="0 0 64 64"
              style={{
                marginLeft: 14,
                marginTop: -44,
                transform: `scale(${handScale}) rotate(${handRotate}deg)`,
                transformOrigin: "20% 80%",
              }}
            >
              <path
                d="M18 36 V16 a3.5 3.5 0 0 1 7 0 v13 M25 29 V11 a3.5 3.5 0 0 1 7 0 v18 M32 29 V14 a3.5 3.5 0 0 1 7 0 v16 M39 30 V20 a3.5 3.5 0 0 1 7 0 v19 c0 10-7 17-16 17 c-8 0-14-5-16-13 l-4-11 a3.5 3.5 0 0 1 6.5-2.5 L18 36 Z"
                fill={BRAND.gray}
                stroke={BRAND.navy}
                strokeWidth="2.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          )}
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 2 (frames 34..116): Real Silhouette (Neon Rim-Lit Male Silhouette.webp)
//   Independent layers: field light + soft cast shadow + crisp rim-lit figure
//   "I'm" (backspace) -> pull-back (beat f47) -> "Jebril Aabed" (f63) -> "Your" -> cyan dot
// ---------------------------------------------------------------------------
const IdentityScene: React.FC = () => {
  const frame = useCurrentFrame(); // 83 frames (global 34..116)

  // 1) "I'm" inside silhouette (local 0..13), backspaces 7..12 before pull-back at local 13 (global 47)
  let imText = "I'm";
  if (frame >= 7 && frame < 9) imText = "I'";
  else if (frame >= 9 && frame < 11) imText = "I";
  else if (frame >= 11) imText = "";
  const imCursor = frame >= 6 && frame <= 13;

  // 2) Silhouette scale & position: large chest-up close-up -> pulls back on global beat f47 (local 13..22)
  const silScale = clampLerp(frame, [13, 22], [1.28, 0.58], easeInOutCubic);
  const silTop = clampLerp(frame, [13, 22], [-60, 845], easeInOutCubic);
  const motionBlur =
    frame >= 14 && frame <= 20
      ? clampLerp(frame, [14, 17, 20], [0, 3.5, 0])
      : 0;

  // Independent field light & soft cast shadow offset
  const lightX = clampLerp(frame, [0, 28, 75], [68, 46, 30], easeInOutCubic);
  const lightY = clampLerp(frame, [0, 75], [26, 62], easeInOutCubic);
  const shadowDx = clampLerp(frame, [13, 28, 75], [18, 28, 36], easeInOutCubic);
  const shadowDy = clampLerp(frame, [13, 28, 75], [10, 16, 22], easeInOutCubic);
  const shadowOpacity = clampLerp(frame, [0, 14, 65, 82], [0.16, 0.22, 0.16, 0.1]);

  // 3) "Jebril Aabed" types in (local 29..46, global 63..80), holds (46..50), backspaces (50..59)
  const fullName = "Jebril Aabed";
  let nameCount = 0;
  if (frame >= 29 && frame < 46) {
    nameCount = Math.min(fullName.length, Math.floor((frame - 29) * 0.78) + 1);
  } else if (frame >= 46 && frame < 50) {
    nameCount = fullName.length;
  } else if (frame >= 50 && frame < 59) {
    nameCount = Math.max(0, fullName.length - Math.floor((frame - 50) * 1.4));
  }

  // 4) "Your" types in (local 60..66, global 94..100), holds (66..73), shrinks out (73..79)
  const yourWord = "Your";
  let yourCount = 0;
  if (frame >= 60 && frame < 66) {
    yourCount = Math.min(4, Math.floor((frame - 60) * 0.8) + 1);
  } else if (frame >= 66 && frame < 79) {
    yourCount = 4;
  }
  const yourScale = clampLerp(frame, [73, 79], [1, 0.18], easeInOutCubic);
  const yourOpacity = clampLerp(frame, [73, 79], [1, 0]);

  // 5) Subtle cyan dot rises at silhouette crown before eye cut (local 74..82)
  const dotRadius = clampLerp(frame, [74, 82], [0, 18], easeOutExpo);
  const dotY = clampLerp(frame, [74, 82], [1045, 995], easeOutExpo);

  const firstPart = fullName.slice(0, Math.min(nameCount, 6));
  const secondPart = nameCount > 6 ? fullName.slice(6, nameCount) : "";
  const showTopCursor = (frame >= 29 && frame < 48) || (frame >= 50 && frame < 66);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.offWhite,
        overflow: "hidden",
        backgroundImage: `radial-gradient(circle at ${lightX}% ${lightY}%, rgba(41,221,224,0.075), transparent 40%), linear-gradient(155deg, rgba(11,16,32,0.03), transparent 60%)`,
      }}
    >
      {/* Layer 1: Independent soft cast shadow */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          left: (1080 - 941) / 2,
          top: silTop,
          width: 941,
          height: 1672,
          transform: `translate(${shadowDx}px, ${shadowDy}px) scale(${silScale})`,
          transformOrigin: "50% 0%",
          opacity: shadowOpacity,
          filter: "brightness(0) blur(16px)",
          pointerEvents: "none",
        }}
      >
        <Img
          src={staticFile("projects/personal-brand-intro/references/jebril-silhouette.webp")}
          alt=""
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />
      </div>

      {/* Layer 2: Primary crisp rim-lit silhouette from Jebril's portrait */}
      <div
        style={{
          position: "absolute",
          left: (1080 - 941) / 2,
          top: silTop,
          width: 941,
          height: 1672,
          transform: `scale(${silScale})`,
          transformOrigin: "50% 0%",
          filter: motionBlur > 0 ? `blur(${motionBlur}px)` : undefined,
        }}
      >
        <Img
          src={staticFile("projects/personal-brand-intro/references/jebril-silhouette.webp")}
          alt="Jebril Aabed silhouette"
          style={{ width: "100%", height: "100%", objectFit: "contain" }}
        />

        {/* "I'm" inside the silhouette during opening beat */}
        {(imText.length > 0 || imCursor) && (
          <div
            style={{
              position: "absolute",
              top: 640,
              left: 0,
              width: "100%",
              textAlign: "center",
              fontFamily: FONT_SANS,
              fontSize: 78,
              fontWeight: 700,
              color: BRAND.offWhite,
              lineHeight: 1,
            }}
          >
            <span>{imText}</span>
            <CursorBar height={66} visible={imCursor} />
          </div>
        )}
      </div>

      {/* Layer 3: Upper-center typed name -> "Your" */}
      {frame >= 29 && (
        <div
          style={{
            position: "absolute",
            top: 785,
            left: 0,
            width: "100%",
            textAlign: "center",
            fontFamily: FONT_SANS,
            fontSize: 58,
            lineHeight: 1,
            color: BRAND.navy,
            transform: frame >= 60 ? `scale(${yourScale})` : undefined,
            opacity: frame >= 60 ? yourOpacity : 1,
          }}
        >
          {frame < 60 ? (
            <>
              <span style={{ fontWeight: 400, color: BRAND.gray }}>
                {firstPart}
              </span>
              <span style={{ fontWeight: 700, color: BRAND.navy }}>
                {secondPart}
              </span>
              <CursorBar height={50} visible={showTopCursor} />
            </>
          ) : (
            <>
              <span style={{ fontWeight: 600, color: BRAND.navy }}>
                {yourWord.slice(0, yourCount)}
              </span>
              <CursorBar height={50} visible={frame < 66} />
            </>
          )}
        </div>
      )}

      {/* Layer 4: Cyan transition dot rising above crown */}
      {dotRadius > 0 && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 540 - dotRadius,
            top: dotY - dotRadius,
            width: dotRadius * 2,
            height: dotRadius * 2,
            borderRadius: "50%",
            backgroundColor: BRAND.cyan,
          }}
        />
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 3 (frames 117..173): Stylized Graphic Hazel Eye (matched to reference)
//   Eye snaps open on 3.92s impact (f118) -> glances -> hazel iris + slit pupil
//   (4.41s beat f132) -> "Software" slides in (4.94s accent f148) -> iris exits ->
//   sclera expands to full-screen off-white (f165..173)
// ---------------------------------------------------------------------------
const EyeScene: React.FC = () => {
  const frame = useCurrentFrame(); // 57 frames (global 117..173)

  // Eye aperture opens vertically from thin slit (0..4), then expands to completely fill 1080x1920 (47..55)
  const openY = clampLerp(frame, [0, 4], [1, 225], easeOutExpo);
  const expandH = clampLerp(frame, [47, 55], [0, 2000], easeInOutCubic);
  const expandW = clampLerp(frame, [47, 55], [0, 1200], easeInOutCubic);

  // Pupil glance (4..15): center -> left -> up-right -> center
  const lookX = interpolate(
    frame,
    [4, 7, 10, 12, 15],
    [0, -90, -76, 90, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic },
  );
  const lookY = interpolate(
    frame,
    [4, 7, 10, 12, 15],
    [0, 6, -34, -28, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic },
  );

  // Hazel iris expands on global f132 (local 15..20); pupil narrows to vertical slit (17..22)
  const irisScale = clampLerp(frame, [15, 20], [0, 1], easeOutExpo);
  const pupilWidth = clampLerp(frame, [17, 22], [52, 17], easeInOutCubic);
  const pupilHeight = clampLerp(frame, [17, 22], [52, 148], easeInOutCubic);

  // Smooth zoom (18..33)
  const eyeScale = clampLerp(frame, [18, 33], [1, 1.14], easeInOutCubic);

  // "Software" slides in from right inside eye (28..37, hitting 4.94s accent f148)
  const wordX = clampLerp(frame, [28, 37], [520, 0], easeOutExpo);
  const wordOpacity = clampLerp(frame, [28, 32], [0, 1]);

  // Iris & pupil slide off right and exit before sclera expands (38..46)
  const irisExitX = clampLerp(frame, [38, 46], [0, 640], easeInOutCubic);
  const irisVisible = frame < 47;

  const leftX = 540 - 420 - expandW;
  const rightX = 540 + 420 + expandW;
  const ctrlOffset = (openY + expandH) * 1.18;
  const eyePath = `M ${leftX} 960 Q 540 ${960 - ctrlOffset} ${rightX} 960 Q 540 ${960 + ctrlOffset} ${leftX} 960 Z`;

  const fibers = Array.from({ length: 36 }, (_, i) => i * 10);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.navy, overflow: "hidden" }}>
      <svg
        aria-hidden="true"
        viewBox="0 0 1080 1920"
        style={{
          position: "absolute",
          inset: 0,
          width: 1080,
          height: 1920,
          transform: frame < 47 ? `scale(${eyeScale})` : undefined,
          transformOrigin: "50% 50%",
        }}
      >
        <defs>
          <clipPath id="v4-eye-aperture-clip">
            <path d={eyePath} />
          </clipPath>
          {/* Natural balanced hazel palette from jebril-eye.png */}
          <radialGradient id="v4-hazel-iris-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D69A2D" />
            <stop offset="34%" stopColor="#BE7C20" />
            <stop offset="62%" stopColor="#947B2C" />
            <stop offset="84%" stopColor="#667A3E" />
            <stop offset="100%" stopColor="#26362A" />
          </radialGradient>
        </defs>

        <path d={eyePath} fill={BRAND.offWhite} />

        <g clipPath="url(#v4-eye-aperture-clip)">
          {irisVisible && (
            <g transform={`translate(${540 + lookX + irisExitX}, ${960 + lookY})`}>
              <circle cx="0" cy="0" r="52" fill={BRAND.navy} />

              {irisScale > 0 && (
                <g transform={`scale(${irisScale})`}>
                  <circle cx="0" cy="0" r="154" fill="url(#v4-hazel-iris-grad)" />
                  {fibers.map((deg) => (
                    <line
                      key={deg}
                      x1="0"
                      y1="0"
                      x2={Math.cos((deg * Math.PI) / 180) * 148}
                      y2={Math.sin((deg * Math.PI) / 180) * 148}
                      stroke={deg % 20 === 0 ? "#E6B34F" : "#4A5C2E"}
                      strokeOpacity={deg % 20 === 0 ? 0.3 : 0.26}
                      strokeWidth={deg % 30 === 0 ? 3.8 : 2}
                    />
                  ))}
                  <circle
                    cx="0"
                    cy="0"
                    r="150"
                    fill="none"
                    stroke="#1D2A23"
                    strokeWidth="8.5"
                  />
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={pupilWidth}
                    ry={pupilHeight}
                    fill={BRAND.navy}
                  />
                  <circle cx="-44" cy="-50" r="15" fill={BRAND.offWhite} fillOpacity="0.86" />
                  <circle cx="-22" cy="-68" r="6.5" fill={BRAND.offWhite} fillOpacity="0.65" />
                </g>
              )}
            </g>
          )}

          {frame >= 28 && (
            <text
              x={540 + wordX}
              y="980"
              textAnchor="middle"
              fontFamily={FONT_SANS}
              fontSize="62"
              fontWeight="400"
              fill={frame < 44 ? BRAND.offWhite : BRAND.gray}
              opacity={wordOpacity}
              style={{
                textShadow:
                  frame < 44 ? "0 2px 10px rgba(11,16,32,0.5)" : undefined,
              }}
            >
              Software
            </text>
          )}
        </g>
      </svg>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 4 (frames 174..240): Kinetic Role Typography on Off-White
//   "Software Engineer" (f175 accent) -> "MERN Stack Web Developer" (f199 peak) -> "AI Engineer"
// ---------------------------------------------------------------------------
const RoleIcon: React.FC<{
  readonly kind: "code" | "stack" | "ai";
  readonly opacity: number;
}> = ({ kind, opacity }) => {
  if (opacity <= 0) return null;
  return (
    <svg
      aria-hidden="true"
      width="34"
      height="34"
      viewBox="0 0 36 36"
      style={{ marginLeft: 10, marginTop: -28, opacity }}
    >
      {kind === "code" && (
        <path
          d="M13 10 L5 18 L13 26 M23 10 L31 18 L23 26"
          fill="none"
          stroke={BRAND.cyan}
          strokeWidth="3.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      )}
      {kind === "stack" && (
        <g fill="none" stroke={BRAND.orange} strokeWidth="2.8" strokeLinejoin="round">
          <polygon points="18,5 32,12 18,19 4,12" />
          <polyline points="4,19 18,26 32,19" />
          <polyline points="4,25 18,32 32,25" />
        </g>
      )}
      {kind === "ai" && (
        <path
          d="M18 3 L21.5 14.5 L33 18 L21.5 21.5 L18 33 L14.5 21.5 L3 18 L14.5 14.5 Z"
          fill={BRAND.cyan}
        />
      )}
    </svg>
  );
};

const RoleTypographyScene: React.FC = () => {
  const frame = useCurrentFrame(); // 67 frames (global 174..240)

  let prefix = "Software";
  let suffixTarget = "Engineer";
  let typed = 0;
  let iconKind: "code" | "stack" | "ai" = "code";
  let iconOpacity = 0;
  let showCursor = true;
  let sceneFade = 1;

  if (frame < 24) {
    // Beat 1: Software Engineer (local 0..23)
    prefix = "Software";
    suffixTarget = "Engineer";
    iconKind = "code";
    if (frame < 9) typed = Math.min(8, Math.floor(frame * 1.0) + 1);
    else if (frame < 17) typed = 8;
    else typed = Math.max(0, 8 - Math.floor((frame - 17) * 1.3));
    iconOpacity = clampLerp(frame, [8, 11, 16, 19], [0, 1, 1, 0]);
  } else if (frame < 48) {
    // Beat 2: MERN Stack Web Developer (local 24..47, starts on 6.64s onset f199)
    const f = frame - 24;
    prefix = "MERN Stack";
    suffixTarget = "Web Developer";
    iconKind = "stack";
    if (f < 10) typed = Math.min(13, Math.floor(f * 1.4) + 1);
    else if (f < 17) typed = 13;
    else typed = Math.max(0, 13 - Math.floor((f - 17) * 2.0));
    iconOpacity = clampLerp(f, [9, 12, 16, 19], [0, 1, 1, 0]);
  } else {
    // Beat 3: AI Engineer (local 48..66)
    const f = frame - 48;
    prefix = "AI";
    suffixTarget = "Engineer";
    iconKind = "ai";
    if (f < 8) typed = Math.min(8, Math.floor(f * 1.15) + 1);
    else typed = 8;
    iconOpacity = clampLerp(f, [7, 10, 14, 18], [0, 1, 1, 0]);
    showCursor = f < 11;
    sceneFade = clampLerp(f, [14, 18], [1, 0]);
  }

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.offWhite,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          fontFamily: FONT_SANS,
          fontSize: prefix === "MERN Stack" ? 50 : 62,
          lineHeight: 1.1,
          opacity: sceneFade,
          padding: "0 48px",
        }}
      >
        <span style={{ fontWeight: 400, color: BRAND.gray, marginRight: 14 }}>
          {prefix}
        </span>
        <span style={{ fontWeight: 700, color: BRAND.navy }}>
          {suffixTarget.slice(0, typed)}
        </span>
        <CursorBar height={48} visible={showCursor} />
        <RoleIcon kind={iconKind} opacity={iconOpacity} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 5 (frames 241..295): Name on Off-White -> Cyan Dot -> Real Portrait Reveal
// ---------------------------------------------------------------------------
const PortraitRevealScene: React.FC = () => {
  const frame = useCurrentFrame(); // 55 frames (global 241..295)

  const nameOpacity = clampLerp(frame, [0, 6], [0, 1]);

  // Cyan dot blooms at local 6..10 (global f247..251 accent) and expands to full portrait (10..24)
  const dotRadius = clampLerp(frame, [6, 10], [0, 24], easeOutExpo);
  const revealRadius = clampLerp(frame, [10, 24], [24, 1280], easeInOutCubic);

  // Brief cyan wash inside the opening circle (10..18)
  const cyanWashOpacity = clampLerp(frame, [10, 13, 19], [0.5, 0.34, 0]);

  // Smooth slow camera push-in on untouched jebril-portrait.png
  const camScale = clampLerp(frame, [12, 54], [1.0, 1.055], easeInOutCubic);
  const camY = clampLerp(frame, [12, 54], [10, -10], easeInOutCubic);

  const overlayOpacity = clampLerp(frame, [24, 32, 50, 54], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.offWhite, overflow: "hidden" }}>
      <div
        style={{
          position: "absolute",
          top: 970,
          left: 0,
          width: "100%",
          textAlign: "center",
          fontFamily: FONT_SANS,
          fontSize: 56,
          opacity: nameOpacity,
        }}
      >
        <span style={{ fontWeight: 400, color: BRAND.gray }}>Jebril </span>
        <span style={{ fontWeight: 700, color: BRAND.navy }}>Aabed</span>
      </div>

      {frame >= 6 && frame < 12 && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            left: 540 - dotRadius,
            top: 900 - dotRadius,
            width: dotRadius * 2,
            height: dotRadius * 2,
            borderRadius: "50%",
            backgroundColor: BRAND.cyan,
          }}
        />
      )}

      {frame >= 10 && (
        <div
          style={{
            position: "absolute",
            inset: 0,
            clipPath: `circle(${revealRadius}px at 50% 47%)`,
            overflow: "hidden",
          }}
        >
          <Img
            src={staticFile("projects/personal-brand-intro/references/jebril-portrait.png")}
            alt="Jebril Aabed portrait"
            style={{
              position: "absolute",
              inset: 0,
              width: 1080,
              height: 1920,
              objectFit: "cover",
              objectPosition: "center center",
              transform: `translateY(${camY}px) scale(${camScale})`,
              transformOrigin: "50% 45%",
            }}
          />
          {cyanWashOpacity > 0 && (
            <div
              aria-hidden="true"
              style={{
                position: "absolute",
                inset: 0,
                backgroundColor: BRAND.cyan,
                opacity: cyanWashOpacity,
                mixBlendMode: "color",
              }}
            />
          )}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 460,
              background:
                "linear-gradient(to top, rgba(11,16,32,0.92) 0%, rgba(11,16,32,0.52) 56%, transparent 100%)",
            }}
          />
          <div
            style={{
              position: "absolute",
              left: 48,
              right: 48,
              bottom: 120,
              textAlign: "center",
              fontFamily: FONT_SANS,
              opacity: overlayOpacity,
            }}
          >
            <div style={{ fontSize: 46, lineHeight: 1.15, marginBottom: 14 }}>
              <span style={{ fontWeight: 400, color: BRAND.gray }}>Jebril </span>
              <span style={{ fontWeight: 700, color: BRAND.offWhite }}>Aabed</span>
            </div>
            <div
              style={{
                fontSize: 23,
                fontWeight: 600,
                color: BRAND.cyan,
                letterSpacing: 1.1,
                marginBottom: 8,
              }}
            >
              Software Engineer · MERN Stack Web Developer · AI Engineer
            </div>
            <div
              style={{
                fontSize: 20,
                fontWeight: 400,
                color: BRAND.gray,
                letterSpacing: 0.6,
              }}
            >
              React · Next.js · Node.js · Express · MongoDB · Python · FastAPI · RAG
            </div>
          </div>
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 6 (frames 296..329): Final Dark Signature Wordmark ("JEBRIL AABED.")
// ---------------------------------------------------------------------------
const FinalSignatureScene: React.FC = () => {
  const frame = useCurrentFrame(); // 34 frames (global 296..329)
  const opacity = clampLerp(frame, [0, 8, 33], [0, 1, 1]);
  const scale = clampLerp(frame, [0, 14], [0.96, 1], easeOutExpo);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.navy,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <BlueprintGrid opacity={0.045} />
      <div
        style={{
          fontFamily: FONT_SANS,
          fontSize: 54,
          letterSpacing: 8,
          opacity,
          transform: `scale(${scale})`,
          textAlign: "center",
        }}
      >
        <span style={{ fontWeight: 700, color: BRAND.offWhite }}>JEBRIL </span>
        <span style={{ fontWeight: 400, color: BRAND.gray }}>AABED</span>
        <span style={{ fontWeight: 700, color: BRAND.cyan }}>.</span>
      </div>
    </AbsoluteFill>
  );
};

export const JebrilPersonalBrandIntroV4: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BRAND.navy, overflow: "hidden" }}>
    <Track name="01 Opening">
      <Sequence name="Hello + Wave" from={0} durationInFrames={34}>
        <OpeningScene />
      </Sequence>
    </Track>
    <Track name="02 Portrait Silhouette">
      <Sequence name="Silhouette + I'm + Name + Your" from={34} durationInFrames={83}>
        <IdentityScene />
      </Sequence>
    </Track>
    <Track name="03 Graphic Hazel Eye">
      <Sequence name="Stylized Hazel Eye + Software" from={117} durationInFrames={57}>
        <EyeScene />
      </Sequence>
    </Track>
    <Track name="04 Role Typography">
      <Sequence name="Software Engineer / MERN / AI" from={174} durationInFrames={67}>
        <RoleTypographyScene />
      </Sequence>
    </Track>
    <Track name="05 Portrait Reveal">
      <Sequence name="Dot -> Portrait + Bottom Strip" from={241} durationInFrames={55}>
        <PortraitRevealScene />
      </Sequence>
    </Track>
    <Track name="06 Final Signature">
      <Sequence name="JEBRIL AABED." from={296} durationInFrames={34}>
        <FinalSignatureScene />
      </Sequence>
    </Track>

    {/* Master Soundtrack (11.000s = 330 frames, trimmed cleanly in near-silent tail) */}
    <Track name="Original Soundtrack 11s">
      <Audio
        name="Original reference soundtrack (48kHz stereo)"
        src={staticFile("projects/personal-brand-intro/audio/original-soundtrack-source-48k.wav")}
        volume={(f) => (f >= 325 ? interpolate(f, [325, 329], [0.95, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 0.95)}
        durationInFrames={330}
      />
    </Track>

    {/* Restrained SFX accents locked to measured musical transitions */}
    <Track name="Subtle Accent SFX">
      <Sequence from={47} durationInFrames={13}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.11} />
      </Sequence>
      <Sequence from={117} durationInFrames={15}>
        <Audio src={staticFile("audio/sfx/impact.wav")} volume={0.12} />
      </Sequence>
      <Sequence from={165} durationInFrames={13}>
        <Audio src={staticFile("audio/sfx/whoosh.wav")} volume={0.1} />
      </Sequence>
      <Sequence from={247} durationInFrames={4}>
        <Audio src={staticFile("audio/sfx/pop.wav")} volume={0.12} />
      </Sequence>
    </Track>
  </AbsoluteFill>
);
