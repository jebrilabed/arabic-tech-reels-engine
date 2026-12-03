import React from "react";
import {
  AbsoluteFill,
  Easing,
  interpolate,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { TransitionSeries, linearTiming } from "@remotion/transitions";
import { fade } from "@remotion/transitions/fade";
import { slide } from "@remotion/transitions/slide";
import { BRAND_COLORS } from "../../../src/config/brand";
import { ReelBackground } from "../../../src/components/branding/ReelBackground";

const SCENE_FRAMES = 240;
const TRANSITION_FRAMES = 15;
const FONT = "'Segoe UI', Arial, sans-serif";
const MUTED = "#9299AA";

const springEase = Easing.bezier(0.16, 1, 0.3, 1);

const KineticWords: React.FC<{
  text: string;
  fontSize: number;
  color?: string;
  maxWidth?: number;
  align?: "center" | "right";
}> = ({ text, fontSize, color = BRAND_COLORS.offWhite, maxWidth = 860, align = "center" }) => {
  const frame = useCurrentFrame();
  const words = text.trim().split(/\s+/u);
  return (
    <div dir="rtl" lang="ar" style={{ width: maxWidth, maxWidth: "100%", display: "flex", flexWrap: "wrap", justifyContent: align === "center" ? "center" : "flex-start", columnGap: 16, rowGap: 8, color, fontFamily: FONT, fontSize, fontWeight: 750, lineHeight: 1.42, textAlign: align, unicodeBidi: "plaintext" }}>
      {words.map((word, index) => {
        const progress = interpolate(frame, [index * 6, index * 6 + 16], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: springEase });
        return <span key={index} style={{ opacity: progress, transform: "translateY(" + ((1 - progress) * 34) + "px) scale(" + (0.94 + 0.06 * progress) + ")", display: "inline-block", unicodeBidi: "isolate" }}>{word}</span>;
      })}
    </div>
  );
};

const GlassCard: React.FC<{ children: React.ReactNode; style?: React.CSSProperties; accent?: string }> = ({ children, style, accent = "rgba(41,221,224,.35)" }) => (
  <div style={{ border: "1px solid " + accent, borderRadius: 26, background: "linear-gradient(145deg, rgba(18,31,59,.94), rgba(8,14,31,.96))", boxShadow: "0 22px 68px rgba(0,0,0,.32), inset 0 0 30px rgba(41,221,224,.035)", ...style }}>{children}</div>
);

const Pill: React.FC<{ children: React.ReactNode; accent?: string }> = ({ children, accent = BRAND_COLORS.cyan }) => (
  <div style={{ display: "inline-flex", alignItems: "center", gap: 12, padding: "13px 22px", border: "1px solid " + accent + "66", borderRadius: 999, background: "rgba(7,12,28,.75)", color: accent, fontFamily: FONT, fontSize: 25, fontWeight: 700, letterSpacing: 0.2 }}>{children}</div>
);

const SceneHeader: React.FC<{ index: string; title: string; subtitle: string }> = ({ index, title, subtitle }) => (
  <div style={{ position: "absolute", top: 142, left: 84, right: 84, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
    <Pill><span style={{ color: BRAND_COLORS.orange }}>{index}</span><span>{title}</span></Pill>
    <div style={{ color: MUTED, fontFamily: FONT, fontSize: 27, textAlign: "center", direction: "rtl" }}>{subtitle}</div>
  </div>
);

const DocumentIcon: React.FC<{ color?: string; small?: boolean }> = ({ color = BRAND_COLORS.cyan, small = false }) => {
  const width = small ? 44 : 68;
  const height = small ? 54 : 82;
  return (
    <div style={{ width, height, border: "2px solid " + color, borderRadius: 9, position: "relative", background: "rgba(41,221,224,.06)", boxShadow: "0 0 22px " + color + "22" }}>
      <div style={{ position: "absolute", left: 10, right: 10, top: small ? 17 : 25, height: 3, borderRadius: 4, background: color, opacity: 0.85 }} />
      <div style={{ position: "absolute", left: 10, right: small ? 18 : 24, top: small ? 28 : 40, height: 3, borderRadius: 4, background: color, opacity: 0.5 }} />
      <div style={{ position: "absolute", left: 10, right: small ? 14 : 20, top: small ? 38 : 55, height: 3, borderRadius: 4, background: color, opacity: 0.3 }} />
    </div>
  );
};

const Arrow: React.FC<{ width?: number; vertical?: boolean; active?: number }> = ({ width = 90, vertical = false, active = 0.7 }) => (
  <div style={{ width: vertical ? 4 : width, height: vertical ? 56 : 4, position: "relative", background: "rgba(41,221,224,.2)", borderRadius: 4, overflow: "visible" }}>
    <div style={{ position: "absolute", inset: vertical ? "0 0 auto" : "0 auto 0 0", width: vertical ? 4 : (width * active), height: vertical ? 56 * active : 4, background: "linear-gradient(90deg, " + BRAND_COLORS.cyan + ", " + BRAND_COLORS.orange + ")", boxShadow: "0 0 18px rgba(41,221,224,.55)" }} />
    {vertical ? <div style={{ position: "absolute", bottom: -4, left: -6, width: 12, height: 12, borderRight: "3px solid " + BRAND_COLORS.cyan, borderBottom: "3px solid " + BRAND_COLORS.cyan, transform: "rotate(45deg)" }} /> : <div style={{ position: "absolute", right: -4, top: -6, width: 12, height: 12, borderTop: "3px solid " + BRAND_COLORS.cyan, borderRight: "3px solid " + BRAND_COLORS.cyan, transform: "rotate(45deg)" }} />}
  </div>
);

const Database: React.FC<{ size?: number; glow?: number }> = ({ size = 150, glow = 0.5 }) => (
  <div style={{ width: size, height: size * 0.82, position: "relative", filter: "drop-shadow(0 0 24px rgba(41,221,224," + glow + "))" }}>
    <div style={{ position: "absolute", top: 0, left: 0, right: 0, height: size * 0.26, border: "3px solid " + BRAND_COLORS.cyan, borderRadius: "50%", background: "#111b34", zIndex: 2 }} />
    <div style={{ position: "absolute", top: size * 0.14, left: 0, right: 0, height: size * 0.54, border: "3px solid " + BRAND_COLORS.cyan, borderTop: "none", borderRadius: "0 0 50% 50%", background: "linear-gradient(180deg, rgba(41,221,224,.14), rgba(11,16,32,.94))" }} />
    <div style={{ position: "absolute", top: size * 0.38, left: 4, right: 4, height: size * 0.24, borderBottom: "2px solid rgba(41,221,224,.68)", borderRadius: "0 0 50% 50%" }} />
    <div style={{ position: "absolute", top: size * 0.6, left: 4, right: 4, height: size * 0.18, borderBottom: "2px solid rgba(41,221,224,.45)", borderRadius: "0 0 50% 50%" }} />
  </div>
);

const Network: React.FC<{ frame: number; highlight?: number }> = ({ frame, highlight = 1 }) => {
  const nodes = [{ x: 50, y: 50 }, { x: 22, y: 25 }, { x: 76, y: 19 }, { x: 16, y: 74 }, { x: 82, y: 75 }, { x: 52, y: 91 }, { x: 49, y: 13 }];
  return (
    <div style={{ width: 390, height: 300, position: "relative" }}>
      <svg viewBox="0 0 100 100" width="390" height="300" style={{ position: "absolute", inset: 0, overflow: "visible" }}>
        {nodes.slice(1).map((node, index) => <line key={index} x1="50" y1="50" x2={node.x} y2={node.y} stroke={index + 1 === highlight ? BRAND_COLORS.orange : "rgba(41,221,224,.5)"} strokeWidth={index + 1 === highlight ? 1.8 : 0.8} strokeDasharray="3 2" strokeDashoffset={String((frame * 0.35) % 10)} />)}
      </svg>
      {nodes.map((node, index) => {
        const selected = index === highlight;
        const color = selected ? BRAND_COLORS.orange : BRAND_COLORS.cyan;
        const pulse = selected ? 1 + Math.sin(frame / 8) * 0.08 : 1;
        return <div key={index} style={{ position: "absolute", left: node.x + "%", top: node.y + "%", width: selected ? 27 : 18, height: selected ? 27 : 18, margin: selected ? -13.5 : -9, scale: String(pulse), borderRadius: "50%", border: "2px solid " + color, background: "#0b1020", boxShadow: "0 0 18px " + color + "77" }} />;
      })}
    </div>
  );
};

const FloatingParticles: React.FC<{ frame: number }> = ({ frame }) => (
  <div style={{ position: "absolute", inset: 0, pointerEvents: "none" }}>
    {Array.from({ length: 18 }, (_, i) => {
      const x = 7 + ((i * 47) % 86);
      const y = (i * 61 + frame * (0.05 + (i % 3) * 0.025)) % 100;
      const color = i % 5 === 0 ? BRAND_COLORS.orange : BRAND_COLORS.cyan;
      return <div key={i} style={{ position: "absolute", left: x + "%", top: y + "%", width: i % 4 === 0 ? 5 : 3, height: i % 4 === 0 ? 5 : 3, borderRadius: "50%", background: color, opacity: 0.35, boxShadow: "0 0 12px " + color }} />;
    })}
  </div>
);

const HeroScene: React.FC = () => {
  const frame = useCurrentFrame();
  const ringScale = interpolate(frame, [0, 70, 210], [0.72, 1.08, 0.96], { extrapolateRight: "clamp", easing: springEase });
  const sweep = interpolate(frame, [0, 240], [-110, 110], { extrapolateRight: "clamp" });
  const cards = [{ x: 135, y: 370 }, { x: 755, y: 430 }, { x: 175, y: 1110 }, { x: 760, y: 1070 }];
  return (
    <AbsoluteFill>
      <FloatingParticles frame={frame} />
      <div style={{ position: "absolute", top: 176, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Pill accent={BRAND_COLORS.orange}>شرح بصري • ٣٨ ثانية</Pill></div>
      {cards.map((card, index) => {
        const bob = Math.sin(frame / 16 + index) * 12;
        return <GlassCard key={index} style={{ position: "absolute", left: card.x, top: card.y + bob, width: 150, height: 158, display: "grid", placeItems: "center", transform: "rotate(" + (index % 2 ? 5 : -5) + "deg)" }}><DocumentIcon color={index % 2 ? BRAND_COLORS.orange : BRAND_COLORS.cyan} /></GlassCard>;
      })}
      <div style={{ position: "absolute", left: "50%", top: 635, width: 500, height: 500, marginLeft: -250, border: "2px solid rgba(41,221,224,.22)", borderRadius: "50%", scale: String(ringScale), boxShadow: "0 0 75px rgba(41,221,224,.08), inset 0 0 75px rgba(41,221,224,.05)" }}>
        <div style={{ position: "absolute", inset: 34, border: "1px solid rgba(255,173,36,.25)", borderRadius: "50%" }} />
        <div style={{ position: "absolute", left: "50%", top: "50%", width: 2, height: 240, marginTop: -120, background: "linear-gradient(transparent, " + BRAND_COLORS.cyan + ", transparent)", transformOrigin: "center", transform: "rotate(" + (frame * 1.8) + "deg)", boxShadow: "0 0 16px " + BRAND_COLORS.cyan }} />
      </div>
      <div style={{ position: "absolute", top: 710, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <span style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontWeight: 800, fontSize: 104 }}>RAG</span>
        <span style={{ width: 9, height: 94, borderRadius: 8, background: BRAND_COLORS.orange, boxShadow: "0 0 34px rgba(255,173,36,.65)" }} />
      </div>
      <div style={{ position: "absolute", top: 855, left: 90, right: 90, display: "flex", justifyContent: "center" }}><KineticWords text="كيف تعمل هذه التقنية؟" fontSize={73} /></div>
      <div style={{ position: "absolute", top: 1050, left: 100, right: 100, textAlign: "center", color: MUTED, fontFamily: FONT, fontSize: 35, direction: "rtl" }}>إجابات تستند إلى مستنداتك</div>
      <div style={{ position: "absolute", top: 1210, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 22 }}>
        <Pill>سؤال</Pill><Arrow width={70} active={interpolate(frame % 45, [0, 45], [0, 1])} /><Pill accent={BRAND_COLORS.orange}>مصدر</Pill><Arrow width={70} active={interpolate((frame + 15) % 45, [0, 45], [0, 1])} /><Pill>إجابة</Pill>
      </div>
      <div style={{ position: "absolute", left: 0, right: 0, top: 1460, display: "flex", justifyContent: "center", opacity: interpolate(frame, [30, 60], [0, 0.8], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}><div style={{ width: 210, height: 2, background: "linear-gradient(90deg, transparent, " + BRAND_COLORS.cyan + ", " + BRAND_COLORS.orange + ", transparent)" }} /></div>
      <div style={{ position: "absolute", left: "50%", top: 1360, width: 3, height: 125, background: "rgba(41,221,224,.4)", transform: "translateX(" + sweep + "px)", filter: "blur(1px)" }} />
    </AbsoluteFill>
  );
};

const DocumentCard: React.FC<{ label: string; index: number; frame: number }> = ({ label, index, frame }) => {
  const rise = interpolate(frame, [20 + index * 10, 45 + index * 10], [45, 0], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: springEase });
  return (
    <GlassCard accent={index === 1 ? "rgba(255,173,36,.5)" : "rgba(41,221,224,.35)"} style={{ width: 196, height: 230, padding: 20, display: "flex", flexDirection: "column", justifyContent: "space-between", transform: "translateY(" + rise + "px) rotate(" + ((index - 1) * 2) + "deg)", opacity: interpolate(frame, [18 + index * 9, 42 + index * 9], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}><DocumentIcon small color={index === 1 ? BRAND_COLORS.orange : BRAND_COLORS.cyan} /><span style={{ color: MUTED, fontFamily: "monospace", fontSize: 16 }}>0{index + 1}</span></div>
      <div style={{ direction: "rtl", color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 24, fontWeight: 700, textAlign: "right" }}>{label}</div>
      <div style={{ height: 4, width: "75%", background: "rgba(146,153,170,.35)", borderRadius: 3 }} />
    </GlassCard>
  );
};

const AnimatedCounter: React.FC<{ frame: number }> = ({ frame }) => {
  const count = Math.round(interpolate(frame, [70, 150], [0, 3], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.cubic) }));
  return <div dir="rtl" style={{ display: "flex", alignItems: "center", gap: 14, fontFamily: FONT, fontSize: 30, color: MUTED }}>ملفات تجريبية <b style={{ color: BRAND_COLORS.orange, fontSize: 47, fontFamily: "monospace", minWidth: 50 }}>{String(count).padStart(2, "0")}</b></div>;
};

const IndexingScene: React.FC = () => {
  const frame = useCurrentFrame();
  const pulse = 0.62 + 0.22 * Math.sin(frame / 9);
  return (
    <AbsoluteFill>
      <SceneHeader index="٠١" title="فهرسة المعرفة" subtitle="تحضير مستنداتك للبحث" />
      <div style={{ position: "absolute", top: 390, left: 0, right: 0, display: "flex", justifyContent: "center", gap: 28 }}>
        <DocumentCard label="دليل التسجيل" index={0} frame={frame} /><DocumentCard label="الأسئلة الشائعة" index={1} frame={frame} /><DocumentCard label="معلومات البرنامج" index={2} frame={frame} />
      </div>
      <div style={{ position: "absolute", top: 664, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 22 }}>
        <span style={{ color: MUTED, fontFamily: FONT, fontSize: 25, direction: "rtl" }}>تقسيم إلى مقاطع</span><Arrow width={110} active={pulse} />
      </div>
      <div style={{ position: "absolute", top: 760, left: 0, right: 0, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        {Array.from({ length: 4 }, (_, i) => <GlassCard key={i} accent={i === 2 ? "rgba(255,173,36,.5)" : undefined} style={{ width: 130, height: 145, padding: 16, display: "flex", flexDirection: "column", justifyContent: "center", gap: 15, transform: "translateY(" + (Math.sin(frame / 10 + i) * 8) + "px)" }}><div style={{ height: 6, borderRadius: 4, background: i % 2 ? "rgba(146,153,170,.3)" : "rgba(41,221,224,.5)" }} /><div style={{ height: 6, width: "68%", borderRadius: 4, background: "rgba(146,153,170,.24)" }} /><span style={{ color: i === 2 ? BRAND_COLORS.orange : BRAND_COLORS.cyan, fontFamily: "monospace", fontSize: 15 }}>CHUNK 0{i + 1}</span></GlassCard>)}
      </div>
      <div style={{ position: "absolute", top: 930, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Arrow vertical active={pulse} /></div>
      <div style={{ position: "absolute", top: 1040, left: 0, right: 0, display: "flex", flexDirection: "column", alignItems: "center", gap: 12 }}>
        <Database size={150} glow={pulse * 0.45} />
        <Pill accent={BRAND_COLORS.orange}>فهرس متجهي</Pill>
      </div>
      <div style={{ position: "absolute", top: 1510, left: 0, right: 0, display: "flex", justifyContent: "center" }}><AnimatedCounter frame={frame} /></div>
      <div style={{ position: "absolute", left: "50%", top: 1260, width: 290, height: 130, transform: "translateX(-50%)", borderTop: "1px solid rgba(41,221,224,.3)", borderRadius: "50%" }} />
    </AbsoluteFill>
  );
};

const SearchScene: React.FC = () => {
  const frame = useCurrentFrame();
  const scan = interpolate(frame, [0, 180], [0, 1], { extrapolateRight: "clamp", easing: Easing.inOut(Easing.quad) });
  const resultOpacity = interpolate(frame, [70, 100], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return (
    <AbsoluteFill>
      <SceneHeader index="٠٢" title="استرجاع الأقرب" subtitle="البحث يطابق المعنى، لا الكلمات فقط" />
      <GlassCard style={{ position: "absolute", top: 370, left: 95, right: 95, height: 108, padding: "0 26px", display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <span style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 38, direction: "rtl" }}>متى يبدأ التسجيل؟</span>
        <div style={{ width: 52, height: 52, border: "4px solid " + BRAND_COLORS.cyan, borderRadius: "50%", position: "relative", boxShadow: "0 0 25px rgba(41,221,224,.24)" }}><div style={{ position: "absolute", right: -24, bottom: -8, width: 32, height: 5, borderRadius: 5, background: BRAND_COLORS.cyan, transform: "rotate(48deg)" }} /></div>
      </GlassCard>
      <div style={{ position: "absolute", top: 535, left: 0, right: 0, height: 350, display: "flex", justifyContent: "center", alignItems: "center" }}>
        <Network frame={frame} highlight={2} />
        <div style={{ position: "absolute", top: 0, height: 3, width: 500, left: 290 + scan * 220, background: "linear-gradient(90deg, transparent, " + BRAND_COLORS.cyan + ", " + BRAND_COLORS.orange + ", transparent)", boxShadow: "0 0 24px rgba(41,221,224,.65)", opacity: 0.9 }} />
      </div>
      <div style={{ position: "absolute", top: 900, left: 95, right: 95, display: "flex", flexDirection: "column", gap: 18 }}>
        <GlassCard style={{ padding: "23px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", borderColor: "rgba(255,173,36,.65)", opacity: resultOpacity, transform: "translateY(" + ((1 - resultOpacity) * 26) + "px)" }}>
          <div dir="rtl" style={{ textAlign: "right" }}><div style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 34, fontWeight: 700 }}>التسجيل يبدأ في ١٥ مايو</div><div style={{ color: MUTED, fontFamily: FONT, fontSize: 21, marginTop: 8 }}>دليل التسجيل • المقطع ٠٣</div></div><Pill accent={BRAND_COLORS.orange}>الأقرب</Pill>
        </GlassCard>
        <GlassCard style={{ padding: "19px 26px", display: "flex", alignItems: "center", justifyContent: "space-between", opacity: resultOpacity * 0.58 }}>
          <div dir="rtl" style={{ textAlign: "right" }}><div style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 29 }}>شروط المشاركة</div><div style={{ color: MUTED, fontFamily: FONT, fontSize: 20, marginTop: 6 }}>الأسئلة الشائعة • المقطع ٠١</div></div><span style={{ color: MUTED, fontFamily: "monospace", fontSize: 25 }}>02</span>
        </GlassCard>
      </div>
      <div style={{ position: "absolute", top: 1480, left: 0, right: 0, textAlign: "center", color: MUTED, fontFamily: FONT, fontSize: 27, direction: "rtl" }}>تُسترجع المقاطع الأكثر صلة بالسؤال</div>
    </AbsoluteFill>
  );
};

const ContextScene: React.FC = () => {
  const frame = useCurrentFrame();
  const feed = interpolate(frame, [30, 190], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: springEase });
  const codeParts = [
    { text: "prompt", color: BRAND_COLORS.cyan },
    { text: " = ", color: MUTED },
    { text: "question", color: BRAND_COLORS.orange },
    { text: " + ", color: MUTED },
    { text: "context", color: BRAND_COLORS.cyan },
  ];
  let charactersLeft = Math.floor(interpolate(frame, [42, 112], [0, 27], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: Easing.out(Easing.quad) }));
  const visibleCodeParts = codeParts.map((part) => {
    const visibleText = part.text.slice(0, charactersLeft);
    charactersLeft = Math.max(0, charactersLeft - visibleText.length);
    return { ...part, visibleText };
  });
  return (
    <AbsoluteFill>
      <SceneHeader index="٠٣" title="إضافة السياق" subtitle="المقاطع المسترجعة ترافق السؤال إلى النموذج" />
      <div style={{ position: "absolute", top: 400, left: 80, right: 80, display: "flex", justifyContent: "center", alignItems: "center", gap: 18 }}>
        <GlassCard style={{ width: 280, minHeight: 146, padding: 22, display: "flex", flexDirection: "column", gap: 13 }}>
          <Pill accent={BRAND_COLORS.orange}>السؤال</Pill><div dir="rtl" style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 28 }}>متى يبدأ التسجيل؟</div>
        </GlassCard>
        <Arrow width={65} active={feed} />
        <GlassCard style={{ width: 350, minHeight: 146, padding: 22, display: "flex", flexDirection: "column", gap: 13 }}>
          <Pill>سياق مسترجع</Pill><div dir="rtl" style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 25 }}>يبدأ التسجيل في ١٥ مايو</div>
        </GlassCard>
      </div>
      <div style={{ position: "absolute", top: 590, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Arrow vertical active={feed} /></div>
      <GlassCard style={{ position: "absolute", top: 700, left: 100, right: 100, height: 410, overflow: "hidden", borderColor: "rgba(41,221,224,.48)", opacity: interpolate(frame, [20, 50], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}>
        <div style={{ height: 60, display: "flex", alignItems: "center", gap: 10, padding: "0 22px", borderBottom: "1px solid rgba(146,153,170,.2)", color: MUTED, fontFamily: "monospace", fontSize: 18 }}><span style={{ width: 11, height: 11, borderRadius: "50%", background: BRAND_COLORS.orange }} /><span style={{ width: 11, height: 11, borderRadius: "50%", background: BRAND_COLORS.cyan }} /><span style={{ marginLeft: 8 }}>CONTEXT WINDOW</span></div>
        <div style={{ padding: "28px 34px", display: "flex", flexDirection: "column", gap: 21 }}>
          {[["السؤال", "متى يبدأ التسجيل؟", BRAND_COLORS.orange], ["المصدر", "دليل التسجيل • المقطع ٠٣", MUTED], ["السياق", "يبدأ التسجيل في ١٥ مايو", BRAND_COLORS.cyan]].map((line, index) => {
            const opacity = interpolate(frame, [40 + index * 20, 64 + index * 20], [0.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return <div key={index} style={{ display: "flex", gap: 22, alignItems: "center", opacity, transform: "translateX(" + ((1 - opacity) * 18) + "px)" }}><span style={{ width: 112, color: line[2] as string, fontFamily: FONT, fontSize: 25, fontWeight: 700, direction: "rtl", textAlign: "right" }}>{line[0]}</span><div style={{ width: 2, height: 38, background: line[2] as string, opacity: 0.55 }} /><span dir="rtl" style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 27 }}>{line[1]}</span></div>;
          })}
        </div>
        <div style={{ position: "absolute", left: 34, right: 34, bottom: 56, height: 60, padding: "0 16px", border: "1px solid rgba(41,221,224,.22)", borderRadius: 14, background: "rgba(5,10,24,.76)", display: "flex", alignItems: "center", gap: 18 }}>
          <span style={{ color: MUTED, fontFamily: "monospace", fontSize: 15, letterSpacing: 1 }}>PROMPT</span>
          <div dir="ltr" style={{ display: "flex", flex: 1, alignItems: "center", fontFamily: "monospace", fontSize: 21, whiteSpace: "pre" }}>
            {visibleCodeParts.map((part, index) => <span key={index} style={{ color: part.color }}>{part.visibleText}</span>)}
            <span style={{ width: 2, height: 24, background: BRAND_COLORS.orange, opacity: frame % 30 < 17 ? 1 : 0.2 }} />
          </div>
        </div>
        <div style={{ position: "absolute", right: 28, bottom: 28, color: MUTED, fontFamily: "monospace", fontSize: 17 }}>QUERY + RETRIEVED CONTEXT → LLM</div>
      </GlassCard>
      <div style={{ position: "absolute", top: 1190, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Network frame={frame} highlight={4} /></div>
    </AbsoluteFill>
  );
};

const AnswerScene: React.FC = () => {
  const frame = useCurrentFrame();
  const answerScale = interpolate(frame, [22, 48, 220], [0.88, 1, 1.015], { extrapolateLeft: "clamp", extrapolateRight: "clamp", easing: springEase });
  const glow = 0.16 + 0.09 * Math.sin(frame / 11);
  return (
    <AbsoluteFill>
      <FloatingParticles frame={frame} />
      <SceneHeader index="٠٤" title="إجابة مرتبطة بمصدر" subtitle="النموذج يصوغ الرد اعتماداً على السياق المسترجع" />
      <div style={{ position: "absolute", top: 460, left: 70, right: 70, display: "flex", justifyContent: "center" }}>
        <GlassCard style={{ width: 820, minHeight: 440, padding: "50px 48px", borderColor: "rgba(41,221,224,.68)", boxShadow: "0 0 80px rgba(41,221,224," + glow + "), 0 26px 70px rgba(0,0,0,.3)", transform: "scale(" + answerScale + ")", display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 30 }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12, color: BRAND_COLORS.cyan, fontFamily: FONT, fontSize: 27 }}><span style={{ width: 12, height: 12, borderRadius: "50%", background: BRAND_COLORS.cyan, boxShadow: "0 0 15px " + BRAND_COLORS.cyan }} />إجابة مولّدة من السياق</div>
          <div dir="rtl" style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 64, fontWeight: 750, textAlign: "center", lineHeight: 1.45 }}>يبدأ التسجيل في <span style={{ color: BRAND_COLORS.orange }}>١٥ مايو</span></div>
          <Pill accent={BRAND_COLORS.orange}>المصدر: دليل التسجيل</Pill>
        </GlassCard>
      </div>
      <div style={{ position: "absolute", top: 980, left: 0, right: 0, display: "flex", justifyContent: "center" }}><Pill>مثال توضيحي</Pill></div>
      <div style={{ position: "absolute", top: 1190, left: 100, right: 100, display: "flex", alignItems: "center", justifyContent: "center", gap: 20 }}>
        <Pill accent={BRAND_COLORS.orange}>استرجاع</Pill><span style={{ color: MUTED, fontSize: 36 }}>+</span><Pill>توليد</Pill><span style={{ color: MUTED, fontSize: 36 }}>=</span><span style={{ color: BRAND_COLORS.offWhite, fontFamily: FONT, fontSize: 52, fontWeight: 800 }}>RAG</span>
      </div>
      <div style={{ position: "absolute", top: 1430, left: 0, right: 0, display: "flex", justifyContent: "center", opacity: interpolate(frame, [100, 150], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) }}><Pill accent={BRAND_COLORS.cyan}>السؤال • السياق • إجابة موثّقة</Pill></div>
    </AbsoluteFill>
  );
};

const transition = linearTiming({ durationInFrames: TRANSITION_FRAMES });

export const RagMotionReel: React.FC = () => {
  const { fps } = useVideoConfig();
  return (
    <AbsoluteFill style={{ backgroundColor: BRAND_COLORS.darkNavy, overflow: "hidden" }}>
      <ReelBackground showGrid accentGlow="center" subtleZoom floatingGlow dualGradientLight ambientParticles />
      <TransitionSeries>
        <TransitionSeries.Sequence name="01 — الفكرة" durationInFrames={SCENE_FRAMES}>
          <HeroScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={transition} />
        <TransitionSeries.Sequence name="02 — فهرسة المعرفة" durationInFrames={SCENE_FRAMES}>
          <IndexingScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={transition} />
        <TransitionSeries.Sequence name="03 — استرجاع الأقرب" durationInFrames={SCENE_FRAMES}>
          <SearchScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={slide({ direction: "from-right" })} timing={transition} />
        <TransitionSeries.Sequence name="04 — إضافة السياق" durationInFrames={SCENE_FRAMES}>
          <ContextScene />
        </TransitionSeries.Sequence>
        <TransitionSeries.Transition presentation={fade()} timing={transition} />
        <TransitionSeries.Sequence name="05 — إجابة بمصدر" durationInFrames={SCENE_FRAMES}>
          <AnswerScene />
        </TransitionSeries.Sequence>
      </TransitionSeries>
      <div style={{ position: "absolute", bottom: 50, left: 68, right: 68, display: "flex", justifyContent: "space-between", color: "rgba(146,153,170,.48)", fontFamily: "monospace", fontSize: 15, pointerEvents: "none" }}>
        <span>RAG / VISUAL GUIDE</span><span>{fps} FPS</span>
      </div>
    </AbsoluteFill>
  );
};

export const RAG_REEL_DURATION_FRAMES = (SCENE_FRAMES * 5) - (TRANSITION_FRAMES * 4);
