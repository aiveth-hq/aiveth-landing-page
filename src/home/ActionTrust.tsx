import { useEffect, useState } from "react";
import { mono, t } from "@/site/theme";
import { Button, Heading, wrap } from "@/site/ui";
import { SCENARIOS } from "./actionTrustFacts";
import { DECISION_TONE, Fusion, Rhythm, Trajectory, VIZ_CSS, toneOf } from "./TrustViz";

export { Trajectory };

/** "Early access" — Action Trust is live in Aiveth and offered to organizations one by one. */
export function EarlyAccessTag() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.members, background: t.membersSoft, padding: "4px 10px", borderRadius: 999 }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: t.members }} />
      EARLY ACCESS
    </span>
  );
}

export const EARLY_ACCESS = "/contact-sales?interest=action-trust";

/** Pick a scenario: her rhythm and trajectory, then the five pillars and one decision. */
export function ActionTrustDemo() {
  const [i, setI] = useState(0);
  // A scenario can be linked to: ?who=stolen | coached | bot (read after the first paint).
  useEffect(() => {
    const n = SCENARIOS.findIndex((x) => x.key === new URLSearchParams(window.location.search).get("who"));
    if (n > 0) setI(n);
  }, []);
  const s = SCENARIOS[i];
  const [dfg] = toneOf(DECISION_TONE[s.decision]);
  const card = { borderRadius: 20, border: `1px solid ${t.border}`, background: t.surface, padding: "clamp(16px, 2vw, 22px)" } as const;
  return (
    <div style={{ position: "relative", overflow: "hidden", borderRadius: 28, background: t.stage, border: `1px solid ${t.border}`, boxShadow: t.stageShadow, padding: "clamp(16px, 3vw, 40px)" }}>
      <style dangerouslySetInnerHTML={{ __html: VIZ_CSS }} />
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 520, height: 520, right: "-12%", top: "-30%", background: t.meshC, animation: "av-drift-b 18s ease-in-out infinite alternate" }} />
      <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 480, height: 480, left: "-10%", bottom: "-35%", background: t.meshA, animation: "av-drift-a 20s ease-in-out infinite alternate" }} />
      <div role="tablist" aria-label="Who is acting" style={{ position: "relative", display: "flex", width: "fit-content", maxWidth: "100%", overflowX: "auto", gap: 2, padding: 4, margin: "0 auto", borderRadius: 999, border: `1px solid ${t.glassLine}`, background: t.glass, backdropFilter: "blur(14px)", WebkitBackdropFilter: "blur(14px)" }}>
        {SCENARIOS.map((x, n) => (
          <button key={x.key} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)} className="av-tab"
            style={{ background: n === i ? t.btnBg : "transparent", color: n === i ? t.btnText : t.text2, whiteSpace: "nowrap" }}>{x.label}</button>
        ))}
      </div>
      <p key={`s-${s.key}`} className="gc-row-in" style={{ position: "relative", margin: "16px auto 0", maxWidth: 660, textAlign: "center", color: t.text2 }}>{s.story}</p>
      <div style={{ position: "relative", marginTop: 22, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: 14 }}>
        <div style={{ display: "grid", gap: 14 }}>
          <div style={card}><Rhythm scenario={s} color={dfg} /></div>
          <div style={card}><Trajectory now={s.now} /></div>
        </div>
        <div style={card}><Fusion verdicts={s.verdicts} decision={s.decision} reasons={s.reasons} /></div>
      </div>
      <div style={{ position: "relative", marginTop: 14, fontFamily: mono, fontSize: 10, letterSpacing: ".08em", color: t.text3, textAlign: "center" }}>AN ILLUSTRATION OF HOW THE DECISION WORKS · NOT MEASURED RESULTS</div>
    </div>
  );
}

/** The home page's section: Action Trust, in early access, what runs today honestly marked. */
export default function ActionTrust() {
  return (
    <section id="action-trust" style={{ borderBottom: `1px solid ${t.border}`, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <EarlyAccessTag />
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
