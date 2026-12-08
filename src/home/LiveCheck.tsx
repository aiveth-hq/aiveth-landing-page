import { useEffect, useRef, useState } from "react";
import { SplitFlap } from "@/effects/SplitFlap";
import { useReducedMotion, useVisible } from "@/effects/motion";
import { mono, t } from "@/site/theme";
import { PILLARS, SCENARIOS } from "./actionTrustFacts";
import { DECISION_TONE, VERDICT, toneOf } from "./TrustViz";

const EVERY_MS = 6500;
const STEP_MS = 260;

/** The hero's product view: one risky action, checked live — each pillar answers in turn, then
 *  the decision flips onto the board. It turns through the four scenarios until someone picks one.
 *  At rest (and before scripts run) every answer is already shown. Sample data, labelled. */
export default function LiveCheck() {
  const [i, setI] = useState(0);
  const [picked, setPicked] = useState(false);
  const [step, setStep] = useState(PILLARS.length);
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const visible = useVisible(box);
  const s = SCENARIOS[i];

  useEffect(() => {
    if (picked || reduced || !visible) return undefined;
    const id = window.setInterval(() => setI((n) => (n + 1) % SCENARIOS.length), EVERY_MS);
    return () => window.clearInterval(id);
  }, [picked, reduced, visible]);

  useEffect(() => {
    if (reduced) { setStep(PILLARS.length); return undefined; }
    setStep(0);
    const id = window.setInterval(() => setStep((n) => { if (n >= PILLARS.length) window.clearInterval(id); return n + 1; }), STEP_MS);
    return () => window.clearInterval(id);
  }, [i, reduced]);

  const board = SCENARIOS.map((x) => ({ word: x.decision.toUpperCase(), tone: toneOf(DECISION_TONE[x.decision])[0], caption: x.label }));
  const done = step > PILLARS.length - 1;
  return (
    <div ref={box} style={{ position: "relative", borderRadius: 28, background: t.stage, border: `1px solid ${t.border}`, boxShadow: t.stageShadow, padding: "clamp(16px, 2.2vw, 26px)", overflow: "hidden", textAlign: "left" }}>
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 420, height: 420, right: "-20%", top: "-30%", background: t.meshA, animation: "av-drift-a 18s ease-in-out infinite alternate" }} />
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 380, height: 380, left: "-25%", bottom: "-35%", background: t.meshB, animation: "av-drift-b 20s ease-in-out infinite alternate" }} />
      <div style={{ position: "relative", display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10 }}>
        <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.brand }}>
          <span aria-hidden="true" className="av-live-dot" style={{ width: 7, height: 7, borderRadius: 999, background: t.green }} />ACTION TRUST · LIVE CHECK
        </span>
        <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: ".08em", color: t.text3, border: `1px solid ${t.border}`, padding: "2px 8px", borderRadius: 999 }}>SAMPLE DATA</span>
      </div>

      <div style={{ position: "relative", marginTop: 14, borderRadius: 18, background: t.glass, border: `1px solid ${t.glassLine}`, backdropFilter: "blur(12px)", WebkitBackdropFilter: "blur(12px)", padding: "12px 14px" }}>
        <div style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: t.text3 }}>RISKY ACTION · CHANGE_PAYOUT_ACCOUNT</div>
        <div style={{ marginTop: 4, fontWeight: 600 }}>New payout account ••6614</div>
        <div key={s.key} className="gc-row-in" style={{ marginTop: 2, fontSize: 13.5, color: t.text2 }}>{s.story}</div>
      </div>

      <ul aria-label="What each pillar says" style={{ position: "relative", listStyle: "none", margin: "12px 0 0", padding: 0, display: "grid", gap: 6 }}>
        {PILLARS.map((p, n) => {
          const v = VERDICT[s.verdicts[p.key]];
          const [fg, bg] = toneOf(v.tone);
          const shown = n < step;
          return (
            <li key={p.key} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 10, padding: "8px 12px", borderRadius: 12, background: t.surface, border: `1px solid ${t.border}` }}>
              <span style={{ display: "grid" }}>
                <span style={{ fontSize: 14, fontWeight: 600 }}>{p.name}</span>
                <span style={{ fontSize: 12, color: t.text3 }}>{p.asks}</span>
              </span>
              <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".06em", padding: "3px 9px", borderRadius: 999, whiteSpace: "nowrap",
                color: shown ? fg : t.text3, background: shown ? bg : "transparent", border: `1px solid ${shown ? "transparent" : t.border}`, transition: "background .25s, color .25s" }}>
                {shown ? v.word.toUpperCase() : "CHECKING"}
              </span>
            </li>
          );
        })}
      </ul>

      <div style={{ position: "relative", marginTop: 14, display: "flex", gap: 14, alignItems: "center", justifyContent: "space-between", flexWrap: "wrap" }}>
        <SplitFlap items={board} at={i} list={false} small />
        <div aria-live="polite" style={{ fontSize: 13, color: t.text2, maxWidth: 220, opacity: done ? 1 : 0.55, transition: "opacity .3s" }}>{s.reasons[0]}</div>
      </div>

      <div role="tablist" aria-label="Who is acting" style={{ position: "relative", marginTop: 14, display: "flex", gap: 4, flexWrap: "wrap" }}>
        {SCENARIOS.map((x, n) => (
          <button key={x.key} type="button" role="tab" aria-selected={n === i} onClick={() => { setI(n); setPicked(true); }}
            style={{ minHeight: 36, padding: "0 12px", borderRadius: 999, fontSize: 13, fontWeight: 500, border: `1px solid ${n === i ? t.btnBg : t.border}`,
              background: n === i ? t.btnBg : t.surface, color: n === i ? t.btnText : t.text2 }}>{x.label}</button>
        ))}
      </div>
      <style dangerouslySetInnerHTML={{ __html: "@keyframes av-live{0%,100%{opacity:1}50%{opacity:.35}}.av-live-dot{animation:av-live 1.8s ease-in-out infinite}@media (prefers-reduced-motion:reduce){.av-live-dot{animation:none}}" }} />
    </div>
  );
}
