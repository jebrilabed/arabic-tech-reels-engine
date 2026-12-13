import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import {
  ArabicText,
  detectRtl,
} from "../../../../src/components/typography/ArabicText";
import { MINIMAL_CAPTIONS, R41_DURATION_FRAMES, SCENES } from "../timeline";

export const CARD_SURFACE = "#10172B";
export const CARD_BORDER = "rgba(244, 244, 248, 0.11)";

/**
 * Brand-locked dark-navy backdrop (#0B1020) with gentle phase-locked glows.
 */
export const BackdropGrid: React.FC = () => {
  const frame = useCurrentFrame();
  const loopAngle = (frame / R41_DURATION_FRAMES) * Math.PI * 2;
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
      <div
        style={{
          position: "absolute",
          left: 540 - 460 + glowShiftX,
          top: 580 - 460 + glowShiftY,
          width: 920,
          height: 920,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(41,221,224,0.09) 0%, rgba(11,16,32,0) 68%)",
          pointerEvents: "none",
        }}
      />
      <div
        style={{
          position: "absolute",
          left: 540 - 380 - glowShiftX * 0.7,
          top: 1320 - 380 - glowShiftY * 0.7,
          width: 760,
          height: 760,
          borderRadius: "50%",
          background:
            "radial-gradient(circle, rgba(255,173,36,0.06) 0%, rgba(11,16,32,0) 70%)",
          pointerEvents: "none",
        }}
      />
    </div>
  );
};

/**
 * Style D top segmented progression pill tracking the 6 post-hook chapters.
 */
export const TopProgressPill: React.FC = () => {
  const frame = useCurrentFrame();

  const opacity = interpolate(
    frame,
    [
      SCENES.textGrain.start - 5,
      SCENES.textGrain.start + 12,
      SCENES.closing.end - 18,
      SCENES.closing.end,
    ],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  if (opacity <= 0.01) return null;

  const activeIndex =
    frame < SCENES.synthId.start
      ? 0
      : frame < SCENES.rollout.start
        ? 1
        : frame < SCENES.limits.start
          ? 2
          : frame < SCENES.detectors.start
            ? 3
            : frame < SCENES.closing.start
              ? 4
              : 5;

  const segments = [
    { label: "01 MYTH", color: BRAND_COLORS.cyan },
    { label: "02 STATS", color: BRAND_COLORS.cyan },
    { label: "03 EU/CLOUD", color: BRAND_COLORS.orange },
    { label: "04 LIMITS", color: BRAND_COLORS.orange },
    { label: "05 GATES", color: BRAND_COLORS.cyan },
    { label: "06 ACTION", color: BRAND_COLORS.cyan },
  ];

  return (
    <div
      style={{
        position: "absolute",
        top: 170,
        left: 0,
        right: 0,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 9,
          padding: "8px 16px",
          borderRadius: 999,
          backgroundColor: "rgba(16, 23, 43, 0.90)",
          border: `1px solid ${CARD_BORDER}`,
        }}
      >
        {segments.map((seg, i) => {
          const isActive = activeIndex === i;
          const isCompleted = activeIndex > i;
          return (
            <React.Fragment key={seg.label}>
              <div style={{ display: "flex", alignItems: "center", gap: 6 }}>
                <div
                  style={{
                    width: isActive ? 20 : 8,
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
                    fontSize: 15,
                    fontWeight: isActive ? 700 : 500,
                    color: isActive
                      ? seg.color
                      : isCompleted
                        ? BRAND_COLORS.offWhite
                        : BRAND_COLORS.mutedGray,
                    letterSpacing: 0.4,
                  }}
                >
                  {seg.label}
                </span>
              </div>
              {i < segments.length - 1 ? (
                <span style={{ color: "rgba(146, 153, 170, 0.32)", fontSize: 12 }}>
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
  const parts = wordText
    .split(/([A-Za-z0-9][A-Za-z0-9._:/-]*)/g)
    .filter(Boolean);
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
  const endFadeOpacity =
    cue.end >= R41_DURATION_FRAMES - 10
      ? interpolate(
          frame,
          [R41_DURATION_FRAMES - 10, R41_DURATION_FRAMES],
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
        opacity: enterOpacity * endFadeOpacity,
        translate: `0px ${enterY}px`,
      }}
    >
      <div
        dir={isRtl ? "rtl" : "ltr"}
        lang={isRtl ? "ar" : "en"}
        style={{
          padding: "14px 28px",
          borderRadius: 18,
          backgroundColor: "rgba(16, 23, 43, 0.92)",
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
          type Group = {
            isLtrGroup: boolean;
            items: (typeof cue.words)[number][];
          };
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
              const lastItem = grp.items[grp.items.length - 1];
              const trailingMatch = lastItem.text.match(/([.,،؟!:;]+)$/);
              const trailingPunct = trailingMatch ? trailingMatch[1] : "";
              const trailingColor =
                frame >= lastItem.start && frame < lastItem.end
                  ? accentColor
                  : frame >= lastItem.end
                    ? BRAND_COLORS.offWhite
                    : "rgba(244, 244, 248, 0.56)";
              return (
                <React.Fragment key={`grp-${gIdx}`}>
                  {gIdx > 0 ? " " : null}
                  <bdi dir="ltr" style={{ unicodeBidi: "isolate" }}>
                    {grp.items.map((w, wIdx) => {
                      const cleanText =
                        wIdx === grp.items.length - 1 && trailingPunct
                          ? w.text.slice(0, -trailingPunct.length)
                          : w.text;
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
                            {cleanText}
                          </span>
                        </React.Fragment>
                      );
                    })}
                  </bdi>
                  {trailingPunct ? (
                    <span style={{ color: trailingColor, fontWeight: 600 }}>
                      {trailingPunct}
                    </span>
                  ) : null}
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
        translate: `0px ${(1 - p) * 18}px`,
      }}
    >
      <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
        <span
          style={{
            fontFamily: BRAND_FONTS.code,
            fontSize: 36,
            fontWeight: 700,
            color: accentColor,
          }}
        >
          {number}
        </span>
        <div
          style={{
            width: 52,
            height: 52,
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
      <div style={{ textAlign: "right", flex: 1, marginLeft: 16 }}>
        <ArabicText size={35} weight={700} align="right" color={accentColor}>
          {title}
        </ArabicText>
        <ArabicText
          size={22}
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

type WindowCardProps = {
  readonly title: string;
  readonly badgeText: string;
  readonly badgeKind: "official" | "illustrative" | "stock";
  readonly borderColor?: string;
  readonly glowColor?: string;
  readonly width?: number;
  readonly children: React.ReactNode;
};

/**
 * Framed dark-navy card with explicit authenticity badge.
 */
export const WindowCard: React.FC<WindowCardProps> = ({
  title,
  badgeText,
  badgeKind,
  borderColor = CARD_BORDER,
  glowColor = "rgba(41, 221, 224, 0.08)",
  width = 880,
  children,
}) => {
  const badgeColor =
    badgeKind === "official"
      ? BRAND_COLORS.cyan
      : badgeKind === "illustrative"
        ? BRAND_COLORS.orange
        : BRAND_COLORS.mutedGray;

  return (
    <div
      style={{
        width,
        borderRadius: 22,
        backgroundColor: CARD_SURFACE,
        border: `1.5px solid ${borderColor}`,
        boxShadow: `0 22px 54px rgba(0, 0, 0, 0.52), 0 0 38px ${glowColor}`,
        overflow: "hidden",
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          padding: "11px 18px",
          borderBottom: `1px solid ${CARD_BORDER}`,
          backgroundColor: "rgba(255, 255, 255, 0.025)",
        }}
      >
        <div style={{ display: "flex", gap: 8 }}>
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#FF5F56",
            }}
          />
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#FFBD2E",
            }}
          />
          <div
            style={{
              width: 11,
              height: 11,
              borderRadius: "50%",
              backgroundColor: "#27C93F",
            }}
          />
        </div>
        <span
          dir="ltr"
          style={{
            fontFamily: BRAND_FONTS.code,
            fontSize: 17,
            color: BRAND_COLORS.mutedGray,
          }}
        >
          {title}
        </span>
        <div
          dir="rtl"
          style={{
            padding: "4px 12px",
            borderRadius: 999,
            backgroundColor: `${badgeColor}18`,
            border: `1px solid ${badgeColor}66`,
            fontFamily: BRAND_FONTS.arabic,
            fontSize: 15,
            fontWeight: 600,
            color: badgeColor,
          }}
        >
          {badgeText}
        </div>
      </div>
      <div>{children}</div>
    </div>
  );
};
