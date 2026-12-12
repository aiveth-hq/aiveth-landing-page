import { mono, t } from "@/site/theme";
import { Heading, wrap } from "@/site/ui";

/** How it works, in three steps — the whole flow, nothing internal (no layers, no pillars here: the
 *  Action Trust page explains how it decides). Every step is a feature that exists today. */
const STEPS: { title: string; text: string; code: string }[] = [
  { title: "People sign in", text: "With Aiveth — passkeys, two-step, single sign-on — or with the login you already have.", code: "Login with Aiveth  ·  or your own" },
  { title: "Your server asks before a risky action", text: "A data export, a new admin, an AI agent's bulk delete, a payout: one call asks Aiveth whether it's safe.", code: "aiveth.actions.check({ action })" },
  { title: "Act on the answer", text: "Allow, verify again, hold or refuse, with the reasons in words — and a signed receipt when it goes ahead.", code: "allow · verify_again · hold · deny" },
];

export default function ThreeSteps() {
  return (
    <section id="how-it-works" style={{ borderBottom: `1px solid ${t.border}`, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <Heading eyebrow="How it works" title={<>Three steps. <span style={{ color: t.text3 }}>Nothing else to learn.</span></>} />
        <ol style={{ listStyle: "none", margin: "36px 0 0", padding: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 280px), 1fr))", gap: 16, counterReset: "step" }}>
          {STEPS.map((s, n) => (
            <li key={s.title} style={{ position: "relative", borderRadius: 22, border: `1px solid ${t.border}`, background: t.surface, padding: 22, display: "flex", flexDirection: "column", gap: 10 }}>
              <span aria-hidden="true" style={{ width: 36, height: 36, borderRadius: 999, background: t.btnBg, color: t.btnText, display: "grid", placeItems: "center", fontWeight: 600 }}>{n + 1}</span>
              <span style={{ fontSize: 19, fontWeight: 600, letterSpacing: "-0.01em" }}>{s.title}</span>
              <span style={{ color: t.text2, fontSize: 15.5 }}>{s.text}</span>
              <code style={{ marginTop: "auto", fontFamily: mono, fontSize: 12.5, color: t.codeText, background: t.code, padding: "10px 12px", borderRadius: 12 }}>{s.code}</code>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
