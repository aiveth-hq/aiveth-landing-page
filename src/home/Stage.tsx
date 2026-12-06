import { useEffect, useRef, useState } from "react";
import { mono, t } from "@/site/theme";
import { AgentDemo, ConsoleDemo, LogDemo, SignInDemo } from "./Demos";
import { RISKS, checkedOn, type Risk } from "./riskFacts";

/* The hero stage (design system §5 "the stage"): the product in four views behind a segmented
 * control, mesh glows drifting slowly behind it, and the problems sign-in faces floating around
 * it as small glass cards — each opens its details and its source. */

const VIEWS = [
  { key: "sign-in", label: "Sign-in", demo: SignInDemo },
  { key: "console", label: "Security", demo: ConsoleDemo },
  { key: "agents", label: "Agents", demo: AgentDemo },
  { key: "log", label: "Activity", demo: LogDemo },
] as const;

/** Which risks float, and where (desktop); on a narrow screen they line up under the stage. */
const FLOATING: { key: string; spot: string }[] = [
  { key: "credentials", spot: "left:2%;top:16%" },
  { key: "dpdp", spot: "left:4%;bottom:12%" },
  { key: "agents", spot: "right:2%;top:12%" },
  { key: "cert-in", spot: "right:4%;bottom:16%" },
];

const EVERY_MS = 6000;

export const TONE = (tone: Risk["tone"]): [string, string] => ({
  danger: [t.danger, t.dangerSoft], amber: [t.amber, t.amberSoft], brand: [t.brand, t.brandSoft],
  members: [t.members, t.membersSoft], violet: [t.violet, t.violetSoft], green: [t.green, t.greenSoft],
}[tone] as [string, string]);

const CSS = FLOATING.map((f, i) => `.av-float-${i}{position:absolute;${f.spot};animation:av-bob ${7 + i}s ease-in-out ${i * 0.8}s infinite alternate}`).join("") +
  "@keyframes av-bob{from{transform:translateY(0)}to{transform:translateY(-10px)}}" +
  "@keyframes av-drift-a{from{transform:translate(0,0)}to{transform:translate(36px,24px)}}" +
  "@keyframes av-drift-b{from{transform:translate(0,0)}to{transform:translate(-32px,-28px)}}" +
  ".av-stage{position:relative;overflow:hidden;border-radius:28px;padding:clamp(20px,4vw,56px) clamp(14px,3vw,48px) clamp(24px,4vw,56px)}" +
  ".av-floats{display:contents}.av-float-row{display:none}" +
  "@media (max-width:1099px){.av-floats{display:none}.av-float-row{display:flex;gap:10px;overflow-x:auto;padding:4px 2px 2px;scroll-snap-type:x mandatory}.av-float-row>*{scroll-snap-align:start;flex:none}}" +
  ".av-tab{border:0;background:transparent;border-radius:999px;padding:0 16px;height:36px;font-size:14px;font-weight:500}" +
  "@media (max-width:479px){.av-tab{padding:0 11px;font-size:13px}}" +
  "@media (prefers-reduced-motion:reduce){[class^='av-float-'],.av-glow{animation:none!important}}";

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
  const [risk, setRisk] = useState<Risk | null>(null);
  useEffect(() => {
    if (chosen || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return undefined;
    const id = window.setInterval(() => setView((v) => (v + 1) % VIEWS.length), EVERY_MS);
    return () => window.clearInterval(id);
  }, [chosen]);
  const Demo = VIEWS[view].demo;
  const floating = FLOATING.map((f) => RISKS.find((r) => r.key === f.key) as Risk);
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

      <div className="av-floats">
        {floating.map((r, i) => <div key={r.key} className={`av-float-${i}`} style={{ zIndex: 2 }}><RiskChip risk={r} onOpen={setRisk} /></div>)}
      </div>
      <div className="av-float-row" style={{ position: "relative", marginTop: 24 }}>
        {floating.map((r) => <RiskChip key={r.key} risk={r} onOpen={setRisk} wide />)}
      </div>
      <RiskDialog risk={risk} onClose={() => setRisk(null)} />
    </div>
  );
}
