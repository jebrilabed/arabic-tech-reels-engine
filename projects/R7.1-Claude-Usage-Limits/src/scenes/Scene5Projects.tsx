import React from "react";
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
  WindowCard,
} from "../components/ReelChrome";
import { FolderProjectIcon } from "../components/Icons";

export const Scene5Projects: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.projects.start, SCENES.projects.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.projects.end - 12, SCENES.projects.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const showInstructions = frame >= CUES.projFiles;
  const reuseActive = frame >= CUES.projReuse;

  const swapProgress = interpolate(
    frame,
    [CUES.projFiles - 6, CUES.projFiles + 10],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const reuseP = spring({
    frame: Math.max(0, frame - CUES.projReuse),
    fps,
    config: { damping: 14, stiffness: 195 },
  });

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
        gap: 20,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="03"
        title="Claude Projects"
        subtitle="احفظ ملفاتك وتعليماتك مرة واحدة واسترجعها"
        accentColor={BRAND_COLORS.cyan}
        icon={<FolderProjectIcon size={30} color={BRAND_COLORS.cyan} />}
        startFrame={SCENES.projects.start}
      />

      {/* Repeat Upload Warning Strip */}
      <div
        style={{
          width: 880,
          padding: "12px 20px",
          borderRadius: 16,
          backgroundColor:
            frame >= CUES.projUse
              ? "rgba(41, 221, 224, 0.08)"
              : "rgba(255, 173, 36, 0.09)",
          border: `1px solid ${
            frame >= CUES.projUse
              ? "rgba(41, 221, 224, 0.45)"
              : "rgba(255, 173, 36, 0.45)"
          }`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
        }}
      >
        <span
          style={{
            fontFamily: BRAND_FONTS.code,
            fontSize: 18,
            fontWeight: 700,
            color:
              frame >= CUES.projUse ? BRAND_COLORS.cyan : BRAND_COLORS.orange,
          }}
        >
          {frame >= CUES.projUse
            ? "✓ PROJECT KNOWLEDGE"
            : "✕ Chat 1: PDF ↑  Chat 2: PDF ↑  Chat 3: PDF ↑"}
        </span>
        <ArabicText
          size={21}
          weight={600}
          color={
            frame >= CUES.projUse ? BRAND_COLORS.cyan : BRAND_COLORS.orange
          }
        >
          {frame >= CUES.projUse
            ? "استخدم Projects"
            : "لا تعيد رفع نفس الملفات"}
        </ArabicText>
      </div>

      {/* Official Anthropic Projects UI Screenshots */}
      <WindowCard
        title={
          showInstructions
            ? "Project knowledge · Custom instructions"
            : "Project knowledge · Add files"
        }
        badgeText="لقطة رسمية — Anthropic"
        badgeKind="official"
        borderColor="rgba(41, 221, 224, 0.45)"
      >
        <div
          style={{
            position: "relative",
            width: "100%",
            height: 495,
            backgroundColor: "#0B1020",
            overflow: "hidden",
          }}
        >
          <CanvasImage
            src={staticFile("projects/R7.1-Claude-Usage-Limits/claude-projects.png")}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              opacity: 1 - swapProgress,
            }}
          />
          <CanvasImage
            src={staticFile(
              "projects/R7.1-Claude-Usage-Limits/claude-projects-instructions.png",
            )}
            style={{
              position: "absolute",
              inset: 0,
              width: "100%",
              height: "100%",
              objectFit: "contain",
              opacity: swapProgress,
            }}
          />

          {/* Compact Add-to-Project Support Inset */}
          <div
            style={{
              position: "absolute",
              left: 16,
              bottom: 16,
              width: 210,
              borderRadius: 14,
              overflow: "hidden",
              border: `2px solid ${BRAND_COLORS.cyan}`,
              boxShadow: "0 12px 28px rgba(0,0,0,0.65)",
              opacity: reuseActive ? reuseP : 0,
              translate: `0px ${reuseActive ? (1 - reuseP) * 16 : 16}px`,
            }}
          >
            <CanvasImage
              src={staticFile(
                "projects/R7.1-Claude-Usage-Limits/claude-projects-add-menu.png",
              )}
              style={{ width: "100%", display: "block" }}
            />
          </div>
        </div>
      </WindowCard>

      {/* Bottom Summary Strip */}
      <div
        style={{
          width: 880,
          padding: "14px 22px",
          borderRadius: 16,
          backgroundColor: CARD_SURFACE,
          border: `1px solid ${reuseActive ? BRAND_COLORS.cyan : CARD_BORDER}`,
          opacity: reuseActive ? reuseP : 0.35,
          textAlign: "center",
        }}
      >
        <ArabicText size={23} weight={600} color={BRAND_COLORS.offWhite}>
          ملفاتك وتعليماتك جاهزة بكل محادثة داخل المشروع بدون إعادة إرسال
        </ArabicText>
      </div>
    </div>
  );
};
