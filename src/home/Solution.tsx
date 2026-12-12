import { Link } from "react-router-dom";
import { BeforeAfter, FlowStep } from "@/effects/BeforeAfter";
import { mono, t } from "@/site/theme";
import { Check, Heading, wrap } from "@/site/ui";

/** The answer to each gap in the Problem section, in the same order: sign-in and access (the door),
 *  Action Trust (after the door), consent and records (the law) — one service. Then one answer seen
 *  side by side: the same data export without and with Action Trust. Every line is in the product. */
const ANSWERS: { gap: string; name: string; asks: string; points: string[]; to: string }[] = [
  { gap: "01 · At the door", name: "Sign-in and access", asks: "Who is this, and what may they do?", to: "/#product",
    points: ["Passkeys, two-step and breached-password checks", "Single sign-on, SCIM, roles and fine-grained permissions", "AI agents that act for a person, within limits you set"] },
  { gap: "02 · After the door", name: "Action Trust", asks: "Is this action safe, right now?", to: "/action-trust",
    points: ["One check before each risky action", "Identity, behaviour, context, proof and intent weighed together", "Allow, verify again, hold or refuse — with the reasons"] },
  { gap: "03 · The law", name: "Consent and records", asks: "Can you prove it?", to: "/dpdp",
    points: ["DPDP consent with a signed receipt", "An activity log kept a year, with a CERT-In export", "Production data stored and processed in India"] },
];

export default function Solution() {
  const flow = (steps: [string, "ok" | "bad" | "warn" | "plain"][]) => (
    <div style={{ display: "grid", gap: 6, maxWidth: 420, margin: "0 auto" }}>
      {steps.map(([text, tone], i) => <FlowStep key={text} text={text} tone={tone} last={i === steps.length - 1} />)}
    </div>
  );
  return (
    <section id="the-answer" style={{ borderBottom: `1px solid ${t.border}`, background: t.surface, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <Heading eyebrow="The answer" title={<>One service. <span style={{ color: t.text3 }}>An answer for each gap.</span></>}
          lead="Aiveth signs people in and decides what they may do, checks every risky action after sign-in, and keeps the records the law asks for." />
        <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 300px), 1fr))", gap: 16 }}>
          {ANSWERS.map((a) => (
            <Link key={a.name} to={a.to} className="av-card" style={{ display: "flex", flexDirection: "column", gap: 10, borderRadius: 22, border: `1px solid ${t.border}`, background: t.bg, padding: 22, color: t.text }}>
              <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.brand }}>{a.gap.toUpperCase()}</span>
              <span style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.015em" }}>{a.name}</span>
              <span style={{ color: t.text2 }}>{a.asks}</span>
              <ul style={{ listStyle: "none", margin: "4px 0 0", padding: 0, display: "grid", gap: 8 }}>
                {a.points.map((p) => <li key={p} style={{ display: "flex", gap: 10, fontSize: 15, color: t.text2 }}><Check />{p}</li>)}
              </ul>
              <span style={{ marginTop: "auto", paddingTop: 8, fontSize: 14, fontWeight: 500, color: t.brand }}>Learn more →</span>
            </Link>
          ))}
        </div>
        <div style={{ marginTop: "clamp(40px, 5vw, 64px)" }}>
          <Heading center eyebrow="One answer, side by side" title={<>The same data export, <span style={{ color: t.text3 }}>with one question first.</span></>}
            lead="Before the risky action runs, your server asks Aiveth: is this safe? Drag across to compare." />
          <div style={{ marginTop: 28 }}>
            <BeforeAfter beforeLabel="Sign-in only" afterLabel="With Action Trust"
              before={flow([["Password and OTP: correct", "ok"], ["Every customer record exported", "plain"], ["The data is gone, and nobody noticed", "bad"]])}
              after={flow([["Password and OTP: correct", "ok"], ["Action Trust asks: is this safe? A new country, typing that isn't hers", "warn"], ["Held — a person on your team decides", "ok"]])} />
          </div>
        </div>
      </div>
    </section>
  );
}
