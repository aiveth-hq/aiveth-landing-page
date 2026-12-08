import { BeforeAfter, FlowStep } from "@/effects/BeforeAfter";
import { Spotlight } from "@/effects/Spotlight";
import { t } from "@/site/theme";
import { Heading, wrap } from "@/site/ui";

/** The problem, then the answer, on one screen: a session every usual check passes, what Action
 *  Trust sees in the same moment (spotlight), and the same payout change without and with it
 *  (before / after). Every "Action Trust sees" line is a signal it runs today (actionTrustFacts). */
const ROWS = [
  { seen: "Signed in with the right password and OTP", hidden: "The new account number was pasted, not typed" },
  { seen: "On the laptop she always uses", hidden: "Two long pauses while she typed it" },
  { seen: "Opens: change payout account", hidden: "A call is going on during the change" },
  { seen: "Saves the new account", hidden: "That payee was added two minutes ago" },
];

export default function ProblemSolution() {
  const flow = (steps: [string, "ok" | "bad" | "warn" | "plain"][]) => (
    <div style={{ display: "grid", gap: 6, maxWidth: 420, margin: "0 auto" }}>
      {steps.map(([text, tone], i) => <FlowStep key={text} text={text} tone={tone} last={i === steps.length - 1} />)}
    </div>
  );
  return (
    <section id="the-problem" style={{ borderBottom: `1px solid ${t.border}`, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <div className="av-split" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 380px), 1fr))", gap: "clamp(28px, 4vw, 56px)", alignItems: "center" }}>
          <Heading
            eyebrow="The problem"
            title={<>Fraud doesn't break in. <span style={{ color: t.text3 }}>It signs in.</span></>}
            lead="A stolen password, a swapped SIM, or the real person coached on a call: every usual check says yes, because the sign-in is genuine. The harm happens a minute later, at the risky action — the payout change, the transfer, the new admin. That moment is where Action Trust looks."
          />
          <Spotlight title="What every usual check sees" rows={ROWS} verdictSeen="ALL CHECKS PASS → SAVED" verdictHidden="ACTION TRUST → HOLD, A PERSON DECIDES" />
        </div>
        <div style={{ marginTop: "clamp(48px, 6vw, 80px)" }}>
          <Heading center eyebrow="The answer" title={<>The same moment, <span style={{ color: t.text3 }}>with one question first.</span></>}
            lead="Before the risky action runs, your server asks Aiveth: is this safe? Drag across to compare." />
          <div style={{ marginTop: 32 }}>
            <BeforeAfter beforeLabel="Sign-in only" afterLabel="With Action Trust"
              before={flow([["Password and OTP: correct", "ok"], ["Payout account changed", "plain"], ["Money leaves for a mule account", "bad"]])}
              after={flow([["Password and OTP: correct", "ok"], ["Action Trust asks: is this safe? Pasted account, a live call, a new payee", "warn"], ["Held — a person on your team decides", "ok"]])} />
          </div>
        </div>
      </div>
    </section>
  );
}
