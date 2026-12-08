import { useRef, useState, type PointerEvent } from "react";
import { mono, t } from "@/site/theme";
import { useFinePointer, useReducedMotion } from "./motion";

export interface SpotRow { seen: string; hidden: string }

/** A spotlight over a session: what every usual check sees ("all fine"), and — under the light —
 *  what Action Trust sees in the same moment. A mouse moves the light; the button shows every
 *  line at once (touch, keyboard, reduced motion). Nothing is hidden from a screen reader. */
export function Spotlight({ title, rows, verdictSeen, verdictHidden }: {
  title: string; rows: SpotRow[]; verdictSeen: string; verdictHidden: string;
}) {
  const box = useRef<HTMLDivElement>(null);
  const [spot, setSpot] = useState<{ x: number; y: number } | null>(null);
  const [all, setAll] = useState(false);
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const move = (e: PointerEvent<HTMLDivElement>) => {
    const r = box.current?.getBoundingClientRect();
    if (!r || all) return;
    setSpot({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const open = all || reduced;
  const mask = spot ? `radial-gradient(circle 130px at ${spot.x}% ${spot.y}%, #000 0 55%, transparent 100%)` : "linear-gradient(transparent, transparent)";
  const list = (hidden: boolean) => (
    <div style={{ display: "grid", gap: 8 }}>
      <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: hidden ? t.amber : t.text3 }}>
        {hidden ? "WHAT ACTION TRUST SEES" : title.toUpperCase()}
      </div>
      {rows.map((r) => (
        <div key={r.seen} style={{ display: "flex", gap: 10, alignItems: "baseline", padding: "10px 12px", borderRadius: 12,
          background: hidden ? `linear-gradient(${t.amberSoft}, ${t.amberSoft}), ${t.surface}` : t.surface, border: `1px solid ${hidden ? "transparent" : t.border}` }}>
          <span aria-hidden="true" style={{ fontFamily: mono, color: hidden ? t.amber : t.green }}>{hidden ? "!" : "✓"}</span>
          <span style={{ color: hidden ? t.text : t.text2 }}>{hidden ? r.hidden : r.seen}</span>
        </div>
      ))}
      <div style={{ marginTop: 4, fontFamily: mono, fontSize: 12, letterSpacing: ".06em", color: hidden ? t.amber : t.green }}>
        {hidden ? verdictHidden : verdictSeen}
      </div>
    </div>
  );
  return (
    <div>
      <div ref={box} onPointerMove={fine ? move : undefined} onPointerLeave={() => setSpot(null)}
        style={{ position: "relative", borderRadius: 24, border: `1px solid ${t.border}`, background: t.stage, padding: "clamp(16px, 2.5vw, 28px)", overflow: "hidden", cursor: fine && !open ? "crosshair" : undefined }}>
        {open ? list(true) : (
          <>
            {list(false)}
            {/* the same lines, as Action Trust sees them — shown only under the light */}
            <div aria-hidden="true" style={{ position: "absolute", inset: 0, padding: "clamp(16px, 2.5vw, 28px)", background: t.stage,
              WebkitMaskImage: mask, maskImage: mask, pointerEvents: "none" }}>
              {list(true)}
            </div>
            <div style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>{list(true)}</div>
          </>
        )}
      </div>
      <div style={{ marginTop: 12, display: "flex", gap: 12, alignItems: "center", flexWrap: "wrap" }}>
        <button type="button" onClick={() => setAll((a) => !a)} aria-pressed={all}
          style={{ minHeight: 40, padding: "0 16px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, color: t.text, fontSize: 14, fontWeight: 500 }}>
          {all ? "Hide what Action Trust sees" : "Show what Action Trust sees"}
        </button>
        {fine && !open && <span style={{ fontSize: 13, color: t.text3 }}>Or move the light over the session.</span>}
      </div>
    </div>
  );
}
