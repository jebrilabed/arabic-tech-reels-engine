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
  SectionHeader,
  WindowCard,
} from "../components/ReelChrome";
import { PlugConnectorIcon } from "../components/Icons";

export const Scene7Connectors: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const enterOpacity = interpolate(
    frame,
    [SCENES.connectors.start, SCENES.connectors.start + 12],
    [0, 1],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );
  const exitOpacity = interpolate(
    frame,
    [SCENES.connectors.end - 12, SCENES.connectors.end],
    [1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const filterActive = frame >= CUES.connNeeded;
  const avoidActive = frame >= CUES.connAvoid;

  const filterP = spring({
    frame: Math.max(0, frame - CUES.connNeeded),
    fps,
    config: { damping: 14, stiffness: 195 },
  });

  const tools = [
    { name: "Needed Tool", ar: "الأداة المطلوبة للمهمة", keep: true },
    { name: "Extra Connector A", ar: "أداة غير مستخدمة الآن", keep: false },
    { name: "Extra Connector B", ar: "معلومات غير ضرورية", keep: false },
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
        gap: 20,
        opacity: enterOpacity * exitOpacity,
      }}
    >
      <SectionHeader
        number="05"
        title="الأدوات و Connectors"
        subtitle="كل أداة أو موصل بتحمل سياق إضافي على المحادثة"
        accentColor={BRAND_COLORS.orange}
        icon={<PlugConnectorIcon size={30} color={BRAND_COLORS.orange} />}
        startFrame={SCENES.connectors.start}
      />

      {/* Authentic Official Claude Help Center Screenshot */}
      <WindowCard
        title="support.claude.com · Connectors & Plugins Menu"
        badgeText="لقطة رسمية — Anthropic"
        badgeKind="official"
        borderColor="rgba(41, 221, 224, 0.4)"
      >
        <div
          style={{
            width: "100%",
            height: 410,
            backgroundColor: "#FAF9F5",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            padding: 12,
          }}
        >
          <CanvasImage
            src={staticFile(
              "projects/R7.1-Claude-Usage-Limits/connectors-interface.png",
            )}
            style={{
              width: "100%",
              height: "100%",
              objectFit: "contain",
            }}
          />
        </div>
      </WindowCard>

      {/* Selective Activation Illustrative Panel */}
      <WindowCard
        title="context-hygiene · illustrative"
        badgeText="عرض توضيحي"
        badgeKind="illustrative"
        borderColor={avoidActive ? BRAND_COLORS.cyan : CARD_BORDER}
      >
        <div
          style={{
            padding: "16px 22px",
            display: "flex",
            flexDirection: "column",
            gap: 10,
          }}
        >
          {tools.map((tool, i) => {
            const isOff = filterActive && !tool.keep;
            const accent = tool.keep ? BRAND_COLORS.cyan : BRAND_COLORS.orange;
            return (
              <div
                key={tool.name}
                style={{
                  padding: "10px 16px",
                  borderRadius: 12,
                  backgroundColor: isOff
                    ? "rgba(255,255,255,0.02)"
                    : `${accent}14`,
                  border: `1px solid ${isOff ? CARD_BORDER : `${accent}66`}`,
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  opacity: isOff ? 0.42 : 1,
                  translate: `0px ${filterActive && i === 0 ? (1 - filterP) * 6 : 0}px`,
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
                  <span
                    style={{
                      padding: "4px 10px",
                      borderRadius: 999,
                      backgroundColor: isOff
                        ? "rgba(255,255,255,0.06)"
                        : `${accent}24`,
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 15,
                      fontWeight: 700,
                      color: isOff ? BRAND_COLORS.mutedGray : accent,
                    }}
                  >
                    {isOff ? "OFF" : "ON"}
                  </span>
                  <span
                    style={{
                      fontFamily: BRAND_FONTS.code,
                      fontSize: 19,
                      color: isOff ? BRAND_COLORS.mutedGray : BRAND_COLORS.offWhite,
                    }}
                  >
                    {tool.name}
                  </span>
                </div>
                <ArabicText
                  size={20}
                  weight={600}
                  color={isOff ? BRAND_COLORS.mutedGray : BRAND_COLORS.offWhite}
                >
                  {tool.ar}
                </ArabicText>
              </div>
            );
          })}
        </div>
      </WindowCard>
    </div>
  );
};
