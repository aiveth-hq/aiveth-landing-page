import { useId, useState, type ReactNode } from "react";
import { mono, t } from "@/site/theme";

/** Before and after, in one frame: drag the handle (or use the arrow keys — it is a real slider)
 *  to move between the two. Both sides are complete on their own, so nothing is lost at rest. */
export function BeforeAfter({ before, after, beforeLabel, afterLabel }: {
  before: ReactNode; after: ReactNode; beforeLabel: string; afterLabel: string;
}) {
  const [at, setAt] = useState(50);
  const id = useId();
  const tag = (text: string, side: "left" | "right", tone: string) => (
    <span style={{ position: "absolute", top: 14, [side]: 14, zIndex: 3, fontFamily: mono, fontSize: 11, letterSpacing: ".08em",
      color: tone, background: t.glass, border: `1px solid ${t.glassLine}`, padding: "4px 10px", borderRadius: 999 }}>{text.toUpperCase()}</span>
  );
  return (
    <div>
      <div style={{ position: "relative", borderRadius: 28, overflow: "hidden", border: `1px solid ${t.border}`, boxShadow: t.stageShadow, background: t.stage }}>
        <div style={{ padding: "clamp(48px, 6vw, 64px) clamp(16px, 3vw, 36px) clamp(20px, 3vw, 36px)" }}>{after}</div>
        <div aria-hidden="true" style={{ position: "absolute", inset: 0, background: t.surface2, clipPath: `inset(0 ${100 - at}% 0 0)`,
          padding: "clamp(48px, 6vw, 64px) clamp(16px, 3vw, 36px) clamp(20px, 3vw, 36px)" }}>{before}</div>
        {tag(beforeLabel, "left", t.danger)}
        {tag(afterLabel, "right", t.green)}
        <div aria-hidden="true" style={{ position: "absolute", top: 0, bottom: 0, left: `${at}%`, width: 2, marginLeft: -1, background: t.text, zIndex: 2 }}>
          <span style={{ position: "absolute", top: "50%", left: "50%", transform: "translate(-50%,-50%)", width: 40, height: 40, borderRadius: 999,
            background: t.btnBg, color: t.btnText, display: "grid", placeItems: "center", fontFamily: mono, fontSize: 14, boxShadow: t.floatShadow }}>‹›</span>
        </div>
        <label htmlFor={id} style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
          How much of “{beforeLabel}” to show
        </label>
        <input id={id} type="range" min={0} max={100} value={at} onChange={(e) => setAt(Number(e.target.value))}
          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", opacity: 0, cursor: "ew-resize", zIndex: 4, margin: 0 }} />
      </div>
      <div className="sr-only" style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>
        <h3>{beforeLabel}</h3>{before}
      </div>
    </div>
  );
}

/** One step of a flow, for either side. */
export function FlowStep({ text, tone, last }: { text: string; tone: "ok" | "bad" | "warn" | "plain"; last?: boolean }) {
  const [fg, bg] = tone === "ok" ? [t.green, t.greenSoft] : tone === "bad" ? [t.danger, t.dangerSoft] : tone === "warn" ? [t.amber, t.amberSoft] : [t.text2, t.surface];
  return (
    <div style={{ display: "grid", justifyItems: "center", gap: 6 }}>
      <div style={{ width: "100%", padding: "12px 14px", borderRadius: 14, background: bg, color: fg, border: `1px solid ${t.border}`, fontWeight: 500, textAlign: "center" }}>{text}</div>
      {!last && <span aria-hidden="true" style={{ color: t.text3, lineHeight: 1 }}>↓</span>}
    </div>
  );
}
