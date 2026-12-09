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
import { DocumentIcon, EmailIcon, LockIcon } from "../components/Icons";

export const Scene4Skills: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.skills.start, SCENES.skills.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.skills.end - 12, SCENES.skills.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const reportActive = frame >= CUES.skillReport;
  const instructionsActive = frame >= CUES.skillInstructions;

  const reportProgress = spring({
    frame: Math.max(0, frame - CUES.skillReport),
    fps,
    config: { damping: 14, stiffness: 185 },
  });

  const aloneProgress = spring({
    frame: Math.max(0, frame - CUES.skillAlone),
    fps,
    config: { damping: 14, stiffness: 190 },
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
        gap: 24,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="02"
        title="Skill = طريقة"
        subtitle="دليل الإجراءات: كيف يشتغل كلود بأسلوبك"
        accentColor={BRAND_COLORS.offWhite}
        icon={<DocumentIcon size={30} color={BRAND_COLORS.offWhite} />}
        startFrame={SCENES.skills.start}
      />

      {/* Structured SKILL.md Playbook Card */}
      <div
        style={{
          width: 880,
          padding: "24px 28px",
          borderRadius: 22,
          backgroundColor: CARD_SURFACE,
          border: `1.5px solid ${CARD_BORDER}`,
          boxShadow: "0 20px 50px rgba(0,0,0,0.45)",
          display: "flex",
          flexDirection: "column",
          gap: 14,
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
              color: BRAND_COLORS.cyan,
            }}
          >
            .claude/skills/report/SKILL.md
          </span>
          <span
            style={{
              fontFamily: BRAND_FONTS.code,
              fontSize: 18,
              color: BRAND_COLORS.mutedGray,
            }}
          >
            PLAYBOOK
          </span>
        </div>

        <div
          style={{
            padding: "16px 20px",
            borderRadius: 14,
            backgroundColor: "rgba(255,255,255,0.03)",
            border: `1px solid ${CARD_BORDER}`,
            fontFamily: BRAND_FONTS.code,
            fontSize: 21,
            lineHeight: 1.55,
            color: BRAND_COLORS.offWhite,
          }}
        >
          <div style={{ color: BRAND_COLORS.orange }}>
            # Company Report Style
          </div>
          <div style={{ color: reportActive ? BRAND_COLORS.cyan : BRAND_COLORS.mutedGray }}>
            - Start with 3-bullet executive summary
          </div>
          <div
            style={{
              color: instructionsActive
                ? BRAND_COLORS.offWhite
                : BRAND_COLORS.mutedGray,
            }}
          >
            - Use concise Arabic + technical terms
          </div>
          <div
            style={{
              color: instructionsActive
                ? BRAND_COLORS.offWhite
                : BRAND_COLORS.mutedGray,
            }}
          >
            - Export structured action items
          </div>
        </div>
      </div>

      {/* Output Transformation Card */}
      <div
        style={{
          width: 880,
          padding: "20px 26px",
          borderRadius: 20,
          backgroundColor: reportActive
            ? "rgba(41, 221, 224, 0.08)"
            : "rgba(255, 255, 255, 0.02)",
          border: `1.5px solid ${
            reportActive ? "rgba(41, 221, 224, 0.45)" : CARD_BORDER
          }`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          transform: `scale(${0.97 + reportProgress * 0.03})`,
        }}
      >
        <div style={{ textAlign: "right", flex: 1 }}>
          <ArabicText
            size={28}
            weight={700}
            align="right"
            color={reportActive ? BRAND_COLORS.cyan : BRAND_COLORS.mutedGray}
          >
            {reportActive
              ? "✓ النتيجة: تقرير منسّق بأسلوب شركتك"
              : "مسودة نص عادية…"}
          </ArabicText>
          <ArabicText
            size={21}
            weight={500}
            align="right"
            color={BRAND_COLORS.mutedGray}
          >
            {reportActive
              ? "تم تطبيق القواعد والتعليمات خطوة بخطوة"
              : "بانتظار تطبيق دليل الإجراءات"}
          </ArabicText>
        </div>
      </div>

      {/* Refinement #2: Skill provides instructions; does not independently grant external access */}
      <div
        style={{
          width: 880,
          padding: "18px 24px",
          borderRadius: 18,
          backgroundColor: "rgba(255, 173, 36, 0.08)",
          border: `1.5px dashed rgba(255, 173, 36, 0.6)`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          opacity: aloneProgress,
          transform: `translateY(${(1 - aloneProgress) * 16}px)`,
        }}
      >
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <EmailIcon size={24} color={BRAND_COLORS.orange} />
          <LockIcon size={20} color={BRAND_COLORS.orange} />
        </div>
        <div style={{ textAlign: "right" }}>
          <ArabicText size={25} weight={700} align="right" color={BRAND_COLORS.orange}>
            ملف تعليمات فقط — وحده لا يمنح وصولاً خارجياً
          </ArabicText>
        </div>
      </div>
    </div>
  );
};
