import { useState } from "react";
import { mono, t } from "@/site/theme";
import { Button, Heading, wrap } from "@/site/ui";
import { PILLARS, SCENARIOS, type Decision, type Scenario, type Verdict } from "./actionTrustFacts";

/** "In development · early access" — Action Trust is not a product people can use yet. */
export function SoonTag() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.members, background: t.membersSoft, padding: "4px 10px", borderRadius: 999 }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: t.members }} />
      IN DEVELOPMENT · EARLY ACCESS
    </span>
  );
}

export const EARLY_ACCESS = "/contact-sales?interest=action-trust";

const VERDICT: Record<Verdict, { word: string; tone: "green" | "amber" | "danger" | "brand" }> = {
  pass: { word: "Fits", tone: "green" }, doubt: { word: "Doubt", tone: "amber" },
  fail: { word: "Doesn't fit", tone: "danger" }, ask: { word: "Asks for proof", tone: "brand" },
};
const DECISION_TONE: Record<Decision, "green" | "brand" | "amber" | "danger"> = {
  Allow: "green", "Verify again": "brand", Hold: "amber", Deny: "danger",
};
const color = (tone: "green" | "amber" | "danger" | "brand"): [string, string] =>
  ({ green: [t.green, t.greenSoft], amber: [t.amber, t.amberSoft], danger: [t.danger, t.dangerSoft], brand: [t.brand, t.brandSoft] }[tone] as [string, string]);

/** The person's own band of typing speed over eight weeks, rising slowly as they get familiar —
 *  and where this action's typing falls. An illustration of the rule, not data. */
export function Trajectory({ now }: { now: Scenario["now"] }) {
  const W = 320, H = 150;
  const x = (i: number) => 20 + i * 36;
  const mid = (i: number) => 96 - i * 4.5; // slowly faster = higher on the chart
  const top = Array.from({ length: 8 }, (_, i) => `${x(i)},${mid(i) - 16}`).join(" ");
  const bottom = Array.from({ length: 8 }, (_, i) => `${x(7 - i)},${mid(7 - i) + 16}`).join(" ");
  const last = { inside: mid(8) + 2, jump: 14, drop: 136, slow: 128 }[now];
  const ok = now === "inside";
  return (
    <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={ok ? "Typing speed inside the person's own band" : "Typing speed far outside the person's own band"} style={{ display: "block" }}>
      <polygon points={`${top} ${bottom}`} fill={t.brandSoft} stroke={t.brandLine} />
      {Array.from({ length: 8 }, (_, i) => <circle key={i} cx={x(i)} cy={mid(i) + (i % 2 ? 5 : -5)} r={3.5} fill={t.brand} />)}
      <line x1={x(7)} y1={mid(7)} x2={x(8)} y2={last} stroke={ok ? t.brand : t.danger} strokeDasharray="4 4" strokeWidth={1.5} />
      <circle cx={x(8)} cy={last} r={6} fill={ok ? t.green : t.danger} stroke={t.surface} strokeWidth={2} />
      <text x={20} y={H - 4} fontSize={10} fill={t.text3} fontFamily="JetBrains Mono, monospace">WEEK 1</text>
      <text x={x(8)} y={H - 4} fontSize={10} fill={t.text3} textAnchor="end" fontFamily="JetBrains Mono, monospace">NOW</text>
    </svg>
  );
}

/** Pick a scenario: the five pillars, the decision and its reasons. */
export function ActionTrustDemo() {
  const [i, setI] = useState(0);
  const s = SCENARIOS[i];
  const [dfg, dbg] = color(DECISION_TONE[s.decision]);
  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 28, background: t.stage, border: `1px solid ${t.border}`, boxShadow: t.stageShadow, padding: "clamp(18px, 3vw, 40px)" }}>
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 480, height: 480, right: "-10%", top: "-35%", background: t.meshC, animation: "av-drift-b 18s ease-in-out infinite alternate" }} />
      <div role="tablist" aria-label="Scenario" style={{ position: "relative", display: "flex", width: "fit-content", maxWidth: "100%", overflowX: "auto", gap: 2, padding: 4, margin: "0 auto", borderRadius: 999, border: `1px solid ${t.glassLine}`, background: t.glass }}>
        {SCENARIOS.map((x, n) => (
          <button key={x.key} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)} className="av-tab"
            style={{ background: n === i ? t.btnBg : "transparent", color: n === i ? t.btnText : t.text2, whiteSpace: "nowrap" }}>{x.label}</button>
        ))}
      </div>
      <p key={`s-${s.key}`} className="gc-row-in" style={{ position: "relative", margin: "18px auto 0", maxWidth: 640, textAlign: "center", color: t.text2 }}>{s.story}</p>
      <div style={{ position: "relative", marginTop: 22, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))", gap: 10 }}>
        {PILLARS.map((p) => {
          const v = VERDICT[s.verdicts[p.key]];
          const [fg, bg] = color(v.tone);
          return (
            <div key={`${s.key}-${p.key}`} className="gc-row-in" style={{ borderRadius: 16, border: `1px solid ${t.border}`, background: t.surface, padding: 14 }}>
              <div style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: t.text3 }}>{p.name.toUpperCase()}</div>
              <div style={{ marginTop: 4, fontSize: 13, color: t.text2, minHeight: 36 }}>{p.asks}</div>
              <div style={{ marginTop: 8, display: "inline-block", fontSize: 12.5, fontWeight: 600, color: fg, background: bg, padding: "3px 9px", borderRadius: 999 }}>{v.word}</div>
            </div>
          );
        })}
      </div>
      <div style={{ position: "relative", marginTop: 14, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 14 }}>
        <div key={`d-${s.key}`} className="gc-row-in" style={{ borderRadius: 18, border: `1px solid ${t.border}`, background: t.surface, padding: 18 }}>
          <div style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: t.text3 }}>ONE DECISION</div>
          <div style={{ marginTop: 8, display: "inline-block", fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em", color: dfg, background: dbg, padding: "4px 14px", borderRadius: 999 }}>{s.decision}</div>
          <ul style={{ listStyle: "none", padding: 0, margin: "14px 0 0", display: "grid", gap: 6, fontSize: 14, color: t.text2 }}>
            {s.reasons.map((r) => <li key={r} style={{ display: "flex", gap: 8 }}><span aria-hidden="true" style={{ color: dfg }}>•</span>{r}</li>)}
          </ul>
        </div>
        <div style={{ borderRadius: 18, border: `1px solid ${t.border}`, background: t.surface, padding: 18 }}>
          <div style={{ fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: t.text3 }}>TYPING SPEED · HER OWN BAND</div>
          <div style={{ marginTop: 8 }}><Trajectory now={s.now} /></div>
          <div style={{ fontSize: 12.5, color: t.text3 }}>She gets a little faster each week. A sudden jump or drop stands out.</div>
        </div>
      </div>
      <div style={{ position: "relative", marginTop: 14, fontFamily: mono, fontSize: 10, letterSpacing: ".08em", color: t.text3, textAlign: "center" }}>AN ILLUSTRATION OF HOW THE DECISION WORKS · NOT MEASURED RESULTS</div>
    </div>
  );
}

/** The home page's section: what's coming next, honestly marked. */
export default function ActionTrust() {
  return (
    <section id="action-trust" style={{ borderBottom: `1px solid ${t.border}`, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <SoonTag />
        <div style={{ marginTop: 14 }}>
          <Heading
            title={<>Signing in proves who opened the door. <span style={{ color: t.text3 }}>Action Trust checks who's acting now.</span></>}
            lead="A thief passes every fixed check — the password, the OTP, the approve tap — because he knows what to match. What he can't copy is how the real person behaves. Before every risky action, Action Trust weighs five pillars and gives one answer: allow, verify again, hold or deny."
          />
        </div>
        <div style={{ marginTop: 36 }}><ActionTrustDemo /></div>
        <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
          <Button href={EARLY_ACCESS}>Request early access</Button>
          <Button href="/action-trust" kind="quiet">How Action Trust works</Button>
        </div>
      </div>
    </section>
  );
}
