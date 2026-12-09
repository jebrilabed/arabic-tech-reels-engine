import React from "react";
import { Video } from "@remotion/media";
import {
  CanvasImage,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
} from "../components/ReelChrome";
import { SurfacesPoolIcon } from "../components/Icons";

export const Scene8SharedUsage: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.shared.start, SCENES.shared.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.shared.end - 12, SCENES.shared.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const poolActive = frame >= CUES.sharedPool;
  const notSepActive = frame >= CUES.sharedNotSeparate;

  const poolP = spring({
    frame: Math.max(0, frame - CUES.sharedPool),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const surfaces = [
    {
      label: "Claude Web",
      ar: "الموقع",
      img: "projects/R7.1-Claude-Usage-Limits/claude-code-web.webp",
      cue: CUES.sharedWeb,
      fit: "cover" as const,
    },
    {
      label: "Claude Code",
      ar: "الطرفية",
      img: "projects/R7.1-Claude-Usage-Limits/claude-code-terminal.webp",
      cue: CUES.sharedCode,
      fit: "cover" as const,
    },
    {
      label: "Desktop",
      ar: "تطبيق سطح المكتب",
      img: "projects/R7.1-Claude-Usage-Limits/claude-desktop-quick-entry.png",
      cue: CUES.sharedDesktop,
      fit: "contain" as const,
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      {/* Subtle Native 9:16 Multi-Device Stock Backdrop */}
      <Video
        src={staticFile("projects/R7.1-Claude-Usage-Limits/shared-usage-visual.mp4")}
        muted
        loop
        style={{
          position: "absolute",
          top: 0,
          left: 0,
          width: 1080,
          height: 1920,
          opacity: 0.28,
        }}
      />
      <div
        style={{
          position: "absolute",
          inset: 0,
          background:
            "radial-gradient(circle at 50% 45%, rgba(11,16,32,0.58) 0%, rgba(11,16,32,0.88) 80%)",
        }}
      />

      {/* Foreground Content */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          justifyContent: "center",
          paddingBottom: 90,
          gap: 24,
        }}
      >
        <SectionHeader
          number="!"
          title="معلومة مهمة عن الحدود"
          subtitle="نفس حدود الاستخدام عبر جميع الواجهات"
          accentColor={BRAND_COLORS.orange}
          icon={<SurfacesPoolIcon size={30} color={BRAND_COLORS.orange} />}
          startFrame={SCENES.shared.start}
        />

        {/* 3 Official Anthropic Surface Cards */}
        <div
          style={{
            width: 880,
            display: "flex",
            gap: 16,
          }}
        >
          {surfaces.map((surf) => {
            const active = frame >= surf.cue;
            const p = spring({
              frame: Math.max(0, frame - surf.cue),
              fps,
              config: { damping: 14, stiffness: 210 },
            });
            return (
              <div
                key={surf.label}
                style={{
                  flex: 1,
                  padding: "14px 14px",
                  borderRadius: 20,
                  backgroundColor: CARD_SURFACE,
                  border: `1.5px solid ${
                    active ? BRAND_COLORS.cyan : CARD_BORDER
                  }`,
                  boxShadow: active
                    ? "0 14px 36px rgba(41, 221, 224, 0.14)"
                    : "none",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  opacity: active ? p : 0.2,
                  translate: `0px ${active ? (1 - p) * 18 : 14}px`,
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: 170,
                    borderRadius: 12,
                    overflow: "hidden",
                    backgroundColor: "#FAF9F5",
                    border: `1px solid ${CARD_BORDER}`,
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  <CanvasImage
                    src={staticFile(surf.img)}
                    style={{
                      width: "100%",
                      height: "100%",
                      objectFit: surf.fit,
                    }}
                  />
                </div>
                <span
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 20,
                    fontWeight: 700,
                    color: BRAND_COLORS.cyan,
                  }}
                >
                  {surf.label}
                </span>
                <ArabicText size={19} weight={600} color={BRAND_COLORS.offWhite}>
                  {surf.ar}
                </ArabicText>
              </div>
            );
          })}
        </div>

        {/* SVG Converging Arrows into 1 Unified Pool */}
        <svg width={880} height={64} viewBox="0 0 880 64" fill="none">
          <path
            d="M145 4 V30 H440 M440 4 V60 M735 4 V30 H440"
            stroke={poolActive ? BRAND_COLORS.orange : CARD_BORDER}
            strokeWidth={3}
            strokeLinecap="round"
            strokeLinejoin="round"
          />
        </svg>

        {/* Single Shared Pool Card */}
        <div
          style={{
            width: 880,
            padding: "24px 28px",
            borderRadius: 22,
            backgroundColor: poolActive
              ? "rgba(255, 173, 36, 0.12)"
              : CARD_SURFACE,
            border: `2px solid ${poolActive ? BRAND_COLORS.orange : CARD_BORDER}`,
            boxShadow: poolActive
              ? "0 20px 52px rgba(0,0,0,0.5), 0 0 38px rgba(255, 173, 36, 0.18)"
              : "none",
            display: "flex",
            flexDirection: "column",
            gap: 12,
            opacity: poolActive ? poolP : 0.25,
            scale: `${poolActive ? 0.96 + poolP * 0.04 : 0.96}`,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
            }}
          >
            <span
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 22,
                fontWeight: 700,
                color: BRAND_COLORS.orange,
              }}
            >
              1 SHARED USAGE POOL
            </span>
            <ArabicText size={30} weight={700} color={BRAND_COLORS.offWhite}>
              نفس حدود الاستخدام لحسابك
            </ArabicText>
          </div>

          <div
            style={{
              padding: "10px 16px",
              borderRadius: 12,
              backgroundColor: "rgba(11, 16, 32, 0.65)",
              border: `1px solid ${
                notSepActive ? BRAND_COLORS.orange : CARD_BORDER
              }`,
              opacity: notSepActive ? 1 : 0.3,
              textAlign: "center",
            }}
          >
            <ArabicText size={23} weight={600} color={BRAND_COLORS.orange}>
              ✕ مش لكل واجهة limit منفصل
            </ArabicText>
          </div>
        </div>
      </div>
    </div>
  );
};
