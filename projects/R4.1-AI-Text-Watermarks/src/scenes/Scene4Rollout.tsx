import React from "react";
import {
  AbsoluteFill,
  Img,
  interpolate,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { FloatingUI } from "../../../../src/components/motion/FloatingUI";
import { SpatialCamera } from "../../../../src/components/motion/SpatialCamera";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { CUES, SCENES } from "../timeline";
import {
  CARD_BORDER,
  CARD_SURFACE,
  SectionHeader,
  WindowCard,
} from "../components/ReelChrome";
import { CloudHubIcon } from "../components/Icons";

export const Scene4Rollout: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterProgress = interpolate(
    frame,
    [SCENES.rollout.start, SCENES.rollout.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitProgress = interpolate(
    frame,
    [SCENES.rollout.end - 10, SCENES.rollout.end + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const enterY = interpolate(enterProgress, [0, 1], [26, 0]);
  const exitY = interpolate(exitProgress, [0, 1], [-22, 0]);

  // Reveal EU Milestone card immediately at CUES.dec2Date (f959)
  const euPop = spring({
    frame: Math.max(0, frame - CUES.dec2Date),
    fps,
    config: { damping: 14, stiffness: 200 },
  });

  const euHighlight = frame >= CUES.euChatGptCodex;

  const cloudPop = spring({
    frame: Math.max(0, frame - CUES.cloudOptIn),
    fps,
    config: { damping: 14, stiffness: 195 },
  });

  const shotPop = spring({
    frame: Math.max(0, frame - (CUES.cloudOptIn + 14)),
    fps,
    config: { damping: 15, stiffness: 180 },
  });

  // Animated dataflow pulse along cloud hub connector
  const pulsePos =
    frame >= CUES.cloudOptIn
      ? ((frame - CUES.cloudOptIn) % 45) / 45
      : 0;

  const clouds = ["Azure", "Bedrock", "Vertex AI"];

  return (
    <AbsoluteFill
      style={{
        opacity: enterProgress * exitProgress,
        transform: `translateY(${enterY + exitY}px)`,
      }}
    >
      <SpatialCamera
        keyframes={[
          { frame: SCENES.rollout.start, x: 0, y: 10, scale: 0.98 },
          { frame: CUES.euChatGptCodex, x: 0, y: 0, scale: 1.0 },
          { frame: CUES.cloudOptIn + 25, x: 0, y: -8, scale: 1.02 },
          { frame: SCENES.rollout.end, x: 0, y: 0, scale: 1.0 },
        ]}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            paddingTop: 265,
            gap: 26,
          }}
        >
          <SectionHeader
            number="03"
            title="تحديث 2 ديسمبر 2026"
            subtitle="تطبيق العلامة في الاتحاد الأوروبي والسحابة"
            accentColor={BRAND_COLORS.cyan}
            icon={<CloudHubIcon size={28} color={BRAND_COLORS.cyan} />}
            startFrame={SCENES.rollout.start}
          />

          {/* Date Stamp + EU Default Card (appears at dec2Date, highlights at euChatGptCodex) */}
          <div
            style={{
              width: 880,
              borderRadius: 22,
              backgroundColor: CARD_SURFACE,
              border: `1.5px solid ${euHighlight ? BRAND_COLORS.cyan : "rgba(41, 221, 224, 0.35)"}`,
              boxShadow: euHighlight
                ? "0 18px 46px rgba(0,0,0,0.45), 0 0 28px rgba(41, 221, 224, 0.14)"
                : undefined,
              padding: "24px 28px",
              display: "flex",
              alignItems: "center",
              justifyContent: "space-between",
              opacity: euPop,
              transform: `translateY(${(1 - euPop) * 18}px)`,
            }}
          >
            <div style={{ display: "flex", flexDirection: "column", gap: 10, width: "100%" }}>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                }}
              >
                <div style={{ display: "flex", gap: 10 }}>
                  <span
                    dir="ltr"
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 20,
                      fontWeight: 700,
                      color: "#0B1020",
                      backgroundColor: BRAND_COLORS.cyan,
                      padding: "5px 15px",
                      borderRadius: 999,
                    }}
                  >
                    02 DEC 2026
                  </span>
                  <span
                    dir="ltr"
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 20,
                      fontWeight: 700,
                      color: BRAND_COLORS.cyan,
                      border: `1px solid ${BRAND_COLORS.cyan}`,
                      padding: "5px 14px",
                      borderRadius: 999,
                    }}
                  >
                    EU · Default
                  </span>
                </div>
                <div style={{ display: "flex", gap: 8 }}>
                  {["ChatGPT", "Codex"].map((prod) => (
                    <span
                      key={prod}
                      dir="ltr"
                      style={{
                        fontFamily: BRAND_FONTS.code,
                        fontSize: 18,
                        fontWeight: 700,
                        color: euHighlight
                          ? BRAND_COLORS.offWhite
                          : BRAND_COLORS.mutedGray,
                        backgroundColor: euHighlight
                          ? "rgba(41, 221, 224, 0.16)"
                          : "rgba(255,255,255,0.04)",
                        border: `1px solid ${euHighlight ? BRAND_COLORS.cyan : CARD_BORDER}`,
                        padding: "4px 12px",
                        borderRadius: 10,
                      }}
                    >
                      {prod}
                    </span>
                  ))}
                </div>
              </div>
              <ArabicText size={28} weight={700} align="right">
                مخرجات ChatGPT و Codex المؤهلة بالاتحاد الأوروبي عليها علامة
              </ArabicText>
            </div>
          </div>

          {/* Enterprise Cloud Opt-In Hub with animated Dataflow Routing */}
          <div
            style={{
              width: 880,
              borderRadius: 22,
              backgroundColor: "rgba(255, 173, 36, 0.09)",
              border: `1.5px solid ${BRAND_COLORS.orange}`,
              padding: "22px 26px",
              display: "flex",
              flexDirection: "column",
              gap: 16,
              opacity: cloudPop,
              transform: `translateY(${(1 - cloudPop) * 18}px)`,
            }}
          >
            <div
              style={{
                display: "flex",
                justifyContent: "space-between",
                alignItems: "center",
              }}
            >
              <div style={{ display: "flex", gap: 10 }}>
                {clouds.map((c) => (
                  <span
                    key={c}
                    dir="ltr"
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 20,
                      fontWeight: 700,
                      color: BRAND_COLORS.offWhite,
                      backgroundColor: CARD_SURFACE,
                      border: `1.5px solid rgba(255,173,36,0.6)`,
                      padding: "7px 15px",
                      borderRadius: 10,
                    }}
                  >
                    {c}
                  </span>
                ))}
              </div>
              <ArabicText
                size={25}
                weight={700}
                color={BRAND_COLORS.orange}
                align="right"
              >
                تفعيل اختياري للنماذج المؤهلة
              </ArabicText>
            </div>

            {/* Animated Signal Flow Connector */}
            <div
              style={{
                position: "relative",
                height: 10,
                borderRadius: 999,
                backgroundColor: "rgba(255, 255, 255, 0.06)",
                overflow: "hidden",
              }}
            >
              <div
                style={{
                  position: "absolute",
                  top: 0,
                  left: `${pulsePos * 85}%`,
                  width: "18%",
                  height: "100%",
                  borderRadius: 999,
                  background: `linear-gradient(90deg, transparent, ${BRAND_COLORS.orange}, ${BRAND_COLORS.cyan}, transparent)`,
                }}
              />
            </div>
          </div>

          {/* Official OpenAI Help Center UI Screenshots (Native crisp resolution) */}
          <FloatingUI
            startFrame={CUES.cloudOptIn + 10}
            entrance="bottom"
            floatDepth={4}
            tiltX={3}
          >
            <WindowCard
              title="help.openai.com — Text provenance"
              badgeText="لقطة رسمية — OpenAI"
              badgeKind="official"
              borderColor="rgba(41, 221, 224, 0.45)"
            >
              <div
                style={{
                  padding: "24px 24px",
                  display: "flex",
                  gap: 18,
                  alignItems: "center",
                  justifyContent: "center",
                  opacity: shotPop,
                }}
              >
                <div
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `1px solid ${CARD_BORDER}`,
                    backgroundColor: "#0D0D0D",
                  }}
                >
                  <Img
                    src={staticFile(
                      "projects/R4.1-AI-Text-Watermarks/openai-data-controls-text-provenance.png",
                    )}
                    style={{ width: 395, height: "auto", display: "block" }}
                  />
                </div>
                <div
                  style={{
                    borderRadius: 12,
                    overflow: "hidden",
                    border: `1px solid ${BRAND_COLORS.cyan}`,
                    backgroundColor: "#0D0D0D",
                  }}
                >
                  <Img
                    src={staticFile(
                      "projects/R4.1-AI-Text-Watermarks/openai-project-settings-text-provenance.png",
                    )}
                    style={{ width: 425, height: "auto", display: "block" }}
                  />
                </div>
              </div>
            </WindowCard>
          </FloatingUI>
        </div>
      </SpatialCamera>
    </AbsoluteFill>
  );
};
