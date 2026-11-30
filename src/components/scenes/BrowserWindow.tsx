import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { ArabicText } from "../typography/ArabicText";

export type BrowserWindowProps = {
  readonly url: string;
  readonly title?: string;
  readonly width?: number;
  readonly height?: number;
  readonly accentColor?: string;
  /** Optional custom content; renders a clean editorial placeholder UI if omitted */
  readonly children?: React.ReactNode;
  readonly animate?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Editorial dark browser frame with LTR URL bar and configurable content slot.
 */
export const BrowserWindow: React.FC<BrowserWindowProps> = ({
  url,
  title,
  width = 920,
  height = 880,
  accentColor = BRAND_COLORS.cyan,
  children,
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const progress = animate
    ? interpolate(frame, [0, Math.round(0.45 * fps)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.spring({ damping: 20, stiffness: 130 }),
      })
    : 1;

  return (
    <div
      style={{
        width,
        height,
        borderRadius: 24,
        border: "1.5px solid rgba(244, 244, 248, 0.14)",
        backgroundColor: "#0F162B",
        boxShadow: "0 24px 64px rgba(0, 0, 0, 0.55)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        opacity: progress,
        scale: `${0.94 + progress * 0.06}`,
        translate: `0px ${(1 - progress) * 24}px`,
        ...style,
      }}
    >
      {/* Top browser chrome */}
      <div
        style={{
          height: 68,
          padding: "0 22px",
          borderBottom: "1px solid rgba(244, 244, 248, 0.1)",
          backgroundColor: "rgba(11, 16, 32, 0.9)",
          display: "flex",
          alignItems: "center",
          gap: 16,
          flexShrink: 0,
        }}
      >
        {/* Window dots */}
        <div style={{ display: "flex", gap: 9 }}>
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              backgroundColor: BRAND_COLORS.orange,
            }}
          />
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              backgroundColor: accentColor,
            }}
          />
          <span
            style={{
              width: 13,
              height: 13,
              borderRadius: "50%",
              backgroundColor: BRAND_COLORS.mutedGray,
              opacity: 0.5,
            }}
          />
        </div>

        {/* LTR URL bar */}
        <div
          dir="ltr"
          style={{
            flex: 1,
            height: 40,
            borderRadius: 10,
            backgroundColor: BRAND_COLORS.darkNavy,
            border: "1px solid rgba(41, 221, 224, 0.25)",
            padding: "0 16px",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            fontFamily: BRAND_FONTS.code,
            fontSize: 22,
            color: accentColor,
            overflow: "hidden",
            whiteSpace: "nowrap",
          }}
        >
          <span>{url}</span>
          {title && (
            <span
              style={{
                color: BRAND_COLORS.mutedGray,
                fontSize: 18,
                fontFamily: BRAND_FONTS.arabic,
              }}
            >
              {title}
            </span>
          )}
        </div>
      </div>

      {/* Content / Placeholder Slot */}
      <div
        style={{
          position: "relative",
          flex: 1,
          padding: 28,
          display: "flex",
          flexDirection: "column",
          gap: 20,
          overflow: "hidden",
        }}
      >
        {children ?? (
          <div
            style={{
              flex: 1,
              display: "flex",
              flexDirection: "column",
              justifyContent: "center",
              alignItems: "center",
              gap: 18,
              borderRadius: 16,
              border: "1px dashed rgba(146, 153, 170, 0.35)",
              backgroundColor: "rgba(11, 16, 32, 0.5)",
              padding: 32,
            }}
          >
            <ArabicText size={32} weight={600} color={BRAND_COLORS.offWhite}>
              معاينة واجهة الموقع أو الأداة
            </ArabicText>
            <div
              dir="ltr"
              style={{
                fontFamily: BRAND_FONTS.code,
                fontSize: 22,
                color: BRAND_COLORS.mutedGray,
              }}
            >
              {url}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
