import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";
import { ArabicText } from "../typography/ArabicText";

export type AppMockupFrameProps = {
  readonly variant?: "web" | "mobile";
  readonly appName: string;
  readonly badgeText?: string;
  readonly accentColor?: string;
  readonly width?: number;
  readonly height?: number;
  readonly children?: React.ReactNode;
  readonly animate?: boolean;
  readonly style?: React.CSSProperties;
};

/**
 * Reusable web or mobile UI mockup container with built-in placeholder UI
 * when no custom children are provided.
 */
export const AppMockupFrame: React.FC<AppMockupFrameProps> = ({
  variant = "web",
  appName,
  badgeText,
  accentColor = BRAND_COLORS.cyan,
  width,
  height,
  children,
  animate = true,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const resolvedWidth = width ?? (variant === "mobile" ? 460 : 880);
  const resolvedHeight = height ?? (variant === "mobile" ? 860 : 620);

  const progress = animate
    ? interpolate(frame, [0, Math.round(0.45 * fps)], [0, 1], {
        extrapolateLeft: "clamp",
        extrapolateRight: "clamp",
        easing: Easing.spring({ damping: 18, stiffness: 125 }),
      })
    : 1;

  return (
    <div
      style={{
        width: resolvedWidth,
        height: resolvedHeight,
        borderRadius: variant === "mobile" ? 44 : 20,
        border: `2px solid ${variant === "mobile" ? "rgba(244, 244, 248, 0.22)" : "rgba(244, 244, 248, 0.14)"}`,
        backgroundColor: "#111830",
        boxShadow: "0 20px 56px rgba(0, 0, 0, 0.5)",
        display: "flex",
        flexDirection: "column",
        overflow: "hidden",
        opacity: progress,
        translate: `0px ${(1 - progress) * 26}px`,
        ...style,
      }}
    >
      {/* Mobile notch or Web app header */}
      <div
        dir="rtl"
        lang="ar"
        style={{
          padding: variant === "mobile" ? "18px 24px 14px" : "16px 24px",
          borderBottom: "1px solid rgba(244, 244, 248, 0.08)",
          backgroundColor: "rgba(11, 16, 32, 0.85)",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          gap: 12,
        }}
      >
        <div
          dir="ltr"
          style={{
            fontFamily: BRAND_FONTS.code,
            fontSize: 22,
            fontWeight: 700,
            color: BRAND_COLORS.offWhite,
          }}
        >
          {appName}
        </div>
        {badgeText && (
          <div
            style={{
              padding: "5px 14px",
              borderRadius: 999,
              backgroundColor: "rgba(41, 221, 224, 0.12)",
              border: `1px solid ${accentColor}`,
              color: accentColor,
              fontFamily: BRAND_FONTS.arabic,
              fontSize: 20,
              fontWeight: 600,
            }}
          >
            {badgeText}
          </div>
        )}
      </div>

      <div
        style={{
          flex: 1,
          padding: 24,
          display: "flex",
          flexDirection: "column",
          gap: 16,
          overflow: "hidden",
        }}
      >
        {children ?? (
          <>
            <div
              style={{
                height: 64,
                borderRadius: 14,
                backgroundColor: "rgba(244, 244, 248, 0.05)",
                border: "1px solid rgba(244, 244, 248, 0.08)",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <ArabicText size={26} color={BRAND_COLORS.mutedGray}>
                واجهة تطبيق تفاعلية
              </ArabicText>
            </div>
            <div
              style={{
                flex: 1,
                borderRadius: 16,
                backgroundColor: "rgba(41, 221, 224, 0.06)",
                border: `1px solid rgba(41, 221, 224, 0.2)`,
              }}
            />
          </>
        )}
      </div>
    </div>
  );
};
