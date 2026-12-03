import React from "react";
import { interpolate, useCurrentFrame } from "remotion";
import { BRAND_COLORS } from "../../config/brand";
import { ScenePlanScene } from "../../schemas/videoProjectSchema";

export type AdvancedGraphicType = Extract<ScenePlanScene["visual"]["type"], "process" | "comparison" | "code" | "network" | "database" | "dataflow">;
type Props = { scene: ScenePlanScene; type: AdvancedGraphicType };

const surface = {
  border: "1px solid rgba(41,221,224,.36)",
  background: "linear-gradient(145deg, rgba(14,25,50,.96), rgba(7,12,28,.94))",
  boxShadow: "0 22px 70px rgba(0,0,0,.3), inset 0 0 32px rgba(41,221,224,.035)",
} as const;

const FlowNodes: React.FC<{ frame: number; count: number }> = ({ frame, count }) => {
  const progress = interpolate(frame, [0, 20], [0, 1], { extrapolateRight: "clamp" });
  return (
    <div style={{ width: 700, height: 180, display: "flex", alignItems: "center", justifyContent: "space-between", position: "relative" }}>
      <div style={{ position: "absolute", height: 3, left: 50, right: 50, top: 88, background: "rgba(41,221,224,.16)" }} />
      <div style={{ position: "absolute", height: 3, left: 50, width: Math.max(0, progress * 600), top: 88, background: "linear-gradient(90deg, #29DDE0, #FFAD24)", boxShadow: "0 0 18px #29DDE0" }} />
      {Array.from({ length: count }, (_, index) => {
        const active = progress >= index / Math.max(1, count - 1);
        const accent = index % 2 ? BRAND_COLORS.orange : BRAND_COLORS.cyan;
        return <div key={index} style={{ width: 74, height: 74, zIndex: 1, borderRadius: index === 1 ? 22 : "50%", border: "2px solid " + (active ? accent : "rgba(146,153,170,.45)"), background: active ? "rgba(11,16,32,.98)" : "rgba(11,16,32,.72)", boxShadow: active ? "0 0 28px " + (index % 2 ? "rgba(255,173,36,.22)" : "rgba(41,221,224,.22)") : "none" }} />;
      })}
    </div>
  );
};

const ComparisonPanels: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ width: 650, height: 260, display: "grid", gridTemplateColumns: "1fr 1fr", gap: 20, position: "relative" }}>
    {[0, 1].map((side) => <div key={side} style={{ ...surface, borderColor: side ? "rgba(255,173,36,.42)" : "rgba(41,221,224,.42)", borderRadius: 24, padding: 30, display: "flex", flexDirection: "column", justifyContent: "center", gap: 18, transform: "translateY(" + (Math.sin(frame / 10 + side) * 5) + "px)" }}>
      {[88, 73, 58].map((width, index) => <div key={index} style={{ width: width + "%", height: 12, borderRadius: 10, background: side ? "rgba(255,173,36,.6)" : "rgba(41,221,224,.6)", opacity: 0.9 - index * 0.18 }} />)}
    </div>)}
    <div style={{ position: "absolute", left: "50%", top: "50%", width: 52, height: 52, margin: -26, display: "grid", placeItems: "center", borderRadius: "50%", border: "1px solid rgba(244,244,248,.28)", background: "#0B1020", color: BRAND_COLORS.offWhite, fontSize: 26, fontWeight: 700 }}>↔</div>
  </div>
);

const CodePanel: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ ...surface, width: 570, height: 265, borderRadius: 22, overflow: "hidden", transform: "translateY(" + (Math.sin(frame / 13) * 4) + "px)" }}>
    <div style={{ height: 44, display: "flex", alignItems: "center", gap: 9, padding: "0 18px", borderBottom: "1px solid rgba(146,153,170,.18)", background: "rgba(255,255,255,.025)" }}>
      {[BRAND_COLORS.orange, BRAND_COLORS.cyan, BRAND_COLORS.mutedGray].map((color) => <i key={color} style={{ width: 10, height: 10, borderRadius: "50%", background: color }} />)}
      <span style={{ marginLeft: 8, color: BRAND_COLORS.mutedGray, fontFamily: "monospace", fontSize: 13 }}>SOURCE</span>
    </div>
    <div style={{ padding: "24px 30px", display: "flex", flexDirection: "column", gap: 15 }}>
      {[72, 88, 54, 78, 43].map((width, index) => <div key={index} style={{ display: "flex", gap: 17, alignItems: "center" }}><span style={{ color: BRAND_COLORS.mutedGray, fontFamily: "monospace", fontSize: 15 }}>{String(index + 1).padStart(2, "0")}</span><div style={{ width: width + "%", height: 8, borderRadius: 6, background: index % 2 ? "rgba(41,221,224,.62)" : "rgba(255,173,36,.58)" }} /></div>)}
    </div>
  </div>
);

const DatabaseStack: React.FC = () => (
  <div style={{ position: "relative", width: 240, height: 220, display: "flex", flexDirection: "column", justifyContent: "space-between", filter: "drop-shadow(0 15px 32px rgba(41,221,224,.12))" }}>
    {[0, 1, 2].map((index) => <div key={index} style={{ height: 76, marginTop: index ? -26 : 0, border: "2px solid " + (index === 1 ? BRAND_COLORS.orange : BRAND_COLORS.cyan), borderRadius: "50% / 22%", background: "linear-gradient(90deg, rgba(41,221,224,.09), rgba(11,16,32,.94) 30%, rgba(11,16,32,.94) 70%, rgba(41,221,224,.09))", boxShadow: "inset 0 -10px 0 rgba(41,221,224,.045)" }} />)}
  </div>
);

const NetworkMap: React.FC<{ frame: number }> = ({ frame }) => {
  const nodes = [{ x: 50, y: 50 }, { x: 26, y: 25 }, { x: 78, y: 23 }, { x: 20, y: 79 }, { x: 78, y: 77 }, { x: 50, y: 90 }];
  return (
    <div style={{ width: 430, height: 310, position: "relative" }}>
      <svg width="430" height="310" viewBox="0 0 100 100" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {nodes.slice(1).map((node, index) => <line key={index} x1="50" y1="50" x2={node.x} y2={node.y} stroke="rgba(41,221,224,.55)" strokeWidth="0.7" strokeDasharray="3 2" strokeDashoffset={String(-frame % 10)} />)}
      </svg>
      {nodes.map((node, index) => <div key={index} style={{ position: "absolute", left: node.x + "%", top: node.y + "%", width: index ? 24 : 52, height: index ? 24 : 52, margin: index ? -12 : -26, borderRadius: "50%", border: "2px solid " + (index === 0 ? BRAND_COLORS.orange : BRAND_COLORS.cyan), background: "rgba(11,16,32,.96)", boxShadow: index === 0 ? "0 0 32px rgba(255,173,36,.28)" : "0 0 18px rgba(41,221,224,.2)" }} />)}
    </div>
  );
};

export const AdvancedTechGraphic: React.FC<Props> = ({ scene, type }) => {
  const frame = useCurrentFrame();
  switch (type) {
    case "process": return <FlowNodes frame={frame} count={4} />;
    case "dataflow": return <FlowNodes frame={frame} count={3} />;
    case "comparison": return <ComparisonPanels frame={frame} />;
    case "code": return <CodePanel frame={frame} />;
    case "database": return <DatabaseStack />;
    case "network": return <NetworkMap frame={frame} />;
    default: return <span>{scene.visual.purpose}</span>;
  }
};
