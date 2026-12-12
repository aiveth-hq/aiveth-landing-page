import { useState } from "react";
import { Spotlight } from "@/effects/Spotlight";
import { mono, t } from "@/site/theme";
import { Heading, wrap } from "@/site/ui";
import { RISKS, checkedOn, type Risk } from "./riskFacts";
import { RiskDialog, TONE } from "./Stage";

/** The problem, once, with its numbers: three gaps an organization faces — at the door (sign-in and
 *  access), after the door (the risky action) and the law — each fact from its published source,
 *  checked on the date shown, opening its details. Then the spotlight: a session every usual check
 *  passes, and what Action Trust sees in the same moment. `only="after"` (the Action Trust page)
 *  shows the after-the-door gap alone. */
const GROUPS: { key: "door" | "after" | "law"; name: string; line: string; facts: string[] }[] = [
  { key: "door", name: "At the door", line: "Who is signing in, and what may they do?", facts: ["credentials", "agents", "cost"] },
  { key: "after", name: "After the door", line: "Is the person acting now really them, acting freely?", facts: ["data-theft", "agent-scope", "cyber-fraud"] },
  { key: "law", name: "The law", line: "Can you show consent, and report in time?", facts: ["dpdp", "cert-in"] },
];

const ROWS = [
  { seen: "Signed in with the right password and OTP", hidden: "Typing that isn't her rhythm" },
  { seen: "An admin, so exports are allowed", hidden: "The first time from this country" },
  { seen: "Opens: export all customers", hidden: "The device's clock is set to another place" },
  { seen: "Downloads the file", hidden: "Six exports this hour; she does one a month" },
];

function Fact({ risk, onOpen }: { risk: Risk; onOpen: (r: Risk) => void }) {
  const [fg] = TONE(risk.tone);
  return (
    <button type="button" onClick={() => onOpen(risk)} aria-haspopup="dialog" className="av-card"
      style={{ display: "flex", flexDirection: "column", textAlign: "left", borderRadius: 16, border: `1px solid ${t.border}`, background: t.surface, padding: 18, color: t.text, width: "100%" }}>
      <span style={{ fontSize: "clamp(28px, 2.6vw, 36px)", fontWeight: 500, letterSpacing: "-0.04em", lineHeight: 1, color: fg }}>{risk.stat}</span>
      <span style={{ marginTop: 6, fontSize: 15, fontWeight: 500, color: t.text }}>{risk.title}</span>
      <span style={{ marginTop: 10, display: "flex", justifyContent: "space-between", gap: 10, fontFamily: mono, fontSize: 10, letterSpacing: ".06em", color: t.text3 }}>
        <span>{risk.short.toUpperCase()} · {checkedOn(risk.checked).toUpperCase()}</span>
        <span style={{ color: t.brand, whiteSpace: "nowrap" }}>SOURCE →</span>
      </span>
    </button>
  );
}

export default function Problem({ only }: { only?: "after" }) {
  const [risk, setRisk] = useState<Risk | null>(null);
  const groups = GROUPS.filter((g) => !only || g.key === only)
    .map((g) => (only ? { ...g, facts: [...g.facts, "card-internet"] } : g));
  const byKey = (k: string) => RISKS.find((r) => r.key === k) as Risk;
  return (
    <section id="the-problem" style={{ borderBottom: `1px solid ${t.border}`, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <Heading eyebrow="The problem"
          title={only ? <>Attackers don't break in. <span style={{ color: t.text3 }}>They sign in.</span></>
            : <>Sign-in proves who opened the door. <span style={{ color: t.text3 }}>Not who is acting now.</span></>}
          lead={only ? "A stolen password, an AI agent that goes too far, or the real person coached on a call: every usual check says yes, because the sign-in is genuine. The harm happens a minute later, at the risky action."
            : "Organizations in India face three gaps at once: who gets in, what happens after they're in, and what the law now asks. Each number below is from its published source."} />
        <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: `repeat(auto-fit, minmax(min(100%, ${only ? 280 : 300}px), 1fr))`, gap: 16 }}>
          {groups.map((g, n) => (
            <div key={g.key} style={{ borderRadius: 22, border: `1px solid ${t.border}`, background: t.stage, padding: 18, display: "flex", flexDirection: "column", gap: 10 }}>
              <div style={{ padding: "2px 4px 4px" }}>
                <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.brand }}>{String(n + 1).padStart(2, "0")} · {g.name.toUpperCase()}</div>
                <div style={{ marginTop: 4, fontSize: 16, fontWeight: 600 }}>{g.line}</div>
              </div>
              <div style={{ display: "grid", gap: 10, gridTemplateColumns: only ? "repeat(auto-fit, minmax(min(100%, 240px), 1fr))" : "1fr" }}>
                {g.facts.map((k) => <Fact key={k} risk={byKey(k)} onOpen={setRisk} />)}
              </div>
            </div>
          ))}
        </div>
        <div className="av-split" style={{ marginTop: "clamp(40px, 5vw, 64px)", display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "clamp(24px, 4vw, 56px)", alignItems: "center" }}>
          <div>
            <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.brand }}>THE GAP, UP CLOSE</div>
            <h3 style={{ margin: "8px 0 0", fontSize: "clamp(24px, 2.4vw, 32px)", fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.15 }}>
              Every usual check says yes. <span style={{ color: t.text3 }}>The theft is in how it's done.</span>
            </h3>
            <p style={{ margin: "12px 0 0", fontSize: 16, color: t.text2, maxWidth: 520 }}>
              Someone with an admin's password exports every customer record. The password, the code and the permission are all genuine — the signs are in the moment itself.
            </p>
          </div>
          <Spotlight title="What every usual check sees" rows={ROWS} verdictSeen="ALL CHECKS PASS → SAVED" verdictHidden="ACTION TRUST → HOLD, A PERSON DECIDES" />
        </div>
        <p style={{ margin: "20px 0 0", fontSize: 13, color: t.text3 }}>
          Figures are quoted from their publishers; Aiveth isn't affiliated with them. Open a number for its source and what Aiveth does about it.
        </p>
      </div>
      <RiskDialog risk={risk} onClose={() => setRisk(null)} />
    </section>
  );
}
