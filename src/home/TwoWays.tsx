import { mono, t } from "@/site/theme";
import { Button, Check, Heading, wrap } from "@/site/ui";
import { SIGN_UP } from "@/lib/links";
import { EARLY_ACCESS } from "./ActionTrust";

/** Two ways to use Aiveth: all of it, or Action Trust alone beside the login an organization
 *  already has (add-on mode: its token is checked against the login system it adds — product
 *  `action_logins.py`). Plug in with one call before each risky action; plug out by not calling. */
const WHOLE = ["Sign-in: passkeys, two-step, single sign-on, SCIM", "People, roles and fine-grained permissions",
  "Sign-in for AI agents, and DPDP consent", "Action Trust before every risky action"];
const ALONE = ["Keep Auth0, Okta or your own login — Aiveth checks your login's token",
  "One call before each risky action: allow, verify again, hold or refuse", "Start watch only: see every answer before it stops anyone",
  "Plug out any time — stop calling it, nothing else changes"];

const CODE = `const answer = await aiveth.actions.check({
  action: 'data_export',
  subjectToken: tokenFromYourLogin,   // Auth0, Okta, your own
  resource: { export_kind: 'all_customers' },
});
// answer.decision: allow | verify_again | hold | deny`;

export default function TwoWays({ id = "two-ways" }: { id?: string }) {
  const card = { borderRadius: 24, border: `1px solid ${t.border}`, background: t.surface, padding: "clamp(20px, 3vw, 32px)", display: "flex", flexDirection: "column", gap: 14 } as const;
  const list = (items: string[]) => (
    <ul style={{ listStyle: "none", margin: 0, padding: 0, display: "grid", gap: 10 }}>
      {items.map((x) => <li key={x} style={{ display: "flex", gap: 10, color: t.text2 }}><Check />{x}</li>)}
    </ul>
  );
  return (
    <section id={id} style={{ borderBottom: `1px solid ${t.border}`, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 96px)", paddingBottom: "clamp(56px, 7vw, 96px)" }}>
        <Heading eyebrow="Two ways to use it" title={<>Take all of Aiveth. <span style={{ color: t.text3 }}>Or just Action Trust.</span></>}
          lead="Action Trust is its own API. Plug it in beside the login you already have, or get sign-in and Action Trust together." />
        <div style={{ marginTop: 36, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 14 }}>
          <div style={card}>
            <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.brand }}>01 · THE WHOLE OF AIVETH</span>
            <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.015em" }}>Sign-in, access and Action Trust, one service</h3>
            {list(WHOLE)}
            <div style={{ marginTop: "auto", paddingTop: 8 }}><Button href={SIGN_UP}>Start free</Button></div>
          </div>
          <div style={{ ...card, background: t.stage }}>
            <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.members }}>02 · ACTION TRUST ON ITS OWN · EARLY ACCESS</span>
            <h3 style={{ margin: 0, fontSize: 22, fontWeight: 600, letterSpacing: "-0.015em" }}>Plug in. Plug out.</h3>
            {list(ALONE)}
            <pre tabIndex={0} role="region" aria-label="Example: one check before a risky action" style={{ margin: 0, padding: 16, borderRadius: 16, background: t.code, color: t.codeText, fontFamily: mono, fontSize: 12.5, lineHeight: 1.6, overflowX: "auto" }}>{CODE}</pre>
            <div style={{ marginTop: "auto", paddingTop: 8 }}><Button href={EARLY_ACCESS} kind="quiet">Request early access</Button></div>
          </div>
        </div>
      </div>
    </section>
  );
}
