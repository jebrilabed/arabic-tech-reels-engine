import React from "react";
import { Easing, interpolate, useCurrentFrame, useVideoConfig } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";

export type DiagramNode = {
  readonly id: string;
  readonly label: string;
  readonly sublabel?: string;
  readonly accent?: "cyan" | "orange" | "muted";
  /** Position as percentage of container width/height (0–100) */
  readonly x: number;
  readonly y: number;
};

export type DiagramEdge = {
  readonly from: string;
  readonly to: string;
  readonly label?: string;
  readonly color?: "cyan" | "orange" | "muted";
};

export type ConceptDiagramProps = {
  readonly nodes: readonly DiagramNode[];
  readonly edges?: readonly DiagramEdge[];
  readonly width?: number;
  readonly height?: number;
  readonly animate?: boolean;
  /** Render glowing data-packet pulses flowing along edges */
  readonly flowPulse?: boolean;
  /** Optional timeline highlighting active node IDs sequentially */
  readonly activeNodeTimeline?: readonly { fromFrame: number; nodeId: string }[];
  readonly style?: React.CSSProperties;
};

const NODE_W = 230;
const NODE_H = 86;

const ACCENT: Record<"cyan" | "orange" | "muted", string> = {
  cyan: BRAND_COLORS.cyan,
  orange: BRAND_COLORS.orange,
  muted: BRAND_COLORS.mutedGray,
};

/**
 * Flexible node-and-arrow concept diagram for educational and AI pipeline scenes.
 * Nodes positioned via percentage coordinates so they scale with the container.
 */
export const ConceptDiagram: React.FC<ConceptDiagramProps> = ({
  nodes,
  edges = [],
  width = 900,
  height = 640,
  animate = true,
  flowPulse = true,
  activeNodeTimeline,
  style,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  // Resolve currently active node from timeline
  let activeNodeId: string | null = null;
  if (activeNodeTimeline && activeNodeTimeline.length > 0) {
    for (const step of activeNodeTimeline) {
      if (frame >= step.fromFrame) {
        activeNodeId = step.nodeId;
      }
    }
  }

  // Node center in px (matches left: x%, top: y% + translate(-NODE_W/2, -NODE_H/2))
  const nodeCenter = (id: string) => {
    const n = nodes.find((n) => n.id === id);
    if (!n) return { x: 0, y: 0 };
    return {
      x: (n.x / 100) * width,
      y: (n.y / 100) * height,
    };
  };

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        ...style,
      }}
    >
      {/* SVG layer for edges */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", inset: 0, overflow: "visible" }}
      >
        <defs>
          <marker
            id="arrow-cyan"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon
              points="0 0, 10 3.5, 0 7"
              fill={BRAND_COLORS.cyan}
            />
          </marker>
          <marker
            id="arrow-orange"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill={BRAND_COLORS.orange} />
          </marker>
          <marker
            id="arrow-muted"
            markerWidth="10"
            markerHeight="7"
            refX="9"
            refY="3.5"
            orient="auto"
          >
            <polygon points="0 0, 10 3.5, 0 7" fill={BRAND_COLORS.mutedGray} />
          </marker>
        </defs>

        {edges.map((edge, i) => {
          const from = nodeCenter(edge.from);
          const to = nodeCenter(edge.to);
          const color = ACCENT[edge.color ?? "cyan"];
          const edgeDelay = i * 6;
          const edgeProgress = animate
            ? interpolate(
                frame,
                [edgeDelay, edgeDelay + Math.round(0.5 * fps)],
                [0, 1],
                {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                },
              )
            : 1;

          const dx = to.x - from.x;
          const dy = to.y - from.y;
          const len = Math.sqrt(dx * dx + dy * dy);
          const midX = from.x + dx * 0.5;
          const midY = from.y + dy * 0.5;

          // Flowing data packet along edge after edge finishes drawing
          const flowStart = edgeDelay + Math.round(0.45 * fps);
          const cycleFrames = Math.round(1.1 * fps);
          const flowT =
            animate && flowPulse && frame > flowStart
              ? ((frame - flowStart) % cycleFrames) / cycleFrames
              : -1;
          const pulseX = from.x + dx * flowT;
          const pulseY = from.y + dy * flowT;

          return (
            <g key={i}>
              <line
                x1={from.x}
                y1={from.y}
                x2={from.x + dx * edgeProgress}
                y2={from.y + dy * edgeProgress}
                stroke={color}
                strokeWidth={2.5}
                strokeOpacity={0.75}
                markerEnd={
                  edgeProgress > 0.9
                    ? `url(#arrow-${edge.color ?? "cyan"})`
                    : undefined
                }
                strokeDasharray={`${len}`}
                strokeDashoffset={`${len * (1 - edgeProgress)}`}
              />
              {flowT >= 0 && (
                <circle
                  cx={pulseX}
                  cy={pulseY}
                  r={5.5}
                  fill={BRAND_COLORS.offWhite}
                  stroke={color}
                  strokeWidth={2.5}
                  opacity={Math.sin(flowT * Math.PI)}
                />
              )}
              {edge.label && edgeProgress > 0.6 && (
                <text
                  x={midX}
                  y={midY - 10}
                  textAnchor="middle"
                  fill={color}
                  fontSize={18}
                  fontFamily={BRAND_FONTS.arabic}
                  opacity={(edgeProgress - 0.6) / 0.4}
                >
                  {edge.label}
                </text>
              )}
            </g>
          );
        })}
      </svg>

      {/* Nodes */}
      {nodes.map((node, i) => {
        const accent = ACCENT[node.accent ?? "muted"];
        const nodeDelay = i * 5;
        const nodeProgress = animate
          ? interpolate(
              frame,
              [nodeDelay, nodeDelay + Math.round(0.4 * fps)],
              [0, 1],
              {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
                easing: Easing.spring({ damping: 18, stiffness: 130 }),
              },
            )
          : 1;

        const isNodeActive = activeNodeId === node.id;
        const activeScale = isNodeActive ? 1.05 : 1;

        return (
          <div
            key={node.id}
            style={{
              position: "absolute",
              left: `${node.x}%`,
              top: `${node.y}%`,
              width: NODE_W,
              transform: `translateX(-${NODE_W / 2}px) translateY(-${NODE_H / 2}px)`,
              minHeight: NODE_H,
              borderRadius: 18,
              border: `2px solid ${isNodeActive ? accent : `${accent}70`}`,
              backgroundColor: isNodeActive
                ? "rgba(18, 28, 52, 0.96)"
                : "rgba(11, 16, 32, 0.9)",
              padding: "14px 18px",
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              gap: 4,
              opacity: nodeProgress,
              scale: `${(0.88 + nodeProgress * 0.12) * activeScale}`,
              boxShadow: isNodeActive
                ? `0 0 36px ${accent}65`
                : `0 0 24px ${accent}30`,
            }}
          >
            <div
              dir="rtl"
              lang="ar"
              style={{
                fontFamily: BRAND_FONTS.arabic,
                fontSize: 24,
                fontWeight: 700,
                color: accent,
                textAlign: "center",
                lineHeight: 1.3,
              }}
            >
              {node.label}
            </div>
            {node.sublabel && (
              <div
                dir="rtl"
                lang="ar"
                style={{
                  fontFamily: BRAND_FONTS.arabic,
                  fontSize: 18,
                  color: BRAND_COLORS.mutedGray,
                  textAlign: "center",
                }}
              >
                {node.sublabel}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
};
