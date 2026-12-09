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
  DocumentIcon,
  PackageIcon,
} from "../components/Icons";

export const Scene5Plugins: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.plugins.start, SCENES.plugins.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.plugins.end - 12, SCENES.plugins.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const containerProgress = spring({
    frame: Math.max(0, frame - CUES.pluginBundle),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const modules = [
    {
      titleEn: "MCP Connectors",
      titleAr: "أدوات الربط والوصول",
      color: BRAND_COLORS.cyan,
      cue: CUES.pluginTools,
      icon: <AccessCardIcon size={28} color={BRAND_COLORS.cyan} />,
    },
    {
      titleEn: "SKILL.md",
      titleAr: "ملفات التعليمات والإجراءات",
      color: BRAND_COLORS.offWhite,
      cue: CUES.pluginSkills,
      icon: <DocumentIcon size={28} color={BRAND_COLORS.offWhite} />,
    },
    {
      titleEn: "/commands",
      titleAr: "الأوامر والاختصارات الجاهزة",
      color: BRAND_COLORS.orange,
      cue: CUES.pluginCommands,
      icon: (
        <span
          style={{
            fontFamily: BRAND_FONTS.code,
            fontSize: 26,
            fontWeight: 700,
            color: BRAND_COLORS.orange,
          }}
        >
          /
        </span>
      ),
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
        number="03"
        title="Plugin = حزمة"
        subtitle="حزمة جاهزة تجمع قدرات بمكان واحد"
        accentColor={BRAND_COLORS.orange}
        icon={<PackageIcon size={30} color={BRAND_COLORS.orange} />}
        startFrame={SCENES.plugins.start}
      />

      {/* Unified Plugin Package Container */}
      <div
        style={{
          width: 880,
          padding: "28px 28px",
          borderRadius: 24,
          backgroundColor: CARD_SURFACE,
          border: `2px solid rgba(255, 173, 36, 0.55)`,
          boxShadow:
            "0 24px 56px rgba(0,0,0,0.5), 0 0 42px rgba(255, 173, 36, 0.12)",
          display: "flex",
          flexDirection: "column",
          gap: 18,
          transform: `scale(${0.93 + containerProgress * 0.07})`,
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            paddingBottom: 12,
            borderBottom: `1px solid ${CARD_BORDER}`,
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <PackageIcon size={28} color={BRAND_COLORS.orange} />
            <span
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 24,
                fontWeight: 700,
                color: BRAND_COLORS.orange,
              }}
            >
              my-team-plugin/
            </span>
          </div>
          <span
            style={{
              padding: "6px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(255, 173, 36, 0.14)",
              border: `1px solid rgba(255, 173, 36, 0.45)`,
              fontFamily: BRAND_FONTS.code,
              fontSize: 18,
              fontWeight: 600,
              color: BRAND_COLORS.orange,
            }}
          >
            BUNDLE
          </span>
        </div>

        {/* Modular components snapping in */}
        {modules.map((mod) => {
          const active = frame >= mod.cue;
          const p = spring({
            frame: Math.max(0, frame - mod.cue),
            fps,
            config: { damping: 14, stiffness: 205 },
          });
          return (
            <div
              key={mod.titleEn}
              style={{
                padding: "18px 22px",
                borderRadius: 16,
                backgroundColor: active
                  ? "rgba(255, 255, 255, 0.045)"
                  : "rgba(255, 255, 255, 0.015)",
                border: `1.5px solid ${active ? mod.color : CARD_BORDER}`,
                display: "flex",
                alignItems: "center",
                justifyContent: "space-between",
                opacity: active ? p : 0.16,
                transform: `translateY(${active ? (1 - p) * 20 : 10}px)`,
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: 14 }}>
                <div
                  style={{
                    width: 48,
                    height: 48,
                    borderRadius: 12,
                    backgroundColor: "rgba(255, 255, 255, 0.04)",
                    display: "flex",
                    alignItems: "center",
                    justifyContent: "center",
                  }}
                >
                  {mod.icon}
                </div>
                <span
                  style={{
                    fontFamily: BRAND_FONTS.code,
                    fontSize: 25,
                    fontWeight: 700,
                    color: mod.color,
                  }}
                >
                  {mod.titleEn}
                </span>
              </div>
              <ArabicText size={26} weight={600} color={BRAND_COLORS.offWhite}>
                {mod.titleAr}
              </ArabicText>
            </div>
          );
        })}

        <div style={{ paddingTop: 6 }}>
          <ArabicText size={20} weight={500} color={BRAND_COLORS.mutedGray}>
            * قد تختلف المكونات المتاحة داخل كل Plugin حسب الأداة أو المنصة
          </ArabicText>
        </div>
      </div>
    </div>
  );
};
