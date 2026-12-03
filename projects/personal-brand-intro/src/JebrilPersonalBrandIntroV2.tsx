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
        "radial-gradient(ellipse at 50% 50%, black 30%, transparent 88%)",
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
        boxShadow: `0 0 12px ${color}`,
      }}
    />
  );
};

// ---------------------------------------------------------------------------
// Scene 1: Dark grid -> "H" -> Crisp flash to Off-White -> "Hello" + Wave
// ---------------------------------------------------------------------------
const OpeningScene: React.FC = () => {
  const frame = useCurrentFrame();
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
  const showCursor = frame >= 15 && frame <= 30;

  // Waving hand icon pops in as "Hello" finishes
  const handScale = clampLerp(frame, [21, 27], [0, 1], easeOutExpo);
  const handRotate = interpolate(
    frame,
    [22, 26, 30, 34],
    [-18, 20, -14, 14],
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
      <BlueprintGrid opacity={isLight ? 0.04 : 0.22} />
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
// Scene 2: Left-facing Silhouette + "I'm" (backspace) -> Pull-back ->
//          "Jebril Aabed" (type & backspace) -> "Your" -> Cyan dot at crown
// ---------------------------------------------------------------------------
const PROFILE_PATH =
  "M280 86 C357 77 443 87 505 119 C559 147 592 201 606 254 C614 281 615 312 610 337 C607 350 596 357 584 361 C578 374 575 389 565 400 C570 414 569 426 560 438 C550 450 545 457 541 476 C536 500 533 527 522 553 C510 584 489 612 456 634 C426 653 399 673 382 706 L363 752 C396 765 427 779 460 794 C546 830 635 875 720 936 L720 1280 L36 1280 L36 1039 C48 990 73 950 111 919 C151 886 201 855 249 829 C279 811 298 782 306 749 L297 720 C272 698 249 674 229 648 C205 626 184 604 172 577 C160 550 156 521 154 493 L151 460 L145 435 L137 411 C132 399 134 389 141 382 L153 374 C157 358 172 347 188 343 C195 321 197 283 196 245 C194 174 221 114 280 86 Z";

const IdentityScene: React.FC = () => {
  const frame = useCurrentFrame(); // 84 frames (frames 34..117)

  // 1) "I'm" inside head (frames 0..16), backspaces 10..15
  let imText = "I'm";
  if (frame >= 11 && frame < 13) imText = "I'";
  else if (frame >= 13 && frame < 15) imText = "I";
  else if (frame >= 15) imText = "";
  const imCursor = frame >= 9 && frame <= 16;

  // 2) Silhouette pull-back (frames 14..22)
  const silScale = clampLerp(frame, [14, 22], [1.06, 0.43], easeInOutCubic);
  const silX = clampLerp(frame, [14, 22], [0, -34], easeInOutCubic);
  const silY = clampLerp(frame, [14, 22], [-70, 1065], easeInOutCubic);
  const motionBlur =
    frame >= 15 && frame <= 20
      ? clampLerp(frame, [15, 17, 20], [0, 5, 0])
      : 0;

  // 3) "Jebril Aabed" types in (frames 22..43), holds (43..50), backspaces (50..60)
  const fullName = "Jebril Aabed";
  let nameCount = 0;
  if (frame >= 22 && frame < 43) {
    nameCount = Math.min(fullName.length, Math.floor((frame - 22) * 0.65) + 1);
  } else if (frame >= 43 && frame < 50) {
    nameCount = fullName.length;
  } else if (frame >= 50 && frame < 60) {
    nameCount = Math.max(0, fullName.length - Math.floor((frame - 50) * 1.3));
  }

  // 4) "Your" types in (frames 60..66), holds (66..76), shrinks out (76..81)
  const yourWord = "Your";
  let yourCount = 0;
  if (frame >= 60 && frame < 66) {
    yourCount = Math.min(4, Math.floor((frame - 60) * 0.8) + 1);
  } else if (frame >= 66 && frame < 79) {
    yourCount = 4;
  }
  const yourScale = clampLerp(frame, [75, 80], [1, 0.15], easeInOutCubic);
  const yourOpacity = clampLerp(frame, [75, 80], [1, 0]);

  // 5) Cyan dot appears at silhouette crown (frames 77..84)
  const dotRadius = clampLerp(frame, [77, 83], [0, 22], easeOutExpo);

  const firstPart = fullName.slice(0, Math.min(nameCount, 6));
  const secondPart = nameCount > 6 ? fullName.slice(6, nameCount) : "";
  const showTopCursor =
    (frame >= 22 && frame < 45) ||
    (frame >= 50 && frame < 66);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.offWhite, overflow: "hidden" }}>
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
          transform: `translate(${silX}px, ${silY}px) scale(${silScale})`,
          transformOrigin: "left top",
          filter: motionBlur > 0 ? `blur(${motionBlur}px)` : undefined,
        }}
      >
        <path d={PROFILE_PATH} fill={BRAND.navy} />
        <path
          d="M163 356 C144 351 124 354 104 364 L116 408 C122 423 141 430 155 419 L166 400 M164 360 L190 355"
          fill="none"
          stroke={BRAND.navy}
          strokeWidth="5"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {(imText.length > 0 || imCursor) && (
          <g transform="translate(382, 428)">
            <text
              x="0"
              y="0"
              fill={BRAND.offWhite}
              textAnchor="middle"
              fontFamily={FONT_SANS}
              fontSize="82"
              fontWeight="700"
            >
              {imText}
            </text>
            {imCursor && (
              <rect
                x={imText.length * 22 + 8}
                y="-64"
                width="6"
                height="74"
                rx="2"
                fill={BRAND.cyan}
              />
            )}
          </g>
        )}
        {dotRadius > 0 && (
          <circle cx="330" cy="78" r={dotRadius} fill={BRAND.cyan} />
        )}
      </svg>

      {/* Upper-center typed name / "Your" */}
      {frame >= 22 && (
        <div
          style={{
            position: "absolute",
            top: 760,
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
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 3: Graphic Stylized Hazel Eye (recreated from reference, NOT photo)
// ---------------------------------------------------------------------------
const EyeScene: React.FC = () => {
  const frame = useCurrentFrame(); // 66 frames (frames 118..183)

  // Eye aperture opens vertically from thin slit (0..4), holds, then expands to fill screen (53..63)
  const openY = clampLerp(frame, [0, 4], [1, 225], easeOutExpo);
  const expandH = clampLerp(frame, [53, 63], [0, 1200], easeInOutCubic);
  const expandW = clampLerp(frame, [53, 63], [0, 800], easeInOutCubic);

  // Pupil glance (frames 5..17): center -> left -> up-right -> center
  const lookX = interpolate(
    frame,
    [5, 8, 11, 14, 17],
    [0, -90, -75, 90, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic },
  );
  const lookY = interpolate(
    frame,
    [5, 8, 11, 14, 17],
    [0, 6, -34, -28, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: easeInOutCubic },
  );

  // Iris expands (17..23), pupil narrows into vertical slit (19..24)
  const irisScale = clampLerp(frame, [17, 23], [0, 1], easeOutExpo);
  const pupilWidth = clampLerp(frame, [19, 24], [52, 17], easeInOutCubic);
  const pupilHeight = clampLerp(frame, [19, 24], [52, 148], easeInOutCubic);

  // Eye zooms smoothly (22..38), staying comfortably inside 1080px width
  const eyeScale = clampLerp(frame, [22, 38], [1, 1.14], easeInOutCubic);

  // "Software" slides in from right inside the eye (34..43)
  const wordX = clampLerp(frame, [34, 43], [520, 0], easeOutExpo);
  const wordOpacity = clampLerp(frame, [34, 38], [0, 1]);

  // Iris & pupil slide right and completely exit the eye before sclera expands
  const irisExitX = clampLerp(frame, [43, 52], [0, 640], easeInOutCubic);
  const irisVisible = frame < 53;

  const leftX = 540 - 420 - expandW;
  const rightX = 540 + 420 + expandW;
  const ctrlOffset = (openY + expandH) * 1.18;

  const eyePath = `M ${leftX} 960 Q 540 ${960 - ctrlOffset} ${rightX} 960 Q 540 ${960 + ctrlOffset} ${leftX} 960 Z`;

  // Radial hazel iris fiber angles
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
          transform: frame < 53 ? `scale(${eyeScale})` : undefined,
          transformOrigin: "50% 50%",
        }}
      >
        <defs>
          <clipPath id="eye-aperture-clip">
            <path d={eyePath} />
          </clipPath>
          {/* Natural hazel iris gradient: golden amber near pupil -> olive green outer iris */}
          <radialGradient id="hazel-iris-grad" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#D99B26" />
            <stop offset="32%" stopColor="#C8821E" />
            <stop offset="62%" stopColor="#9B7E28" />
            <stop offset="84%" stopColor="#6B7F3E" />
            <stop offset="100%" stopColor="#2A3B2C" />
          </radialGradient>
        </defs>

        {/* Crisp off-white sclera */}
        <path d={eyePath} fill={BRAND.offWhite} />

        {/* Clipped interior: iris, pupil, and "Software" word */}
        <g clipPath="url(#eye-aperture-clip)">
          {irisVisible && (
            <g transform={`translate(${540 + lookX + irisExitX}, ${960 + lookY})`}>
              {/* Base dark pupil before iris expands */}
              <circle cx="0" cy="0" r="52" fill={BRAND.navy} />

              {/* Hazel graphic iris */}
              {irisScale > 0 && (
                <g transform={`scale(${irisScale})`}>
                  <circle cx="0" cy="0" r="154" fill="url(#hazel-iris-grad)" />
                  {/* Radial hazel/amber & olive fibers */}
                  {fibers.map((deg) => (
                    <line
                      key={deg}
                      x1="0"
                      y1="0"
                      x2={Math.cos((deg * Math.PI) / 180) * 148}
                      y2={Math.sin((deg * Math.PI) / 180) * 148}
                      stroke={deg % 20 === 0 ? "#F2B84B" : "#4E6130"}
                      strokeOpacity={deg % 20 === 0 ? 0.34 : 0.3}
                      strokeWidth={deg % 30 === 0 ? 4 : 2.2}
                    />
                  ))}
                  {/* Outer limbal ring */}
                  <circle
                    cx="0"
                    cy="0"
                    r="150"
                    fill="none"
                    stroke="#1D2A24"
                    strokeWidth="9"
                  />
                  {/* Vertical slit pupil */}
                  <ellipse
                    cx="0"
                    cy="0"
                    rx={pupilWidth}
                    ry={pupilHeight}
                    fill={BRAND.navy}
                  />
                  {/* Crisp graphic catchlight */}
                  <circle cx="-44" cy="-50" r="16" fill={BRAND.offWhite} fillOpacity="0.88" />
                  <circle cx="-22" cy="-68" r="7" fill={BRAND.offWhite} fillOpacity="0.68" />
                </g>
              )}
            </g>
          )}

          {/* "Software" slides into center inside the eye */}
          {frame >= 34 && (
            <text
              x={540 + wordX}
              y="978"
              textAnchor="middle"
              fontFamily={FONT_SANS}
              fontSize="60"
              fontWeight="500"
              fill={frame < 50 ? BRAND.offWhite : BRAND.gray}
              opacity={wordOpacity}
              style={{
                textShadow:
                  frame < 50 ? "0 2px 10px rgba(11,16,32,0.55)" : undefined,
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
// Scene 4: Kinetic Role Typography on Off-White
//          "Software Engineer" -> "MERN Stack Web Developer" -> "AI Engineer"
// ---------------------------------------------------------------------------
const RoleIcon: React.FC<{ readonly kind: "code" | "stack" | "ai"; readonly opacity: number }> = ({
  kind,
  opacity,
}) => {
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
  const frame = useCurrentFrame(); // 102 frames (frames 184..285)

  // Beat 1: Software Engineer (0..35)
  // Beat 2: MERN Stack Web Developer (36..70)
  // Beat 3: AI Engineer (71..101)
  let prefix = "Software";
  let suffixTarget = "Engineer";
  let typed = 0;
  let iconKind: "code" | "stack" | "ai" = "code";
  let iconOpacity = 0;
  let showCursor = true;
  let sceneFade = 1;

  if (frame < 36) {
    prefix = "Software";
    suffixTarget = "Engineer";
    iconKind = "code";
    if (frame < 12) typed = Math.min(8, Math.floor(frame * 0.8) + 1);
    else if (frame < 26) typed = 8;
    else typed = Math.max(0, 8 - Math.floor((frame - 26) * 0.9));
    iconOpacity = clampLerp(frame, [11, 15, 25, 29], [0, 1, 1, 0]);
  } else if (frame < 71) {
    const f = frame - 36;
    prefix = "MERN Stack";
    suffixTarget = "Web Developer";
    iconKind = "stack";
    if (f < 14) typed = Math.min(13, Math.floor(f * 1.0) + 1);
    else if (f < 26) typed = 13;
    else typed = Math.max(0, 13 - Math.floor((f - 26) * 1.5));
    iconOpacity = clampLerp(f, [13, 17, 25, 29], [0, 1, 1, 0]);
  } else {
    const f = frame - 71;
    prefix = "AI";
    suffixTarget = "Engineer";
    iconKind = "ai";
    if (f < 10) typed = Math.min(8, Math.floor(f * 0.9) + 1);
    else typed = 8;
    iconOpacity = clampLerp(f, [9, 13, 25, 30], [0, 1, 1, 0]);
    showCursor = f < 14;
    sceneFade = clampLerp(f, [24, 30], [1, 0]);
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
        <span
          style={{
            fontWeight: 700,
            color: iconKind === "ai" ? BRAND.navy : BRAND.navy,
          }}
        >
          {suffixTarget.slice(0, typed)}
        </span>
        <CursorBar height={44} visible={showCursor} />
        <RoleIcon kind={iconKind} opacity={iconOpacity} />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// Scene 5: Name on Off-White -> Expanding Cyan Dot -> Real Portrait + Bottom Strip
// ---------------------------------------------------------------------------
const PortraitRevealScene: React.FC = () => {
  const frame = useCurrentFrame(); // 98 frames (frames 286..383)

  // Name fades in on off-white (0..10)
  const nameOpacity = clampLerp(frame, [0, 8], [0, 1]);

  // Cyan dot appears & expands into portrait circle (10..34)
  const dotRadius = clampLerp(frame, [10, 16], [0, 26], easeOutExpo);
  const revealRadius = clampLerp(frame, [16, 36], [26, 1280], easeInOutCubic);

  // Brief cyan tint inside opening circle (16..24)
  const cyanWashOpacity = clampLerp(frame, [16, 20, 26], [0.55, 0.38, 0]);

  // Slow portrait camera push-in
  const camScale = clampLerp(frame, [18, 97], [1.0, 1.07], easeInOutCubic);
  const camY = clampLerp(frame, [18, 97], [10, -14], easeInOutCubic);

  // Bottom overlay text fades in once portrait fills screen (38..50)
  const overlayOpacity = clampLerp(frame, [38, 48, 90, 97], [0, 1, 1, 0]);

  return (
    <AbsoluteFill style={{ backgroundColor: BRAND.offWhite, overflow: "hidden" }}>
      {/* Centered name before portrait expands */}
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

      {/* Expanding cyan dot */}
      {frame >= 10 && frame < 18 && (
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

      {/* Circular portrait reveal */}
      {frame >= 16 && (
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
          {/* Subtle dark bottom gradient for crisp lower-third readability */}
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              left: 0,
              right: 0,
              bottom: 0,
              height: 460,
              background:
                "linear-gradient(to top, rgba(11,16,32,0.92) 0%, rgba(11,16,32,0.55) 55%, transparent 100%)",
            }}
          />
          {/* Bottom name & tech stack strip matching reference */}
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
// Scene 6: Final Dark Signature Wordmark ("JEBRIL AABED.")
// ---------------------------------------------------------------------------
const FinalSignatureScene: React.FC = () => {
  const frame = useCurrentFrame(); // 66 frames (frames 384..449)
  const opacity = clampLerp(frame, [0, 14, 65], [0, 1, 1]);
  const scale = clampLerp(frame, [0, 24], [0.96, 1], easeOutExpo);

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

export const JebrilPersonalBrandIntroV2: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BRAND.navy, overflow: "hidden" }}>
    <Track name="01 Opening">
      <Sequence name="Hello + Wave" from={0} durationInFrames={34}>
        <OpeningScene />
      </Sequence>
    </Track>
    <Track name="02 Profile Silhouette">
      <Sequence name="Silhouette + I'm + Name + Your" from={34} durationInFrames={84}>
        <IdentityScene />
      </Sequence>
    </Track>
    <Track name="03 Graphic Hazel Eye">
      <Sequence name="Stylized Hazel Eye + Software" from={118} durationInFrames={66}>
        <EyeScene />
      </Sequence>
    </Track>
    <Track name="04 Role Typography">
      <Sequence name="Software Engineer / MERN / AI" from={184} durationInFrames={102}>
        <RoleTypographyScene />
      </Sequence>
    </Track>
    <Track name="05 Portrait Reveal">
      <Sequence name="Dot -> Portrait + Bottom Strip" from={286} durationInFrames={98}>
        <PortraitRevealScene />
      </Sequence>
    </Track>
    <Track name="06 Final Signature">
      <Sequence name="JEBRIL AABED." from={384} durationInFrames={66}>
        <FinalSignatureScene />
      </Sequence>
    </Track>
    <Track name="Original Soundtrack 15s">
      <Audio
        name="Original reference soundtrack (15s)"
        src={staticFile("projects/personal-brand-intro/audio/original-soundtrack-15s.wav")}
        volume={1}
        durationInFrames={450}
      />
    </Track>
  </AbsoluteFill>
);
