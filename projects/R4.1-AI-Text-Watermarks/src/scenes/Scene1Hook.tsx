import React from "react";
import {
  AbsoluteFill,
  interpolate,
  spring,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { BRAND_COLORS } from "../../../../src/config/brand";
import { BRAND_FONTS } from "../../../../src/config/fonts";
import { BlueprintGrid } from "../../../../src/components/branding/BlueprintGrid";
import { FloatingUI } from "../../../../src/components/motion/FloatingUI";
import { SpatialCamera } from "../../../../src/components/motion/SpatialCamera";
import { ArabicText } from "../../../../src/components/typography/ArabicText";
import { KineticTitle } from "../../../../src/components/typography/KineticTitle";
import { CUES, SCENES } from "../timeline";
import { CARD_SURFACE } from "../components/ReelChrome";
import { MagnifierScanIcon, WatermarkSealIcon } from "../components/Icons";

export const Scene1Hook: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const exitOpacity = interpolate(
    frame,
    [SCENES.hook.end - 10, SCENES.hook.end + 4],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  // Sweeping scanner beam over the 3D document card
  const scanY = interpolate(frame, [10, 95, 195], [40, 320, 90], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  // Rumor chips reveal at f99
  const rumorProgress = spring({
    frame: Math.max(0, frame - CUES.hookRumor),
    fps,
    config: { damping: 14, stiffness: 190 },
  });

  // Split myth/reality cards at f218 ("نص الحكي صح ونصه لأ")
  const splitProgress = spring({
    frame: Math.max(0, frame - CUES.hookSplit),
    fps,
    config: { damping: 15, stiffness: 210 },
  });
  const isSplit = frame >= CUES.hookSplit;

  const docFadeDuringSplit = interpolate(
    frame,
    [CUES.hookSplit - 4, CUES.hookSplit + 10],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  return (
    <AbsoluteFill style={{ opacity: exitOpacity }}>
      <BlueprintGrid
        sectionTag="01 · WATERMARK?"
        frameMeta="1080×1920 · 30 FPS"
        gridOpacity={0.07}
        orbitalRing={isSplit}
        orbitalDiameter={820}
      />

      <SpatialCamera
        keyframes={[
          { frame: 0, x: 0, y: 12, scale: 0.96, rotate: 0 },
          { frame: 110, x: 0, y: 0, scale: 1.02, rotate: -0.4 },
          { frame: 215, x: 0, y: -6, scale: 1.04, rotate: 0 },
          { frame: 232, x: 0, y: 0, scale: 1.0, rotate: 0 },
        ]}
      >
        <div
          style={{
            position: "absolute",
            inset: 0,
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            justifyContent: "center",
            paddingTop: 180,
            paddingBottom: 340,
            gap: 28,
          }}
        >
          {/* Top badge */}
          <div
            dir="rtl"
            style={{
              display: "inline-flex",
              alignItems: "center",
              gap: 10,
              padding: "9px 22px",
              borderRadius: 999,
              backgroundColor: "rgba(41, 221, 224, 0.12)",
              border: `1.5px solid ${BRAND_COLORS.cyan}`,
            }}
          >
            <WatermarkSealIcon size={22} color={BRAND_COLORS.cyan} />
            <span
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 20,
                fontWeight: 700,
                color: BRAND_COLORS.cyan,
                letterSpacing: 0.6,
              }}
            >
              AI TEXT WATERMARKS
            </span>
          </div>

          {/* Kinetic Hero Title */}
          <div style={{ width: 900 }}>
            <KineticTitle
              text="هل ChatGPT و Claude حاطّين علامة مائية بنصك؟"
              highlightTerms={["ChatGPT", "Claude", "علامة", "مائية"]}
              highlightColor="cyan"
              size={58}
              delayFrames={0}
              staggerFrames={3}
              highlightUnderline
            />
          </div>

          {/* Stage: 3D Floating Scanned Document -> Splits into الصح vs الخطأ */}
          <div
            style={{
              position: "relative",
              width: 880,
              height: 460,
              display: "flex",
              alignItems: "center",
              justifyContent: "center",
            }}
          >
            {/* 3D Scanned Document Card */}
            {docFadeDuringSplit > 0.02 && (
              <div
                style={{
                  position: "absolute",
                  opacity: docFadeDuringSplit,
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "center",
                  gap: 20,
                }}
              >
                <FloatingUI
                  startFrame={4}
                  entrance="scale"
                  floatDepth={7}
                  tiltX={7}
                  tiltY={-5}
                  perspective={1100}
                >
                  <div
                    style={{
                      position: "relative",
                      width: 820,
                      borderRadius: 24,
                      backgroundColor: CARD_SURFACE,
                      border: `1.5px solid rgba(41, 221, 224, 0.38)`,
                      boxShadow:
                        "0 30px 70px rgba(0,0,0,0.6), 0 0 44px rgba(41,221,224,0.12)",
                      padding: "28px 34px",
                      overflow: "hidden",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        marginBottom: 18,
                      }}
                    >
                      <span
                        dir="ltr"
                        style={{
                          fontFamily: BRAND_FONTS.code,
                          fontSize: 18,
                          color: BRAND_COLORS.mutedGray,
                        }}
                      >
                        ai-generated-draft.txt
                      </span>
                      <span
                        dir="rtl"
                        style={{
                          fontFamily: BRAND_FONTS.arabic,
                          fontSize: 18,
                          fontWeight: 600,
                          color: BRAND_COLORS.orange,
                          padding: "4px 14px",
                          borderRadius: 999,
                          backgroundColor: "rgba(255,173,36,0.14)",
                          border: "1px solid rgba(255,173,36,0.5)",
                        }}
                      >
                        عرض توضيحي — فحص النص
                      </span>
                    </div>

                    {/* Simulated prose lines */}
                    <div
                      dir="rtl"
                      style={{
                        display: "flex",
                        flexDirection: "column",
                        gap: 14,
                      }}
                    >
                      <ArabicText size={28} weight={600} align="right">
                        كتابة بحث أو إيميل باستخدام ChatGPT أو Claude...
                      </ArabicText>
                      <div style={{ display: "flex", gap: 10 }}>
                        <div
                          style={{
                            flex: 2,
                            height: 16,
                            borderRadius: 8,
                            backgroundColor: "rgba(244,244,248,0.14)",
                          }}
                        />
                        <div
                          style={{
                            flex: 1,
                            height: 16,
                            borderRadius: 8,
                            backgroundColor: "rgba(41,221,224,0.28)",
                          }}
                        />
                      </div>
                      <div style={{ display: "flex", gap: 10 }}>
                        <div
                          style={{
                            flex: 1,
                            height: 16,
                            borderRadius: 8,
                            backgroundColor: "rgba(255,173,36,0.24)",
                          }}
                        />
                        <div
                          style={{
                            flex: 2,
                            height: 16,
                            borderRadius: 8,
                            backgroundColor: "rgba(244,244,248,0.12)",
                          }}
                        />
                      </div>
                    </div>

                    {/* Sweeping scanner beam */}
                    <div
                      style={{
                        position: "absolute",
                        left: 0,
                        right: 0,
                        top: scanY,
                        height: 4,
                        background: `linear-gradient(90deg, transparent, ${BRAND_COLORS.cyan}, transparent)`,
                        boxShadow: `0 0 24px ${BRAND_COLORS.cyan}`,
                      }}
                    />
                  </div>
                </FloatingUI>

                {/* Rumor pills appearing at f99 */}
                {frame >= CUES.hookRumor && (
                  <div
                    style={{
                      display: "flex",
                      gap: 16,
                      opacity: rumorProgress,
                      transform: `translateY(${(1 - rumorProgress) * 18}px)`,
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        gap: 8,
                        padding: "10px 20px",
                        borderRadius: 14,
                        backgroundColor: "rgba(255,173,36,0.12)",
                        border: `1px solid ${BRAND_COLORS.orange}`,
                      }}
                    >
                      <MagnifierScanIcon
                        size={22}
                        color={BRAND_COLORS.orange}
                      />
                      <ArabicText
                        size={24}
                        weight={700}
                        color={BRAND_COLORS.orange}
                      >
                        علامة مائية خفية؟
                      </ArabicText>
                    </div>
                  </div>
                )}
              </div>
            )}

            {/* Split Half-True / Half-Myth Reveal at f218 */}
            {isSplit && (
              <div
                style={{
                  display: "flex",
                  gap: 24,
                  width: 860,
                  opacity: splitProgress,
                  transform: `scale(${0.92 + splitProgress * 0.08})`,
                }}
              >
                <div
                  style={{
                    flex: 1,
                    borderRadius: 24,
                    backgroundColor: "rgba(41, 221, 224, 0.12)",
                    border: `2px solid ${BRAND_COLORS.cyan}`,
                    padding: "32px 24px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                    boxShadow: "0 20px 50px rgba(41,221,224,0.15)",
                    transform: `translateX(${(1 - splitProgress) * -40}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 44,
                      fontWeight: 700,
                      color: BRAND_COLORS.cyan,
                    }}
                  >
                    ✓ 50%
                  </span>
                  <ArabicText
                    size={34}
                    weight={700}
                    color={BRAND_COLORS.offWhite}
                  >
                    نص الحكي صح
                  </ArabicText>
                  <ArabicText size={24} color={BRAND_COLORS.mutedGray}>
                    توجد علامة إحصائية فعليًا
                  </ArabicText>
                </div>

                <div
                  style={{
                    flex: 1,
                    borderRadius: 24,
                    backgroundColor: "rgba(255, 173, 36, 0.12)",
                    border: `2px solid ${BRAND_COLORS.orange}`,
                    padding: "32px 24px",
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    gap: 14,
                    boxShadow: "0 20px 50px rgba(255,173,36,0.15)",
                    transform: `translateX(${(1 - splitProgress) * 40}px)`,
                  }}
                >
                  <span
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 44,
                      fontWeight: 700,
                      color: BRAND_COLORS.orange,
                    }}
                  >
                    ✕ 50%
                  </span>
                  <ArabicText
                    size={34}
                    weight={700}
                    color={BRAND_COLORS.offWhite}
                  >
                    ونصه لأ
                  </ArabicText>
                  <ArabicText size={24} color={BRAND_COLORS.mutedGray}>
                    مش حروف أو مسافات خفية
                  </ArabicText>
                </div>
              </div>
            )}
          </div>
        </div>
      </SpatialCamera>
    </AbsoluteFill>
  );
};
