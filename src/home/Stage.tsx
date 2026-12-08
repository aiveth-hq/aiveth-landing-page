import { useEffect, useRef, useState } from "react";
import { mono, t } from "@/site/theme";
import { AgentDemo, ConsoleDemo, LogDemo, SignInDemo } from "./Demos";
import { checkedOn, type Risk } from "./riskFacts";

/* The product stage (design system §5 "the stage"): the sign-in product in four views behind a
 * segmented control, mesh glows drifting slowly behind it. It sits in the Product section; the
 * facts with their sources live in the Problem section (`Problem.tsx`), shown once. RiskChip / RiskDialog are shared
 * with the AI agents and DPDP pages. */

const VIEWS = [
  { key: "sign-in", label: "Sign-in", demo: SignInDemo },
  { key: "console", label: "Security", demo: ConsoleDemo },
  { key: "agents", label: "Agents", demo: AgentDemo },
  { key: "log", label: "Activity", demo: LogDemo },
] as const;

const EVERY_MS = 6000;

export const TONE = (tone: Risk["tone"]): [string, string] => ({
  danger: [t.danger, t.dangerSoft], amber: [t.amber, t.amberSoft], brand: [t.brand, t.brandSoft],
  members: [t.members, t.membersSoft], violet: [t.violet, t.violetSoft], green: [t.green, t.greenSoft],
}[tone] as [string, string]);

const CSS = ".av-stage{position:relative;overflow:hidden;border-radius:28px;padding:clamp(20px,4vw,56px) clamp(14px,3vw,48px) clamp(24px,4vw,56px)}";

/** A small glass card: the number, the fact, the source — a button that opens the details. */
export function RiskChip({ risk, onOpen, wide }: { risk: Risk; onOpen: (r: Risk) => void; wide?: boolean }) {
  const [fg] = TONE(risk.tone);
  return (
    <button type="button" onClick={() => onOpen(risk)} aria-haspopup="dialog"
      style={{ width: wide ? 260 : 230, textAlign: "left", padding: "12px 14px", borderRadius: 16, border: `1px solid ${t.glassLine}`, background: t.glass, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)", boxShadow: t.floatShadow, color: t.text }}>
      <span style={{ display: "block", fontSize: 22, fontWeight: 500, letterSpacing: "-0.03em", color: fg }}>{risk.stat}</span>
      <span style={{ display: "block", marginTop: 2, fontSize: 13, lineHeight: 1.35, color: t.text2 }}>{risk.title}</span>
      <span style={{ display: "block", marginTop: 8, fontFamily: mono, fontSize: 10, letterSpacing: ".08em", color: t.text3, textTransform: "uppercase" }}>
        {risk.short} · source ↗
      </span>
    </button>
  );
}

/** The details of one risk, its source and what Aiveth does — a dialog (Esc or the button closes). */
export function RiskDialog({ risk, onClose }: { risk: Risk | null; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const d = ref.current;
    if (!d) return;
    if (risk && !d.open) d.showModal();
    if (!risk && d.open) d.close();
  }, [risk]);
  const [fg, bg] = risk ? TONE(risk.tone) : [t.text, t.surface2];
  return (
    <dialog ref={ref} onClose={onClose} onClick={(e) => { if (e.target === ref.current) onClose(); }} aria-labelledby="av-risk-title"
      style={{ width: "min(560px, calc(100vw - 32px))", padding: 0, border: `1px solid ${t.border}`, borderRadius: 24, background: t.surface, color: t.text, boxShadow: t.cardShadow }}>
      {risk && (
        <div style={{ padding: 28 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "start", gap: 16 }}>
            <span style={{ fontSize: 44, fontWeight: 500, letterSpacing: "-0.04em", color: fg, lineHeight: 1 }}>{risk.stat}</span>
            <button type="button" onClick={onClose} aria-label="Close" style={{ width: 36, height: 36, flex: "none", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, color: t.text }}>✕</button>
          </div>
          <h3 id="av-risk-title" style={{ margin: "10px 0 0", fontSize: 20, fontWeight: 600, letterSpacing: "-0.015em" }}>{risk.title}</h3>
          <p style={{ margin: "12px 0 0", color: t.text2 }}>{risk.detail}</p>
          <div style={{ marginTop: 18, padding: 16, borderRadius: 16, background: bg }}>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: fg }}>WHAT AIVETH DOES</div>
            <p style={{ margin: "6px 0 0", fontSize: 15 }}>{risk.aiveth}</p>
          </div>
          <div style={{ marginTop: 18, fontSize: 13, color: t.text3 }}>
            Source: <a href={risk.url} target="_blank" rel="noopener noreferrer" style={{ color: t.brand, textDecoration: "underline" }}>{risk.source}</a>
            <span style={{ display: "block", marginTop: 4, fontFamily: mono, fontSize: 11, letterSpacing: ".06em" }}>SOURCE & DATE · CHECKED {checkedOn(risk.checked).toUpperCase()}</span>
          </div>
        </div>
      )}
    </dialog>
  );
}

export default function Stage() {
  const [view, setView] = useState(0);
  const [chosen, setChosen] = useState(false); // a person picked a view: no more turning
  useEffect(() => {
    if (chosen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => setView((v) => (v + 1) % VIEWS.length), EVERY_MS);
    return () => window.clearInterval(id);
  }, [chosen]);
  const Demo = VIEWS[view].demo;
  return (
    <div className="av-stage" style={{ background: t.stage, border: `1px solid ${t.border}`, boxShadow: t.stageShadow }}>
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 560, height: 560, left: "8%", top: "-30%", background: t.meshA, animation: "av-drift-a 18s ease-in-out infinite alternate" }} />
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 520, height: 520, right: "6%", bottom: "-34%", background: t.meshB, animation: "av-drift-b 16s ease-in-out infinite alternate" }} />
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 360, height: 360, left: "44%", top: "30%", background: t.meshC, animation: "av-drift-a 20s ease-in-out infinite alternate-reverse" }} />

      <div role="tablist" aria-label="See Aiveth" style={{ position: "relative", display: "flex", width: "fit-content", maxWidth: "100%", overflowX: "auto", margin: "0 auto", gap: 2, padding: 4, borderRadius: 999, border: `1px solid ${t.glassLine}`, background: t.glass, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}>
        {VIEWS.map((v, i) => (
          <button key={v.key} type="button" role="tab" id={`av-tab-${v.key}`} aria-selected={view === i} aria-controls="av-stage-view" className="av-tab"
            onClick={() => { setView(i); setChosen(true); }}
            style={{ background: view === i ? t.btnBg : "transparent", color: view === i ? t.btnText : t.text2, whiteSpace: "nowrap" }}>
            {v.label}
          </button>
        ))}
      </div>

      <div id="av-stage-view" role="tabpanel" aria-labelledby={`av-tab-${VIEWS[view].key}`} key={VIEWS[view].key} className="gc-row-in" style={{ position: "relative", marginTop: 28, minHeight: 470, display: "flex", alignItems: "center" }}>
        <Demo />
      </div>

    </div>
  );
}
