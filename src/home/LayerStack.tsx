import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { mono, t } from "@/site/theme";
import { LAYERS } from "./actionTrustFacts";

/* Action Trust's eight layers as a stack you can explore: move over a layer (or tap it, or use
 * the arrow keys) and it lifts, with its meaning in plain words beside it. "Follow an action"
 * walks one action up from L0 to L7. Desktop draws angled plates; a phone gets a tap list. */

const STATUS = {
  today: { word: "In Aiveth today", mark: "✓" },
  partly: { word: "Partly in Aiveth today", mark: "◐" },
  coming: { word: "Coming", mark: "◌" },
} as const;

const PLATE = 46; // vertical step between plates (px)

const CSS =
  ".av-stack{display:grid;grid-template-columns:minmax(0,1.05fr) minmax(0,.95fr);gap:40px;align-items:center}" +
  ".av-stack-3d{position:relative;height:" + (PLATE * 7 + 250) + "px;perspective:1400px}" +
  ".av-plates{position:absolute;inset:0;transform-style:preserve-3d}" +
  ".av-plate{position:absolute;left:12%;width:52%;height:150px;border-radius:22px;transform:rotateX(58deg) rotateZ(-36deg);transform-origin:center;" +
  "transition:transform .35s cubic-bezier(.16,1,.3,1),top .35s cubic-bezier(.16,1,.3,1),box-shadow .35s,background .35s,opacity .35s;cursor:pointer}" +
  ".av-plate.on{transform:rotateX(58deg) rotateZ(-36deg) translateZ(34px)}" +
  ".av-labels{position:absolute;right:0;top:0;bottom:0;width:38%}" +
  ".av-lbl{position:absolute;left:0;right:0;transition:top .35s cubic-bezier(.16,1,.3,1);display:flex;align-items:center;gap:10px;border:0;background:transparent;padding:6px 8px;border-radius:999px;text-align:left;cursor:pointer;min-height:40px}" +
  ".av-stack-list{display:none}" +
  "@media (max-width:899px){.av-stack{grid-template-columns:minmax(0,1fr)}.av-stack-3d,.av-stack-panel{display:none!important}.av-stack-list{display:grid;gap:8px}}" +
  "@keyframes av-ping{0%{box-shadow:0 0 0 0 rgba(29,78,216,.45)}100%{box-shadow:0 0 0 14px rgba(29,78,216,0)}}" +
  ".av-dot{animation:av-ping 1.2s ease-out infinite}" +
  "@media (prefers-reduced-motion:reduce){.av-plate{transition:none}.av-dot{animation:none}}";

export default function LayerStack() {
  const [on, setOn] = useState(4); // Decide: the heart of it
  const [walking, setWalking] = useState(false);
  const timer = useRef<number | undefined>(undefined);
  useEffect(() => () => window.clearInterval(timer.current), []);
  const walk = () => {
    window.clearInterval(timer.current);
    setWalking(true);
    setOn(0);
    let i = 0;
    timer.current = window.setInterval(() => {
      i += 1;
      if (i >= LAYERS.length) { window.clearInterval(timer.current); setWalking(false); return; }
      setOn(i);
    }, 1100);
  };
  const pick = (i: number) => { window.clearInterval(timer.current); setWalking(false); setOn(i); };
  const keys = (e: KeyboardEvent) => {
    if (e.key === "ArrowUp") { e.preventDefault(); pick(Math.min(on + 1, LAYERS.length - 1)); }
    if (e.key === "ArrowDown") { e.preventDefault(); pick(Math.max(on - 1, 0)); }
  };
  const l = LAYERS[on];
  const s = STATUS[l.status];
  const FAN = 64; // the plates above the chosen one slide up to show it whole
  const top = (i: number) => (LAYERS.length - 1 - i) * PLATE + 40 - (i > on ? FAN : 0); // L7 at the top
  return (
    <div className="av-stack">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div className="av-stack-3d" onKeyDown={keys}>
        <div className="av-plates" aria-hidden="true">
          {LAYERS.map((x, i) => {
            const lit = i === on;
            const below = i < on;
            return (
              <div key={x.code} className={`av-plate${lit ? " on" : ""}`} onMouseEnter={() => pick(i)} onClick={() => pick(i)}
                style={{
                  top: top(i), zIndex: lit ? 50 : i,
                  background: lit ? `linear-gradient(135deg, ${t.brand}, #0891B2)` : below && walking ? t.brandSoft : t.glass,
                  border: `1px solid ${lit ? "transparent" : t.border}`,
                  boxShadow: lit ? "0 30px 60px rgba(29,78,216,.35)" : t.softShadow,
                  opacity: lit ? 1 : i > on ? 0.55 : 0.9,
                }}>
                <span style={{ position: "absolute", left: 18, top: 14, fontFamily: mono, fontSize: 13, letterSpacing: ".08em", color: lit ? "#FFFFFF" : t.text3 }}>{x.code}</span>
              </div>
            );
          })}
        </div>
        <div className="av-labels" role="listbox" aria-label="Action Trust's layers" aria-activedescendant={`av-layer-${l.code}`}>
          {LAYERS.map((x, i) => {
            const lit = i === on;
            return (
              <button key={x.code} id={`av-layer-${x.code}`} type="button" role="option" aria-selected={lit} className="av-lbl"
                onMouseEnter={() => pick(i)} onFocus={() => pick(i)} onClick={() => pick(i)}
                style={{ top: top(i) + 70, background: lit ? t.surface : "transparent", boxShadow: lit ? t.softShadow : "none" }}>
                <span className={lit ? "av-dot" : undefined} style={{ width: 9, height: 9, flex: "none", borderRadius: 999, background: lit ? t.brand : t.track }} />
                <span style={{ fontFamily: mono, fontSize: 11, color: t.text3 }}>{x.code}</span>
                <span style={{ fontSize: 15, fontWeight: lit ? 600 : 500, color: lit ? t.text : t.text2 }}>{x.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      <div className="av-stack-list" role="list">
        {[...LAYERS].reverse().map((x) => {
          const i = LAYERS.indexOf(x);
          const lit = i === on;
          return (
            <div key={x.code} role="listitem" style={{ display: "grid", gap: 8 }}>
            <button type="button" aria-expanded={lit} onClick={() => pick(i)}
              style={{ display: "flex", alignItems: "center", gap: 12, minHeight: 52, padding: "0 16px", borderRadius: 16, textAlign: "left", border: `1px solid ${lit ? "transparent" : t.border}`, background: lit ? `linear-gradient(135deg, ${t.brand}, #0891B2)` : t.surface, color: lit ? "#FFFFFF" : t.text }}>
              <span style={{ fontFamily: mono, fontSize: 12, opacity: 0.8 }}>{x.code}</span>
              <span style={{ fontSize: 16, fontWeight: 600 }}>{x.name}</span>
              <span style={{ marginLeft: "auto", fontSize: 12, opacity: 0.85 }}>{STATUS[x.status].mark} {STATUS[x.status].word}</span>
            </button>
            {lit && (
              <div className="gc-row-in" style={{ borderRadius: 16, border: `1px solid ${t.border}`, background: t.surface, padding: 16 }}>
                <p style={{ margin: 0, fontSize: 16, lineHeight: 1.55 }}>{x.simple}</p>
                <p style={{ margin: "10px 0 0", fontSize: 14, color: t.text2 }}><span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: t.text3 }}>FOR ASHA · </span>{x.asha}</p>
              </div>
            )}
            </div>
          );
        })}
      </div>

      <div className="av-stack-panel" aria-live="polite" style={{ borderRadius: 24, border: `1px solid ${t.border}`, background: t.surface, boxShadow: t.softShadow, padding: "clamp(22px, 3vw, 32px)" }}>
        <div key={l.code} className="gc-row-in">
          <div style={{ display: "flex", alignItems: "center", gap: 10, flexWrap: "wrap" }}>
            <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: ".08em", color: t.brand }}>LAYER {l.code.slice(1)} OF 7</span>
            <span style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: ".06em", color: l.status === "today" ? t.green : l.status === "partly" ? t.brand : t.members, background: l.status === "today" ? t.greenSoft : l.status === "partly" ? t.brandSoft : t.membersSoft, padding: "2px 9px", borderRadius: 999 }}>
              {s.mark} {s.word.toUpperCase()}
            </span>
          </div>
          <h3 style={{ margin: "12px 0 0", fontSize: "clamp(28px, 3vw, 40px)", fontWeight: 500, letterSpacing: "-0.035em", lineHeight: 1.05 }}>{l.name}</h3>
          <p style={{ margin: "12px 0 0", fontSize: 17, lineHeight: 1.55 }}>{l.simple}</p>
          <div style={{ marginTop: 18, padding: 16, borderRadius: 16, background: t.surface2 }}>
            <div style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: t.text3 }}>FOR ASHA</div>
            <p style={{ margin: "6px 0 0", fontSize: 15, color: t.text2 }}>{l.asha}</p>
          </div>
        </div>
        <div style={{ marginTop: 20, display: "flex", gap: 10, flexWrap: "wrap", alignItems: "center" }}>
          <button type="button" onClick={walk} disabled={walking}
            style={{ height: 44, padding: "0 18px", borderRadius: 999, border: 0, background: t.btnBg, color: t.btnText, fontSize: 14.5, fontWeight: 500, opacity: walking ? 0.6 : 1 }}>
            {walking ? `Following… ${l.code}` : "Follow one action, bottom to top"}
          </button>
          <span style={{ fontSize: 13, color: t.text3 }}>Or move over a layer · tap · use ↑ ↓</span>
        </div>
      </div>
    </div>
  );
}
