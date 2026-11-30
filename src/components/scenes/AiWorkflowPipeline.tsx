import React from "react";
import { useCurrentFrame, interpolate, Easing } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { BRAND_FONTS } from "../../config/fonts";

// ─── Types ───────────────────────────────────────────────────────────────────

export type NodeAccent = "cyan" | "orange" | "purple" | "green" | "muted";

export interface PipelineNode {
  /** Unique identifier */
  id: string;
  /** Display label (supports Arabic) */
  label: string;
  /** Optional sublabel / description */
  sublabel?: string;
  /** Icon character or emoji */
  icon?: string;
  /** Accent color for this node */
  accent?: NodeAccent;
  /**
   * Position as percentage of the pipeline canvas [0–100].
   * x: horizontal, y: vertical.
   */
  x: number;
  y: number;
}

export interface PipelineEdge {
  /** Source node id */
  from: string;
  /** Target node id */
  to: string;
  /** Animated data-flow particle color; defaults to cyan */
  particleColor?: NodeAccent;
}

export interface AiWorkflowPipelineProps {
  /** Nodes in the workflow */
  nodes: PipelineNode[];
  /** Directed connections between nodes */
  edges: PipelineEdge[];
  /** Frame at which the first node appears */
  startFrame?: number;
  /** Frames between each node entrance */
  nodeStaggerFrames?: number;
  /** Width of the pipeline canvas (px); defaults to 936 */
  width?: number;
  /** Height of the pipeline canvas (px); defaults to 600 */
  height?: number;
  /** Number of animated particles per edge */
  particlesPerEdge?: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────

const ACCENT_COLORS: Record<NodeAccent, string> = {
  cyan:   BRAND_COLORS.cyan,
  orange: BRAND_COLORS.orange,
  purple: "#CF7EFF",
  green:  "#27C93F",
  muted:  BRAND_COLORS.mutedGray,
};

// ─── Component ───────────────────────────────────────────────────────────────

export const AiWorkflowPipeline: React.FC<AiWorkflowPipelineProps> = ({
  nodes,
  edges,
  startFrame = 0,
  nodeStaggerFrames = 10,
  width = 936,
  height = 580,
  particlesPerEdge = 3,
}) => {
  const frame = useCurrentFrame();

  // Convert % positions to px within the canvas
  const px = (node: PipelineNode) => ({
    x: (node.x / 100) * width,
    y: (node.y / 100) * height,
  });

  // Build a lookup for quick access
  const nodeMap = Object.fromEntries(nodes.map((n) => [n.id, n]));

  // Edges become visible after all nodes are shown
  const allNodesRevealEnd = startFrame + nodes.length * nodeStaggerFrames + 10;

  return (
    <div
      style={{
        width,
        height,
        position: "relative",
        fontFamily: BRAND_FONTS.arabic,
        userSelect: "none",
      }}
    >
      {/* ── SVG layer: edges + particles ── */}
      <svg
        width={width}
        height={height}
        style={{ position: "absolute", top: 0, left: 0, overflow: "visible" }}
      >
        <defs>
          {/* Arrowhead markers for each accent color */}
          {(["cyan", "orange", "purple", "green", "muted"] as NodeAccent[]).map((accent) => (
            <marker
              key={accent}
              id={`arrow-${accent}`}
              markerWidth="10"
              markerHeight="7"
              refX="9"
              refY="3.5"
              orient="auto"
            >
              <polygon
                points="0 0, 10 3.5, 0 7"
                fill={ACCENT_COLORS[accent]}
                opacity={0.9}
              />
            </marker>
          ))}
        </defs>

        {edges.map((edge, edgeIndex) => {
          const fromNode = nodeMap[edge.from];
          const toNode = nodeMap[edge.to];
          if (!fromNode || !toNode) return null;

          const from = px(fromNode);
          const to = px(toNode);
          const accent = edge.particleColor ?? "cyan";
          const color = ACCENT_COLORS[accent];

          // Bezier control points for a smooth curve
          const mx = (from.x + to.x) / 2;
          const cx1 = mx;
          const cy1 = from.y;
          const cx2 = mx;
          const cy2 = to.y;

          const pathD = `M ${from.x} ${from.y} C ${cx1} ${cy1}, ${cx2} ${cy2}, ${to.x} ${to.y}`;

          // Edge draw animation — progress 0→1
          const edgeDrawStart = allNodesRevealEnd + edgeIndex * 8;
          const edgeDrawEnd = edgeDrawStart + 20;
          const edgeProgress = interpolate(frame, [edgeDrawStart, edgeDrawEnd], [0, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.cubic),
          });

          return (
            <g key={`${edge.from}-${edge.to}`}>
              {/* Background track */}
              <path
                d={pathD}
                fill="none"
                stroke={color}
                strokeWidth={2}
                strokeOpacity={0.15}
                strokeDasharray="none"
              />

              {/* Animated draw line */}
              <path
                d={pathD}
                fill="none"
                stroke={color}
                strokeWidth={2.5}
                strokeOpacity={0.7}
                strokeDasharray={`${edgeProgress * 2000} 2000`}
                markerEnd={edgeProgress >= 0.98 ? `url(#arrow-${accent})` : undefined}
              />

              {/* Animated data-flow particles */}
              {edgeProgress >= 1 &&
                Array.from({ length: particlesPerEdge }).map((_, pIdx) => {
                  const offset = (pIdx / particlesPerEdge + ((frame - edgeDrawEnd) / 60)) % 1;
                  // Sample point on the cubic bezier at t=offset
                  const t = offset;
                  const t1 = 1 - t;
                  const bx =
                    t1 * t1 * t1 * from.x +
                    3 * t1 * t1 * t * cx1 +
                    3 * t1 * t * t * cx2 +
                    t * t * t * to.x;
                  const by =
                    t1 * t1 * t1 * from.y +
                    3 * t1 * t1 * t * cy1 +
                    3 * t1 * t * t * cy2 +
                    t * t * t * to.y;

                  // Fade in near start and out near end
                  const particleOpacity =
                    t < 0.08
                      ? t / 0.08
                      : t > 0.92
                      ? (1 - t) / 0.08
                      : 1;

                  return (
                    <circle
                      key={pIdx}
                      cx={bx}
                      cy={by}
                      r={5}
                      fill={color}
                      opacity={particleOpacity * 0.9}
                      filter="url(#glow)"
                    />
                  );
                })}
            </g>
          );
        })}

        {/* Glow filter for particles */}
        <defs>
          <filter id="glow" x="-100%" y="-100%" width="300%" height="300%">
            <feGaussianBlur stdDeviation="4" result="blur" />
            <feMerge>
              <feMergeNode in="blur" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
        </defs>
      </svg>

      {/* ── Nodes ── */}
      {nodes.map((node, nodeIndex) => {
        const nodeRevealFrame = startFrame + nodeIndex * nodeStaggerFrames;
        const { x, y } = px(node);
        const accent = node.accent ?? "cyan";
        const color = ACCENT_COLORS[accent];

        const scale = interpolate(
          frame,
          [nodeRevealFrame, nodeRevealFrame + 14],
          [0.4, 1],
          {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.out(Easing.back(1.4)),
          }
        );
        const opacity = interpolate(frame, [nodeRevealFrame, nodeRevealFrame + 8], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        });

        // Node box dimensions
        const nodeW = 170;
        const nodeH = node.sublabel ? 100 : 72;

        // Pulsing glow on node border
        const glowPulse =
          frame >= allNodesRevealEnd
            ? 0.4 + 0.3 * Math.sin((frame / 30) * Math.PI + nodeIndex * 1.2)
            : 0.4;

        return (
          <div
            key={node.id}
            style={{
              position: "absolute",
              left: x - nodeW / 2,
              top: y - nodeH / 2,
              width: nodeW,
              height: nodeH,
              opacity,
              transform: `scale(${scale})`,
              transformOrigin: "center center",
              borderRadius: 14,
              background: `linear-gradient(135deg, #0E1829 0%, #121F36 100%)`,
              border: `2px solid ${color}`,
              boxShadow: `0 0 ${24 * glowPulse}px ${color}55, inset 0 1px 0 rgba(255,255,255,0.05)`,
              display: "flex",
              flexDirection: "column",
              alignItems: "center",
              justifyContent: "center",
              gap: 4,
              padding: "10px 14px",
            }}
          >
            {node.icon && (
              <span style={{ fontSize: 24, lineHeight: 1 }}>{node.icon}</span>
            )}
            <span
              style={{
                fontFamily: BRAND_FONTS.arabic,
                fontSize: 18,
                fontWeight: 600,
                color: BRAND_COLORS.offWhite,
                textAlign: "center",
                lineHeight: 1.3,
                direction: /[\u0600-\u06FF]/.test(node.label) ? "rtl" : "ltr",
              }}
            >
              {node.label}
            </span>
            {node.sublabel && (
              <span
                style={{
                  fontFamily: BRAND_FONTS.arabic,
                  fontSize: 13,
                  color: BRAND_COLORS.mutedGray,
                  textAlign: "center",
                  lineHeight: 1.3,
                  direction: /[\u0600-\u06FF]/.test(node.sublabel) ? "rtl" : "ltr",
                }}
              >
                {node.sublabel}
              </span>
            )}
          </div>
        );
      })}
    </div>
  );
};
