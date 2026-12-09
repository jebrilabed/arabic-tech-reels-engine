import React from "react";
import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
} from "../components/ReelChrome";
import {
  AccessCardIcon,
  CalendarIcon,
  ClaudeSparkIcon,
  EmailIcon,
  FilesIcon,
  LockIcon,
  UnlockIcon,
} from "../components/Icons";

export const Scene3Mcp: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.mcp.start, SCENES.mcp.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.mcp.end - 12, SCENES.mcp.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const badgeProgress = spring({
    frame: Math.max(0, frame - CUES.mcpBadge),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  const contrastProgress = spring({
    frame: Math.max(0, frame - CUES.mcpContrast),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  const services = [
    {
      id: "email",
      labelAr: "الإيميل",
      labelEn: "Email",
      cue: CUES.mcpEmail,
      icon: <EmailIcon size={30} color={BRAND_COLORS.cyan} />,
    },
    {
      id: "files",
      labelAr: "الملفات",
      labelEn: "Files",
      cue: CUES.mcpFiles,
      icon: <FilesIcon size={30} color={BRAND_COLORS.cyan} />,
    },
    {
      id: "calendar",
      labelAr: "التقويم",
      labelEn: "Calendar",
      cue: CUES.mcpCalendar,
      icon: <CalendarIcon size={30} color={BRAND_COLORS.cyan} />,
    },
  ];

  return (
    <div
      style={{
        position: "absolute",
        inset: 0,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        paddingBottom: 90,
        gap: 28,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="01"
        title="MCP = وصول"
        subtitle="تصريح الوصول اللي بيوصل كلود بالأدوات"
        accentColor={BRAND_COLORS.cyan}
        icon={<AccessCardIcon size={30} color={BRAND_COLORS.cyan} />}
        startFrame={SCENES.mcp.start}
      />

      {/* Central Hub + Access Card Metaphor */}
      <div
        style={{
          width: 880,
          padding: "28px 28px",
          borderRadius: 24,
          backgroundColor: CARD_SURFACE,
          border: `1.5px solid rgba(41, 221, 224, 0.35)`,
          boxShadow: "0 20px 52px rgba(0, 0, 0, 0.45)",
          display: "flex",
          flexDirection: "column",
          alignItems: "center",
          gap: 24,
        }}
      >
        {/* Claude System + Inserted Access Card */}
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            width: "100%",
            gap: 18,
          }}
        >
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: 14,
              padding: "16px 22px",
              borderRadius: 16,
              backgroundColor: "rgba(255, 255, 255, 0.03)",
              border: `1px solid ${CARD_BORDER}`,
            }}
          >
            <ClaudeSparkIcon size={28} color={BRAND_COLORS.orange} />
            <span
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 26,
                fontWeight: 700,
                color: BRAND_COLORS.offWhite,
              }}
            >
              Claude
            </span>
          </div>

          {/* Animated Access Card ("تصريح الوصول") */}
          <div
            style={{
              flex: 1,
              padding: "16px 22px",
              borderRadius: 16,
              backgroundColor: "rgba(41, 221, 224, 0.12)",
              border: `1.5px solid ${BRAND_COLORS.cyan}`,
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: badgeProgress,
              transform: `translateX(${(1 - badgeProgress) * 40}px)`,
            }}
          >
            <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
              <AccessCardIcon size={28} color={BRAND_COLORS.cyan} />
              <span
                style={{
                  fontFamily: BRAND_FONTS.code,
                  fontSize: 22,
                  fontWeight: 700,
                  color: BRAND_COLORS.cyan,
                }}
              >
                MCP ACCESS PASS
              </span>
            </div>
            <ArabicText size={25} weight={700} color={BRAND_COLORS.offWhite}>
              تصريح الوصول
            </ArabicText>
          </div>
        </div>

        {/* 3 Connected Services (never flicker/disconnect) */}
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            width: "100%",
            gap: 16,
          }}
        >
          {services.map((svc) => {
            const unlocked = frame >= svc.cue;
            const p = spring({
              frame: Math.max(0, frame - svc.cue),
              fps,
              config: { damping: 14, stiffness: 200 },
            });
            return (
              <div
                key={svc.id}
                style={{
                  flex: 1,
                  padding: "20px 16px",
                  borderRadius: 18,
                  backgroundColor: unlocked
                    ? "rgba(41, 221, 224, 0.08)"
                    : "rgba(255, 255, 255, 0.02)",
                  border: `1.5px solid ${
                    unlocked ? BRAND_COLORS.cyan : CARD_BORDER
                  }`,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 10,
                  transform: `scale(${unlocked ? 0.96 + p * 0.04 : 0.96})`,
                }}
              >
                <div
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 8,
                  }}
                >
                  {svc.icon}
                  {unlocked ? (
                    <UnlockIcon size={18} color={BRAND_COLORS.cyan} />
                  ) : (
                    <LockIcon size={18} color={BRAND_COLORS.mutedGray} />
                  )}
                </div>
                <ArabicText
                  size={28}
                  weight={700}
                  color={
                    unlocked ? BRAND_COLORS.offWhite : BRAND_COLORS.mutedGray
                  }
                >
                  {svc.labelAr}
                </ArabicText>
                <span
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 18,
                    color: unlocked
                      ? BRAND_COLORS.cyan
                      : BRAND_COLORS.mutedGray,
                  }}
                >
                  {unlocked ? "● CONNECTED" : svc.labelEn}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      {/* Refinement #3: Clear static contrast card (With vs Without MCP) at 21.13s */}
      <div
        style={{
          width: 880,
          display: "flex",
          gap: 16,
          opacity: contrastProgress,
          transform: `translateY(${(1 - contrastProgress) * 20}px)`,
        }}
      >
        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 18,
            backgroundColor: "rgba(41, 221, 224, 0.08)",
            border: `1px solid rgba(41, 221, 224, 0.45)`,
          }}
        >
          <ArabicText size={24} weight={700} color={BRAND_COLORS.cyan}>
            مع تصريح الوصول (MCP)
          </ArabicText>
          <ArabicText size={21} weight={500} color={BRAND_COLORS.offWhite}>
            يعرف شو يعمل + يوصل للأدوات ✓
          </ArabicText>
        </div>

        <div
          style={{
            flex: 1,
            padding: "18px 20px",
            borderRadius: 18,
            backgroundColor: "rgba(255, 173, 36, 0.08)",
            border: `1px solid rgba(255, 173, 36, 0.45)`,
          }}
        >
          <ArabicText size={24} weight={700} color={BRAND_COLORS.orange}>
            بدون MCP
          </ArabicText>
          <ArabicText size={21} weight={500} color={BRAND_COLORS.offWhite}>
            يعرف شو يعمل… بس ما عنده وصول ✕
          </ArabicText>
        </div>
      </div>
    </div>
  );
};
