import React from "react";
import { useCurrentFrame, interpolate, Easing, spring, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";

// ─── Types ───────────────────────────────────────────────────────────────────

export type TerminalOutputStyle = "success" | "error" | "info" | "warning" | "plain";

export interface TerminalOutputLine {
  text: string;
  style?: TerminalOutputStyle;
}

export interface TerminalCommand {
  /** The shell command string — typed character by character */
  command: string;
  /** Output lines shown after the command finishes typing */
  output?: TerminalOutputLine[];
  /**
   * Frame (relative to the TerminalWindow's own startFrame) at which
   * this command block begins.
   */
  startFrame: number;
  /** Frames to type the full command string; defaults to command.length * 2 */
  typingDurationFrames?: number;
  /** Frames after typing completes before output appears; defaults to 8 */
  outputDelayFrames?: number;
  /** Frames between each output line appearing; defaults to 5 */
  outputStaggerFrames?: number;
}

export interface TerminalWindowProps {
  /** Shell prompt prefix shown before each command */
  prompt?: string;
  /** Window title shown in the header */
  title?: string;
  /** Ordered list of commands with their outputs and timing */
  commands: TerminalCommand[];
  /** Font size in px; defaults to 26 */
  fontSize?: number;
  /** Max width; defaults to 936 */
  width?: number;
  /** Show blinking cursor at the end of active typing */
  showCursor?: boolean;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const OUTPUT_STYLE_COLORS: Record<TerminalOutputStyle, string> = {
  success: "#27C93F",
  error:   "#FF5F56",
  info:    "#29DDE0",
  warning: "#FFAD24",
  plain:   "#C8D0DC",
};

// ─── Component ───────────────────────────────────────────────────────────────

export const TerminalWindow: React.FC<TerminalWindowProps> = ({
  prompt = "~/project $",
  title = "Terminal",
  commands,
  fontSize = 26,
  width = 936,
  showCursor = true,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const lineHeight = fontSize * 1.7;

  // Whole-window spring entrance from bottom
  const windowSpring = spring({ frame, fps, config: { damping: 18, stiffness: 130, mass: 1 } });
  const windowOpacity = Math.min(1, windowSpring * 1.5);
  const windowTranslateY = (1 - windowSpring) * 36;

  return (
    <div
      style={{
        width,
        fontFamily: BRAND_FONTS.code,
        fontSize,
        lineHeight: `${lineHeight}px`,
        direction: "ltr",
        textAlign: "left",
        borderRadius: 16,
        overflow: "hidden",
        background: "#080E1A",
        border: "1.5px solid #1E2D4A",
        boxShadow: "0 8px 48px rgba(0,0,0,0.65)",
        opacity: windowOpacity,
        transform: `translateY(${windowTranslateY}px)`,
      }}
    >
      {/* ── Title bar ── */}
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 8,
          padding: "12px 20px",
          background: "#0A1120",
          borderBottom: "1px solid #1E2D4A",
        }}
      >
        {(["#FF5F56", "#FFBD2E", "#27C93F"] as const).map((color, i) => (
          <div
            key={i}
            style={{
              width: 14,
              height: 14,
              borderRadius: "50%",
              background: color,
              opacity: 0.85,
            }}
          />
        ))}
        <span
          style={{
            flex: 1,
            textAlign: "center",
            fontSize: fontSize * 0.72,
            color: BRAND_COLORS.mutedGray,
            letterSpacing: 0.3,
          }}
        >
          {title}
        </span>
      </div>

      {/* ── Terminal body ── */}
      <div style={{ padding: "20px 24px", display: "flex", flexDirection: "column", gap: 2 }}>
        {commands.map((cmd, cmdIndex) => {
          const typingDuration = cmd.typingDurationFrames ?? Math.max(cmd.command.length * 2, 20);
          const outputDelay = cmd.outputDelayFrames ?? 8;
          const outputStagger = cmd.outputStaggerFrames ?? 5;

          const cmdStart = cmd.startFrame;
          const cmdEnd = cmdStart + typingDuration;
          const outputStart = cmdEnd + outputDelay;

          // How many characters to show (typewriter)
          const charsVisible = Math.floor(
            interpolate(frame, [cmdStart, cmdEnd], [0, cmd.command.length], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.linear,
            })
          );

          // Only render this command block once it has started
          if (frame < cmdStart) return null;

          const isCurrentlyTyping = frame >= cmdStart && frame < cmdEnd;
          const typingComplete = frame >= cmdEnd;

          return (
            <div key={cmdIndex}>
              {/* ── Command line ── */}
              <div style={{ display: "flex", alignItems: "baseline", gap: 10 }}>
                {/* Prompt */}
                <span style={{ color: BRAND_COLORS.cyan, flexShrink: 0, fontWeight: 500 }}>
                  {prompt}
                </span>
                {/* Typed text */}
                <span style={{ color: BRAND_COLORS.offWhite }}>
                  {cmd.command.slice(0, charsVisible)}
                </span>
                {/* Blinking cursor */}
                {showCursor && isCurrentlyTyping && (
                  <span
                    style={{
                      display: "inline-block",
                      width: fontSize * 0.55,
                      height: fontSize * 0.85,
                      background: BRAND_COLORS.cyan,
                      opacity: Math.floor(frame / 8) % 2 === 0 ? 1 : 0.1,
                      marginLeft: 2,
                      verticalAlign: "text-bottom",
                      borderRadius: 2,
                    }}
                  />
                )}
              </div>

              {/* ── Output lines ── */}
              {typingComplete &&
                (cmd.output ?? []).map((out, outIndex) => {
                  const outFrame = outputStart + outIndex * outputStagger;
                  const opacity = interpolate(frame, [outFrame, outFrame + 6], [0, 1], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                    easing: Easing.out(Easing.quad),
                  });
                  const translateY = interpolate(frame, [outFrame, outFrame + 6], [8, 0], {
                    extrapolateLeft: "clamp",
                    extrapolateRight: "clamp",
                  });
                  if (frame < outFrame) return null;
                  return (
                    <div
                      key={outIndex}
                      style={{
                        opacity,
                        transform: `translateY(${translateY}px)`,
                        color: OUTPUT_STYLE_COLORS[out.style ?? "plain"],
                        paddingLeft: out.style === "success" ? 10 : 4,
                        borderLeft: out.style === "success"
                          ? `2px solid ${OUTPUT_STYLE_COLORS.success}`
                          : out.style === "error"
                            ? `2px solid ${OUTPUT_STYLE_COLORS.error}`
                            : "2px solid transparent",
                        display: "flex",
                        alignItems: "center",
                        gap: 10,
                      }}
                    >
                      {/* Style prefix icon */}
                      {out.style === "success" && (
                        <span style={{ color: OUTPUT_STYLE_COLORS.success, flexShrink: 0 }}>✓</span>
                      )}
                      {out.style === "error" && (
                        <span style={{ color: OUTPUT_STYLE_COLORS.error, flexShrink: 0 }}>✗</span>
                      )}
                      {out.style === "info" && (
                        <span style={{ color: OUTPUT_STYLE_COLORS.info, flexShrink: 0 }}>ℹ</span>
                      )}
                      {out.style === "warning" && (
                        <span style={{ color: OUTPUT_STYLE_COLORS.warning, flexShrink: 0 }}>⚠</span>
                      )}
                      <span style={{ whiteSpace: "pre-wrap" }}>{out.text}</span>
                    </div>
                  );
                })}

              {/* Blank line spacer between commands */}
              {typingComplete && (cmd.output?.length ?? 0) > 0 && (
                <div style={{ height: lineHeight * 0.5 }} />
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};
