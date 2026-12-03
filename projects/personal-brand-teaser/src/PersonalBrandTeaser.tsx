import React from "react";
import { Audio } from "@remotion/media";
import {
  AbsoluteFill,
  Easing,
  OffthreadVideo,
  Sequence,
  Track,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";

const BRAND = {
  navy: "#0B1020",
  deepDark: "#050811",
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

// Exact measured phone-ring pulse frames in reference-music.mp3 (0.62s .. 1.28s)
const RING_PULSE_FRAMES = [19, 22, 24, 27, 30, 33, 35, 38] as const;

// ---------------------------------------------------------------------------
// SCENE 1 (frames 0..108): INCOMING CALL ("JEBRIL AABED")
// Visible from frame 1; rings & pulses locked to the 8 phone tones (f19..f38),
// Answer flash on the 2.30s (f69) hit, then clean fade through 2.7s-3.5s pause
// ---------------------------------------------------------------------------
const Scene01IncomingCall: React.FC = () => {
  const frame = useCurrentFrame(); // 109 frames (0..108)
  const { fps } = useVideoConfig();

  // Card present from frame 0 with subtle breath-in
  const cardScale = clampLerp(frame, [0, 18, 69], [0.96, 1, 1.015], easeOutExpo);
  const exitOpacity = clampLerp(frame, [88, 106], [1, 0], easeInOutCubic);

  // "INCOMING CALL" snaps sharp on first ring tone (f18)
  const statusOpacity = clampLerp(frame, [0, 10, 18, 21], [0.35, 0.55, 1, 1]);

  // "JEBRIL AABED" reveals cleanly on ring pulse 4 (f27 = 0.90s)
  const nameSpring = spring({
    frame: Math.max(0, frame - 27),
    fps,
    config: { damping: 16, stiffness: 200, mass: 0.75 },
  });
  const nameOpacity = frame < 27 ? 0 : clampLerp(frame, [27, 32], [0, 1]);
  const nameY = frame < 27 ? 18 : interpolate(nameSpring, [0, 1], [18, 0]);

  // Decline & Answer buttons settle on final ring pulse (f36..f42)
  const actionsOpacity = clampLerp(frame, [35, 42], [0, 1]);
  const actionsY = clampLerp(frame, [35, 42], [24, 0], easeOutExpo);

  // Pulse energy driven directly by the 8 measured ring-tone hits
  let ringEnergy = 0;
  for (const pf of RING_PULSE_FRAMES) {
    const dist = frame - pf;
    if (dist >= 0 && dist < 4) {
      ringEnergy = Math.max(ringEnergy, 1 - dist / 4);
    }
  }

  // Concentric ripples bloom at f19 (first ring) and f29 (mid ring) and f69 (2.30s hit)
  const waveA = frame >= 19 ? clampLerp(frame, [19, 44], [0, 1]) : 0;
  const waveB = frame >= 29 ? clampLerp(frame, [29, 54], [0, 1]) : 0;
  const answerHit = frame >= 69 ? clampLerp(frame, [69, 71, 82], [0, 1, 0]) : 0;

  const vibeAngle = ringEnergy * Math.sin(frame * 2.8) * 5;
  const answerScale = 1 + answerHit * 0.16;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.deepDark,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 42%, rgba(41,221,224,0.14), rgba(11,16,32,0.96) 64%)",
          opacity: exitOpacity,
        }}
      />

      {/* Brief cyan impact glow when Answer flashes on 2.30s hit */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: BRAND.cyan,
          opacity: answerHit * 0.12,
        }}
      />

      <div
        style={{
          width: 860,
          height: 1460,
          borderRadius: 56,
          backgroundColor: "rgba(11, 16, 32, 0.9)",
          border: `1.5px solid rgba(41, 221, 224, ${0.18 + ringEnergy * 0.28})`,
          boxShadow: "0 40px 120px rgba(0, 0, 0, 0.72)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "110px 60px 130px",
          transform: `scale(${cardScale})`,
          opacity: exitOpacity,
        }}
      >
        {/* Top status */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 12,
            fontFamily: FONT_SANS,
            fontSize: 24,
            fontWeight: 700,
            letterSpacing: 6,
            color: BRAND.cyan,
            opacity: statusOpacity,
          }}
        >
          <span
            aria-hidden="true"
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: BRAND.cyan,
              transform: `scale(${1 + ringEnergy * 0.45})`,
            }}
          />
          INCOMING CALL
        </div>

        {/* Center identity & beat-driven concentric rings */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <div
            style={{
              position: "relative",
              width: 240,
              height: 240,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              marginBottom: 68,
            }}
          >
            {waveA > 0 && waveA < 1 && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: `2.5px solid ${BRAND.cyan}`,
                  transform: `scale(${1 + waveA * 0.85})`,
                  opacity: (1 - waveA) * 0.7,
                }}
              />
            )}
            {waveB > 0 && waveB < 1 && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: `2px solid ${BRAND.orange}`,
                  transform: `scale(${1 + waveB * 0.85})`,
                  opacity: (1 - waveB) * 0.5,
                }}
              />
            )}
            {answerHit > 0 && (
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  borderRadius: "50%",
                  border: `3px solid ${BRAND.cyan}`,
                  transform: `scale(${1 + (1 - answerHit) * 0.6})`,
                  opacity: answerHit * 0.8,
                }}
              />
            )}

            <div
              style={{
                width: 220,
                height: 220,
                borderRadius: "50%",
                backgroundColor: BRAND.navy,
                border: `2.5px solid ${BRAND.cyan}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontFamily: FONT_SANS,
                fontSize: 72,
                fontWeight: 800,
                letterSpacing: 6,
                color: BRAND.offWhite,
                transform: `scale(${1 + ringEnergy * 0.04})`,
              }}
            >
              JA
            </div>
          </div>

          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 70,
              fontWeight: 800,
              letterSpacing: 8,
              color: BRAND.offWhite,
              textAlign: "center",
              lineHeight: 1.1,
              opacity: nameOpacity,
              transform: `translateY(${nameY}px)`,
            }}
          >
            JEBRIL AABED
          </div>
        </div>

        {/* Bottom Decline / Answer buttons */}
        <div
          style={{
            width: "100%",
            display: "flex",
            justifyContent: "space-around",
            alignItems: "center",
            padding: "0 50px",
            opacity: actionsOpacity,
            transform: `translateY(${actionsY}px)`,
          }}
        >
          <div
            style={{
              width: 132,
              height: 132,
              borderRadius: "50%",
              backgroundColor: "rgba(146, 153, 170, 0.14)",
              border: "1.5px solid rgba(146, 153, 170, 0.4)",
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
              <path
                d="M4 14.5c4.5-3.5 11.5-3.5 16 0l-1.8 3.2c-.5.8-1.5 1-2.3.5l-2-.9c-.6-.3-1-.9-1-1.6v-.9c-.6-.1-1.2-.1-1.8 0v.9c0 .7-.4 1.3-1 1.6l-2 .9c-.8.5-1.8.3-2.3-.5L4 14.5z"
                fill={BRAND.gray}
              />
            </svg>
          </div>

          <div
            style={{
              width: 132,
              height: 132,
              borderRadius: "50%",
              backgroundColor: BRAND.cyan,
              boxShadow:
                answerHit > 0
                  ? `0 0 ${45 * answerHit}px rgba(41, 221, 224, 0.9)`
                  : undefined,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
              transform: `rotate(${vibeAngle}deg) scale(${answerScale})`,
            }}
          >
            <svg width="46" height="46" viewBox="0 0 24 24" fill="none">
              <path
                d="M6.6 10.8c1.4 2.8 3.8 5.2 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.1.4 2.3.6 3.6.6.6 0 1 .4 1 1V20c0 .6-.4 1-1 1C10.6 21 3 13.4 3 4c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.3 0 .7-.2 1l-2.3 2.2z"
                fill={BRAND.navy}
              />
            </svg>
          </div>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// SCENE 2 (frames 109..190): ARE / YOU / READY?
// Beat 1 f109 (3.63s): ARE | Beat 2 f136 (4.52s): YOU | Beat 3 f163 (5.42s): READY?
// ---------------------------------------------------------------------------
const Scene02AreYouReady: React.FC = () => {
  const frame = useCurrentFrame(); // 82 frames (global 109..190)
  const { fps } = useVideoConfig();

  // Segment A: ARE (local 0..26, global 109..135)
  const areIn = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 220, mass: 0.75 },
  });
  const areScale = interpolate(areIn, [0, 1], [1.26, 1]);
  const areClip = clampLerp(frame, [0, 6], [50, 0], easeOutExpo);
  const areChroma = clampLerp(frame, [0, 5], [9, 0], easeOutExpo);
  const areFlash = clampLerp(frame, [0, 2, 5], [0.16, 0.06, 0]);

  // Segment B: YOU (local 27..53, global 136..162)
  const yf = frame - 27;
  const youX = yf >= 0 ? clampLerp(yf, [0, 8], [-680, 0], easeOutExpo) : 0;
  const youBlur = yf >= 0 ? clampLerp(yf, [0, 4, 9], [18, 8, 0]) : 0;
  const youStretch = yf >= 0 ? clampLerp(yf, [0, 6, 11], [1.3, 1.07, 1]) : 1;
  const streakX = yf >= 0 ? clampLerp(yf, [0, 11], [-900, 1100], easeOutExpo) : 0;
  const streakOp = yf >= 0 ? clampLerp(yf, [0, 4, 12], [0, 0.9, 0]) : 0;

  // Segment C: READY? (local 54..81, global 163..190, holds through 6.0s drop)
  const rf = frame - 54;
  const readyIn = spring({
    frame: Math.max(0, rf),
    fps,
    config: { damping: 12, stiffness: 220, mass: 0.75 },
  });
  const readyScale = rf >= 0 ? interpolate(readyIn, [0, 1], [1.4, 1]) : 1;
  const qSpring = spring({
    frame: Math.max(0, rf - 3),
    fps,
    config: { damping: 11, stiffness: 190, mass: 0.7 },
  });
  const qRot = rf >= 0 ? interpolate(qSpring, [0, 1], [22, 0]) : 0;
  const qScale = rf >= 0 ? interpolate(qSpring, [0, 1], [0.4, 1]) : 0;
  const readyFlash = rf >= 0 ? clampLerp(rf, [0, 2, 5], [0.22, 0.07, 0]) : 0;
  const readyExit = rf >= 21 ? clampLerp(rf, [21, 27], [1, 0]) : 1;

  return (
    <AbsoluteFill
      style={{
        backgroundColor: frame < 27 ? BRAND.deepDark : frame < 54 ? BRAND.navy : BRAND.deepDark,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      {/* Flash layer */}
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: frame < 27 ? BRAND.cyan : BRAND.offWhite,
          opacity: frame < 27 ? areFlash : readyFlash,
        }}
      />

      {frame < 27 && (
        <div
          style={{
            position: "relative",
            transform: `scale(${areScale})`,
            clipPath: `inset(${areClip}% 0 ${areClip}% 0)`,
          }}
        >
          {areChroma > 0.2 && (
            <>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  fontFamily: FONT_SANS,
                  fontSize: 172,
                  fontWeight: 900,
                  letterSpacing: 14,
                  color: BRAND.cyan,
                  opacity: 0.45,
                  transform: `translateX(${-areChroma}px)`,
                }}
              >
                ARE
              </div>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  fontFamily: FONT_SANS,
                  fontSize: 172,
                  fontWeight: 900,
                  letterSpacing: 14,
                  color: BRAND.orange,
                  opacity: 0.4,
                  transform: `translateX(${areChroma}px)`,
                }}
              >
                ARE
              </div>
            </>
          )}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 172,
              fontWeight: 900,
              letterSpacing: 14,
              color: BRAND.offWhite,
              lineHeight: 1,
            }}
          >
            ARE
          </div>
        </div>
      )}

      {frame >= 27 && frame < 54 && (
        <>
          <div
            aria-hidden="true"
            style={{
              position: "absolute",
              width: 440,
              height: 3,
              background: `linear-gradient(90deg, transparent, ${BRAND.cyan}, transparent)`,
              transform: `translateX(${streakX}px) translateY(96px)`,
              opacity: streakOp,
            }}
          />
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 186,
              fontWeight: 900,
              letterSpacing: 10,
              color: BRAND.offWhite,
              lineHeight: 1,
              transform: `translateX(${youX}px) scaleX(${youStretch})`,
              filter: youBlur > 0.3 ? `blur(${youBlur}px)` : undefined,
            }}
          >
            YOU
          </div>
        </>
      )}

      {frame >= 54 && (
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            opacity: readyExit,
            transform: `scale(${readyScale})`,
          }}
        >
          <div style={{ display: "flex", alignItems: "baseline" }}>
            <span
              style={{
                fontFamily: FONT_SANS,
                fontSize: 148,
                fontWeight: 900,
                letterSpacing: 6,
                color: BRAND.offWhite,
                lineHeight: 1,
              }}
            >
              READY
            </span>
            <span
              style={{
                display: "inline-block",
                fontFamily: FONT_SANS,
                fontSize: 194,
                fontWeight: 900,
                color: BRAND.cyan,
                marginLeft: 8,
                lineHeight: 0.9,
                transform: `scale(${qScale}) rotate(${qRot}deg)`,
                transformOrigin: "30% 80%",
              }}
            >
              ?
            </span>
          </div>
          <div
            aria-hidden="true"
            style={{
              marginTop: 28,
              width: clampLerp(rf, [6, 18], [0, 140], easeOutExpo),
              height: 3,
              backgroundColor: BRAND.orange,
            }}
          />
        </div>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// SCENE 3 (frames 191..304): SOMETHING / BIG / IS / COMING
// Beat 4 f191 (6.35s): SOMETHING | Heavy Bass f211 (7.04s): BIG (impact + shake)
// Beat 5 f236 (7.88s): IS | Beat 6 f266 (8.87s): COMING + pulse f291 (9.70s)
// ---------------------------------------------------------------------------
const Scene03SomethingBigIsComing: React.FC = () => {
  const frame = useCurrentFrame(); // 114 frames (global 191..304)
  const { fps } = useVideoConfig();

  // Part A: SOMETHING (local 0..19, global 191..210)
  const sf = frame;
  const someScale = clampLerp(sf, [0, 8, 19], [0.88, 1.0, 1.04], easeOutExpo);
  const someGlitch = sf < 4;
  const sliceShift = someGlitch ? (sf % 2 === 0 ? 15 : -13) : 0;

  // Part B: BIG (local 20..44, global 211..235 — strongest bass onset at 7.04s)
  const bf = frame - 20;
  const bigSlam = spring({
    frame: Math.max(0, bf),
    fps,
    config: { damping: 11, stiffness: 270, mass: 0.7 },
  });
  const bigScale = bf >= 0 ? interpolate(bigSlam, [0, 1], [0.6, 1.04]) : 1;
  const shakeDecay = bf >= 0 ? clampLerp(bf, [0, 8], [1, 0]) : 0;
  const shakeX = Math.sin(bf * 2.9) * 14 * shakeDecay;
  const shakeY = Math.cos(bf * 3.7) * 10 * shakeDecay;
  const bigFlash = bf >= 0 ? clampLerp(bf, [0, 2, 5], [0.28, 0.08, 0]) : 0;
  const bigChroma = bf >= 0 ? clampLerp(bf, [0, 6], [10, 0], easeOutExpo) : 0;

  // Part C: IS (local 45..74, global 236..265) -> COMING (local 75..113, global 266..304)
  const inf = frame - 45;
  const isOpacity = inf >= 0 ? clampLerp(inf, [0, 5], [0, 1]) : 0;
  const isY = inf >= 0 ? clampLerp(inf, [26, 36], [0, -96], easeInOutCubic) : 0;

  const cf = frame - 75;
  const comingClip = cf >= 0 ? clampLerp(cf, [0, 9], [100, 0], easeOutExpo) : 100;
  const comingY = cf >= 0 ? clampLerp(cf, [0, 9], [66, 0], easeOutExpo) : 66;
  const barW = cf >= 0 ? clampLerp(cf, [4, 18], [0, 420], easeOutExpo) : 0;
  // Extra pulse right on global f291 (local 100 = 9.70s beat)
  const pulse291 = frame >= 100 ? clampLerp(frame, [100, 102, 108], [0, 0.06, 0]) : 0;
  const exitOp = clampLerp(frame, [106, 113], [1, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: bf >= 0 && bf < 25 ? BRAND.deepDark : BRAND.navy,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        opacity: exitOp,
      }}
    >
      {bf >= 0 && bf < 25 && (
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            backgroundColor: BRAND.offWhite,
            opacity: bigFlash,
          }}
        />
      )}

      {frame < 20 && (
        <div style={{ position: "relative", transform: `scale(${someScale})` }}>
          {someGlitch && (
            <>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  fontFamily: FONT_SANS,
                  fontSize: 118,
                  fontWeight: 900,
                  letterSpacing: 6,
                  color: BRAND.cyan,
                  clipPath: "inset(0 0 52% 0)",
                  transform: `translateX(${sliceShift}px)`,
                }}
              >
                SOMETHING
              </div>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  fontFamily: FONT_SANS,
                  fontSize: 118,
                  fontWeight: 900,
                  letterSpacing: 6,
                  color: BRAND.orange,
                  clipPath: "inset(50% 0 0 0)",
                  transform: `translateX(${-sliceShift}px)`,
                }}
              >
                SOMETHING
              </div>
            </>
          )}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 118,
              fontWeight: 900,
              letterSpacing: 6,
              color: BRAND.offWhite,
              lineHeight: 1,
            }}
          >
            SOMETHING
          </div>
        </div>
      )}

      {frame >= 20 && frame < 45 && (
        <div
          style={{
            position: "relative",
            transform: `translate(${shakeX}px, ${shakeY}px) scale(${bigScale})`,
          }}
        >
          {bigChroma > 0.3 && (
            <>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  fontFamily: FONT_SANS,
                  fontSize: 320,
                  fontWeight: 900,
                  letterSpacing: 12,
                  color: BRAND.cyan,
                  opacity: 0.55,
                  transform: `translateX(${-bigChroma}px)`,
                }}
              >
                BIG
              </div>
              <div
                aria-hidden="true"
                style={{
                  position: "absolute",
                  inset: 0,
                  fontFamily: FONT_SANS,
                  fontSize: 320,
                  fontWeight: 900,
                  letterSpacing: 12,
                  color: BRAND.orange,
                  opacity: 0.5,
                  transform: `translateX(${bigChroma}px)`,
                }}
              >
                BIG
              </div>
            </>
          )}
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 320,
              fontWeight: 900,
              letterSpacing: 12,
              color: BRAND.offWhite,
              lineHeight: 1,
            }}
          >
            BIG
          </div>
        </div>
      )}

      {frame >= 45 && (
        <AbsoluteFill
          style={{
            justifyContent: "center",
            alignItems: "center",
            transform: `scale(${1 + pulse291})`,
          }}
        >
          <div
            style={{
              fontFamily: FONT_SANS,
              fontSize: 102,
              fontWeight: 700,
              letterSpacing: 22,
              color: BRAND.gray,
              opacity: isOpacity,
              transform: `translateY(${isY}px)`,
            }}
          >
            IS
          </div>

          {frame >= 75 && (
            <div
              style={{
                position: "absolute",
                top: 945,
                left: 0,
                right: 0,
                clipPath: `inset(0 0 ${comingClip}% 0)`,
                transform: `translateY(${comingY}px)`,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  fontFamily: FONT_SANS,
                  fontSize: 146,
                  fontWeight: 900,
                  letterSpacing: 10,
                  color: BRAND.offWhite,
                  lineHeight: 1,
                }}
              >
                COMING
              </div>
              <div
                aria-hidden="true"
                style={{
                  margin: "26px auto 0",
                  width: barW,
                  height: 4,
                  backgroundColor: BRAND.orange,
                }}
              />
            </div>
          )}
        </AbsoluteFill>
      )}
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// SCENE 4 (frames 305..388): EYE REVEAL (eye-shot.mp4)
// Enters on the 10.17s quiet drop and flows smoothly with the 10.5s-12.8s
// orchestral string swell; natural blink & iris preserved, slow push-in only
// ---------------------------------------------------------------------------
const Scene04EyeReveal: React.FC = () => {
  const frame = useCurrentFrame(); // 84 frames (global 305..388)

  const fadeIn = clampLerp(frame, [0, 9], [0, 1], easeInOutCubic);
  const fadeOut = clampLerp(frame, [77, 83], [1, 0], easeInOutCubic);
  const pushScale = clampLerp(frame, [0, 83], [1.01, 1.11], easeInOutCubic);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#000000",
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
        opacity: fadeIn * fadeOut,
      }}
    >
      <div
        style={{
          position: "relative",
          width: 1080,
          height: 608,
          overflow: "hidden",
          transform: `scale(${pushScale})`,
          transformOrigin: "50% 50%",
        }}
      >
        <OffthreadVideo
          src={staticFile("assets/teaser/eye-shot.mp4")}
          muted
          startFrom={10}
          style={{
            width: 1080,
            height: 608,
            objectFit: "cover",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "linear-gradient(to bottom, #000000 0%, transparent 18%, transparent 82%, #000000 100%)",
          }}
        />
        <div
          aria-hidden="true"
          style={{
            position: "absolute",
            inset: 0,
            background:
              "radial-gradient(ellipse at 50% 50%, transparent 56%, rgba(0,0,0,0.75) 100%)",
          }}
        />
      </div>
    </AbsoluteFill>
  );
};

// ---------------------------------------------------------------------------
// SCENE 5 (frames 389..449): FINAL DATE REVEAL ("11 / 12 / 2026" · "MY INTRO VIDEO")
// Lands on the 12.97s bass hit -> locks sharp on 13.13s climax peak (f394)
// "MY INTRO VIDEO" enters on 13.53s string resolution and holds to 15.000s
// ---------------------------------------------------------------------------
const Scene05FinalDate: React.FC = () => {
  const frame = useCurrentFrame(); // 61 frames (global 389..449)
  const { fps } = useVideoConfig();

  const dateSpring = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 200, mass: 0.8 },
  });
  const scale = interpolate(dateSpring, [0, 1], [1.14, 1]);
  const clipPct = clampLerp(frame, [0, 7], [100, 0], easeOutExpo);
  const lineW = clampLerp(frame, [5, 18], [0, 260], easeOutExpo);
  const subOpacity = clampLerp(frame, [15, 25], [0, 1]);
  const subY = clampLerp(frame, [15, 25], [16, 0], easeOutExpo);
  const climaxFlash = clampLerp(frame, [4, 5, 10], [0, 0.12, 0]);

  return (
    <AbsoluteFill
      style={{
        backgroundColor: BRAND.navy,
        justifyContent: "center",
        alignItems: "center",
        overflow: "hidden",
      }}
    >
      <div
        aria-hidden="true"
        style={{
          position: "absolute",
          inset: 0,
          backgroundColor: BRAND.cyan,
          opacity: climaxFlash,
        }}
      />

      <div
        style={{
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          transform: `scale(${scale})`,
        }}
      >
        <div
          style={{
            clipPath: `inset(${clipPct}% 0 0 0)`,
            fontFamily: FONT_SANS,
            fontSize: 108,
            fontWeight: 900,
            letterSpacing: 6,
            lineHeight: 1.05,
            textAlign: "center",
          }}
        >
          <span style={{ color: BRAND.offWhite }}>11</span>
          <span style={{ color: BRAND.cyan, margin: "0 18px" }}>/</span>
          <span style={{ color: BRAND.offWhite }}>12</span>
          <span style={{ color: BRAND.cyan, margin: "0 18px" }}>/</span>
          <span style={{ color: BRAND.offWhite }}>2026</span>
        </div>

        <div
          aria-hidden="true"
          style={{
            width: lineW,
            height: 3,
            backgroundColor: BRAND.orange,
            marginTop: 36,
            marginBottom: 32,
          }}
        />

        <div
          style={{
            fontFamily: FONT_SANS,
            fontSize: 30,
            fontWeight: 700,
            letterSpacing: 11,
            color: BRAND.gray,
            opacity: subOpacity,
            transform: `translateY(${subY}px)`,
          }}
        >
          MY INTRO VIDEO
        </div>
      </div>
    </AbsoluteFill>
  );
};

export const PersonalBrandTeaser: React.FC = () => (
  <AbsoluteFill style={{ backgroundColor: BRAND.deepDark, overflow: "hidden" }}>
    <Track name="01 Incoming Call">
      <Sequence name="JEBRIL AABED Incoming Call" from={0} durationInFrames={109}>
        <Scene01IncomingCall />
      </Sequence>
    </Track>
    <Track name="02 ARE YOU READY?">
      <Sequence name="ARE / YOU / READY?" from={109} durationInFrames={82}>
        <Scene02AreYouReady />
      </Sequence>
    </Track>
    <Track name="03 SOMETHING BIG IS COMING">
      <Sequence name="SOMETHING BIG IS COMING" from={191} durationInFrames={114}>
        <Scene03SomethingBigIsComing />
      </Sequence>
    </Track>
    <Track name="04 Eye Reveal">
      <Sequence name="Cinematic Eye Reveal" from={305} durationInFrames={84}>
        <Scene04EyeReveal />
      </Sequence>
    </Track>
    <Track name="05 Date Reveal">
      <Sequence name="11 / 12 / 2026 · MY INTRO VIDEO" from={389} durationInFrames={61}>
        <Scene05FinalDate />
      </Sequence>
    </Track>

    <Track name="Original Reference Soundtrack">
      <Audio
        name="reference-music.mp3"
        src={staticFile("assets/teaser/reference-music.mp3")}
        volume={1}
        durationInFrames={450}
      />
    </Track>
  </AbsoluteFill>
);
