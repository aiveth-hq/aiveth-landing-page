import { useState } from "react";
import { mono, t } from "@/site/theme";
import { Heading, wrap } from "@/site/ui";
import { RISKS, checkedOn, type Risk } from "./riskFacts";
import { RiskDialog, TONE } from "./Stage";

/** "Why now": every problem in `riskFacts.ts`, each with its number, its source and date, and what
 *  Aiveth does — the full card opens the same dialog as the hero's floating cards. */
export default function Risks() {
  const [risk, setRisk] = useState<Risk | null>(null);
  return (
    <section id="why-now" style={{ borderBottom: `1px solid ${t.border}`, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <Heading
          eyebrow="Why now"
          title={<>Sign-in is where attacks start. <span style={{ color: t.text3 }}>And where the law now looks.</span></>}
          lead="Six facts every team that signs people in should know — each from its published source, checked on the date shown."
        />
        <div className="av-grid3" style={{ marginTop: 40 }}>
          {RISKS.map((r) => {
            const [fg, bg] = TONE(r.tone);
            return (
              <button key={r.key} type="button" onClick={() => setRisk(r)} aria-haspopup="dialog" className="av-card"
                style={{ display: "flex", flexDirection: "column", textAlign: "left", borderRadius: 20, border: `1px solid ${t.border}`, background: t.surface, padding: 24, boxShadow: t.softShadow, color: t.text }}>
                <span style={{ alignSelf: "flex-start", fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: fg, background: bg, padding: "3px 9px", borderRadius: 999 }}>
                  {r.short.toUpperCase()}
                </span>
                <span style={{ marginTop: 18, fontSize: "clamp(34px, 3.2vw, 44px)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1 }}>{r.stat}</span>
                <span style={{ marginTop: 8, fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em" }}>{r.title}</span>
                <span style={{ marginTop: 10, fontSize: 14.5, color: t.text2, flex: 1 }}>{r.aiveth}</span>
                <span style={{ marginTop: 16, display: "flex", justifyContent: "space-between", gap: 12, fontFamily: mono, fontSize: 10.5, letterSpacing: ".06em", color: t.text3 }}>
                  <span>CHECKED {checkedOn(r.checked).toUpperCase()}</span>
                  <span style={{ color: t.brand }}>DETAILS & SOURCE →</span>
                </span>
              </button>
            );
          })}
        </div>
        <p style={{ margin: "20px 0 0", fontSize: 13, color: t.text3 }}>
          Figures are quoted from their publishers; Aiveth isn't affiliated with them. Our lines say what Aiveth does today.
        </p>
      </div>
      <RiskDialog risk={risk} onClose={() => setRisk(null)} />
    </section>
  );
}
