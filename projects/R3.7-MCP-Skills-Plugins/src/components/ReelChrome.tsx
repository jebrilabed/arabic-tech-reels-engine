import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import {
  ArabicText,
  detectRtl,
  tokenizeBidiText,
} from "../../../../src/components/typography/ArabicText";
import { MINIMAL_CAPTIONS, R37_DURATION_FRAMES, SCENES } from "../timeline";

export const CARD_SURFACE = "#10172B";
export const CARD_BORDER = "rgba(244, 244, 248, 0.11)";

/**
 * Seamless dark-navy backdrop with subtle grid and controlled ambient glow.
 * Phase-locked at frame 0 and R37_DURATION_FRAMES so the loop has zero jump.
 */
export const BackdropGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const loopAngle = (frame / R37_DURATION_FRAMES) * Math.PI * 2;
  const glowShiftX = Math.sin(loopAngle) * 32;
  const glowShiftY = Math.cos(loopAngle) * 24;

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        backgroundColor: BRAND_COLORS.darkNavy,
        overflow: "hidden",
      }}
    >
      {/* Subtle ambient depth glow */}
      <div
        style={{
          position: "absolute",
          left: 540 - 460 + glowShiftX,
          top: 620 - 460 + glowShiftY,
          width: 920,
          height: 920,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(41,221,224,0.085) 0%, rgba(11,16,32,0) 68%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - 380 - glowShiftX * 0.7,
          top: 1300 - 380 - glowShiftY * 0.7,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,173,36,0.055) 0%, rgba(11,16,32,0) 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Crisp minimal tech grid */}
      <svg
        width={1080}
        height={1920}
        style={{ position: "absolute", inset: 0, opacity: 0.075 }}
      >
        <defs>
          <pattern
            id="r37-grid"
            width="72"
            height="72"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M 72 0 L 0 0 0 72"
              fill="none"
              stroke={BRAND_COLORS.offWhite}
              strokeWidth="1"
            />
          </pattern>
          <radialGradient id="r37-grid-mask" cx="50%" cy="48%" r="55%">
            <stop offset="0%" stopColor="white" stopOpacity="1" />
            <stop offset="100%" stopColor="white" stopOpacity="0" />
          </radialGradient>
          <mask id="r37-mask">
            <rect width="1080" height="1920" fill="url(#r37-grid-mask)" />
          </mask>
        </defs>
        <rect
          width="1080"
          height="1920"
          fill="url(#r37-grid)"
          mask="url(#r37-mask)"
        />
      </svg>
    </div>
  );
};

/**
 * Top 3-segment concept stepper inspired by the reference video's top bar.
 */
export const TopProgressPill: React.FC = () => {
  const frame = useCurrentFrame();

  // Visible from Scene 2 through Scene 6, gently fades out in Scene 7 for clean loop
  const opacity = interpolate(
    frame,
    [
      SCENES.concepts.start - 5,
      SCENES.concepts.start + 12,
      SCENES.ending.start,
      SCENES.ending.start + 25,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  if (opacity <= 0.01) return null;

  const activeIndex =
    frame < SCENES.skills.start
      ? frame >= SCENES.mcp.start
        ? 0
        : -1
      : frame < SCENES.plugins.start
        ? 1
        : frame < SCENES.rule.start
          ? 2
          : 3;

  const segments = [
    { label: "MCP", color: BRAND_COLORS.cyan },
    { label: "SKILLS", color: BRAND_COLORS.offWhite },
    { label: "PLUGINS", color: BRAND_COLORS.orange },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 170,
        left: 0,
        right: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        gap: 10,
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 10,
          padding: "8px 18px",
          borderRadius: 999,
          backgroundColor: "rgba(16, 23, 43, 0.85)",
          border: `1px solid ${CARD_BORDER}`,
        }}
      >
        {segments.map((seg, i) => {
          const isActive = activeIndex === i;
          const isCompleted = activeIndex > i;
          return (
            <React.Fragment key={seg.label}>
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  gap: 7,
                }}
              >
                <div
                  style={{
                    width: isActive ? 28 : 18,
                    height: 5,
                    borderRadius: 999,
                    backgroundColor:
                      isActive || isCompleted
                        ? seg.color
                        : "rgba(146, 153, 170, 0.28)",
                  }}
                />
                <span
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 17,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive
                      ? seg.color
                      : isCompleted
                        ? BRAND_COLORS.offWhite
                        : BRAND_COLORS.mutedGray,
                    letterSpacing: 0.6,
                  }}
                >
                  {seg.label}
                </span>
              </div>
              {i < segments.length - 1 ? (
                <span
                  style={{
                    color: "rgba(146, 153, 170, 0.35)",
                    fontSize: 14,
                  }}
                >
                  ·
                </span>
              ) : null}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

const renderMixedToken = (
  wordText: string,
  color: string,
  isCurrent: boolean,
) => {
  const parts = wordText.split(/([A-Za-z0-9][A-Za-z0-9._:/-]*)/g).filter(Boolean);
  return parts.map((part, idx) => {
    const isLatin = /^[A-Za-z0-9]/.test(part);
    if (isLatin) {
      return (
        <bdi
          key={`${part}-${idx}`}
          dir="ltr"
          style={{
            unicodeBidi: "isolate",
            fontFamily: BRAND_FONTS.code,
            color,
            fontWeight: 700,
          }}
        >
          {part}
        </bdi>
      );
    }
    return (
      <span
        key={`${part}-${idx}`}
        style={{
          color,
          fontWeight: isCurrent ? 700 : 600,
        }}
      >
        {part}
      </span>
    );
  });
};

/**
 * Word-level synchronized Arabic/English caption pill in the lower safe zone.
 */
export const MinimalCaptionPill: React.FC = () => {
  const frame = useCurrentFrame();
  const cue = MINIMAL_CAPTIONS.find((c) => frame >= c.start && frame < c.end);
  if (!cue) return null;

  const localFrame = frame - cue.start;
  const enterOpacity = interpolate(localFrame, [0, 4], [0, 1], {
    extrapolateRight: "clamp",
  });
  const loopExitOpacity =
    cue.end >= R37_DURATION_FRAMES
      ? interpolate(
          frame,
          [R37_DURATION_FRAMES - 8, R37_DURATION_FRAMES],
          [1, 0],
          { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
        )
      : 1;
  const enterY = interpolate(localFrame, [0, 5], [8, 0], {
    extrapolateRight: "clamp",
  });

  const accentColor =
    cue.accent === "orange"
      ? BRAND_COLORS.orange
      : cue.accent === "white"
        ? BRAND_COLORS.offWhite
        : BRAND_COLORS.cyan;

  const isRtl = detectRtl(cue.text);

  return (
    <div
      style={{
        position: "absolute",
        top: 1495,
        left: 72,
        right: 72,
        display: "flex",
        justifyContent: "center",
        pointerEvents: "none",
        opacity: enterOpacity * loopExitOpacity,
        transform: `translateY(${enterY}px)`,
      }}
    >
      <div
        dir={isRtl ? "rtl" : "ltr"}
        lang={isRtl ? "ar" : "en"}
        style={{
          padding: "14px 28px",
          borderRadius: 18,
          backgroundColor: "rgba(16, 23, 43, 0.90)",
          border: `1px solid ${CARD_BORDER}`,
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.45)",
          fontFamily: BRAND_FONTS.arabic,
          fontSize: 33,
          fontWeight: 600,
          lineHeight: 1.4,
          color: BRAND_COLORS.offWhite,
          textAlign: "center",
          maxWidth: 920,
        }}
      >
        {(() => {
          // Group consecutive pure-LTR words into one <bdi dir="ltr"> so "Claude Code" never reverses
          type Group = { isLtrGroup: boolean; items: typeof cue.words[number][] };
          const groups: Group[] = [];
          for (const w of cue.words) {
            const last = groups[groups.length - 1];
            if (w.isLtr && last && last.isLtrGroup) {
              last.items.push(w);
            } else {
              groups.push({ isLtrGroup: w.isLtr, items: [w] });
            }
          }
          return groups.map((grp, gIdx) => {
            if (grp.isLtrGroup) {
              return (
                <React.Fragment key={`grp-${gIdx}`}>
                  {gIdx > 0 ? " " : null}
                  <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    {grp.items.map((w, wIdx) => {
                      const isCurrent = frame >= w.start && frame < w.end;
                      const isSpoken = frame >= w.end;
                      const color = isCurrent
                        ? accentColor
                        : isSpoken
                          ? BRAND_COLORS.offWhite
                          : "rgba(244, 244, 248, 0.56)";
                      return (
                        <React.Fragment key={`${w.text}-${w.start}-${wIdx}`}>
                          {wIdx > 0 ? " " : null}
                          <span
                            style={{
                              fontFamily: BRAND_FONTS.code,
                              color,
                              fontWeight: 700,
                            }}
                          >
                            {w.text}
                          </span>
                        </React.Fragment>
                      );
                    })}
                  </bdi>
                </React.Fragment>
              );
            }
            const w = grp.items[0];
            const isCurrent = frame >= w.start && frame < w.end;
            const isSpoken = frame >= w.end;
            const color = isCurrent
              ? accentColor
              : isSpoken
                ? BRAND_COLORS.offWhite
                : "rgba(244, 244, 248, 0.56)";
            return (
              <React.Fragment key={`${w.text}-${w.start}-${gIdx}`}>
                {gIdx > 0 ? " " : null}
                {renderMixedToken(w.text, color, isCurrent)}
              </React.Fragment>
            );
          });
        })()}
      </div>
    </div>
  );
};

type SectionHeaderProps = {
  readonly number: string;
  readonly title: string;
  readonly subtitle: string;
  readonly accentColor: string;
  readonly icon: React.ReactNode;
  readonly startFrame?: number;
};

export const SectionHeader: React.FC<SectionHeaderProps> = ({
  number,
  title,
  subtitle,
  accentColor,
  icon,
  startFrame = 0,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const p = spring({
    frame: Math.max(0, frame - startFrame),
    fps,
    config: { damping: 16, stiffness: 190 },
  });

  return (
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        width: 880,
        padding: "18px 24px",
        borderRadius: 22,
        backgroundColor: CARD_SURFACE,
        border: `1px solid ${CARD_BORDER}`,
        boxShadow: "0 16px 40px rgba(0,0,0,0.35)",
        opacity: p,
        transform: `translateY(${(1 - p) * 18}px)`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span
          style={{
            fontFamily: BRAND_FONTS.code,
            fontSize: 38,
            fontWeight: 700,
            color: accentColor,
          }}
        >
          {number}
        </span>
        <div
          style={{
            width: 54,
            height: 54,
            borderRadius: 14,
            backgroundColor: "rgba(255,255,255,0.04)",
            border: `1px solid ${CARD_BORDER}`,
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          {icon}
        </div>
      </div>
      <div style={{ textAlign: "right" }}>
        <ArabicText size={38} weight={700} align="right" color={accentColor}>
          {title}
        </ArabicText>
        <ArabicText
          size={23}
          weight={500}
          align="right"
          color={BRAND_COLORS.mutedGray}
        >
          {subtitle}
        </ArabicText>
      </div>
    </div>
  );
};

type TerminalWindowProps = {
  readonly title?: string;
  readonly borderColor?: string;
  readonly glowColor?: string;
  readonly children: React.ReactNode;
  readonly width?: number;
};

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  title = "claude — ~/workspace",
  borderColor = CARD_BORDER,
  glowColor = "rgba(41, 221, 224, 0.08)",
  children,
  width = 880,
}) => (
  <div
    style={{
      width,
      borderRadius: 22,
      backgroundColor: CARD_SURFACE,
      border: `1.5px solid ${borderColor}`,
      boxShadow: `0 24px 60px rgba(0, 0, 0, 0.55), 0 0 44px ${glowColor}`,
      overflow: "hidden",
    }}
  >
    {/* macOS-style title bar */}
    <div
      style={{
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        padding: "14px 20px",
        borderBottom: `1px solid ${CARD_BORDER}`,
        backgroundColor: "rgba(255, 255, 255, 0.025)",
      }}
    >
      <div style={{ display: "flex", gap: 9 }}>
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#FF5F56",
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#FFBD2E",
          }}
        />
        <div
          style={{
            width: 12,
            height: 12,
            borderRadius: "50%",
            backgroundColor: "#27C93F",
          }}
        />
      </div>
      <span
        style={{
          fontFamily: BRAND_FONTS.code,
          fontSize: 20,
          color: BRAND_COLORS.mutedGray,
        }}
      >
        {title}
      </span>
      <div style={{ width: 48 }} />
    </div>
    <div style={{ padding: "24px 26px" }}>{children}</div>
  </div>
);
