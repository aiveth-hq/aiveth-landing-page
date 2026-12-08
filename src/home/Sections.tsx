import { useState, type ReactNode } from "react";
import { DOCS, SIGN_UP, salesPage } from "@/lib/links";
import { mono, t } from "@/site/theme";
import { Button, Check, Heading, Icon, wrap } from "@/site/ui";
import DevCode from "./DevCode";
import Stage from "./Stage";

const GRID_CSS = ".av-grid3{display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:16px}" +
  ".av-split{display:grid;grid-template-columns:minmax(0,1fr) minmax(0,1fr);gap:48px;align-items:center}" +
  "@media (max-width:959px){.av-grid3{grid-template-columns:repeat(2,minmax(0,1fr))}.av-split{grid-template-columns:minmax(0,1fr);gap:32px}}" +
  "@media (max-width:620px){.av-grid3{grid-template-columns:minmax(0,1fr)}}";

export function GridStyle() {
  return <style dangerouslySetInnerHTML={{ __html: GRID_CSS }} />;
}

function Section({ id, children, alt }: { id?: string; children: ReactNode; alt?: boolean }) {
  return (
    <section id={id} style={{ borderBottom: `1px solid ${t.border}`, background: alt ? t.surface : undefined, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(56px, 7vw, 104px)", paddingBottom: "clamp(56px, 7vw, 104px)" }}>{children}</div>
    </section>
  );
}

function Card({ icon, title, children, tone }: { icon: string[]; title: string; children: ReactNode; tone: [string, string] }) {
  return (
    <div className="av-card" style={{ borderRadius: 20, border: `1px solid ${t.border}`, background: t.surface, padding: 24, boxShadow: t.softShadow }}>
      <div style={{ width: 44, height: 44, borderRadius: 12, background: tone[1], color: tone[0], display: "flex", alignItems: "center", justifyContent: "center" }}>
        <Icon d={icon} />
      </div>
      <h3 style={{ margin: "16px 0 0", fontSize: 18, fontWeight: 600, letterSpacing: "-0.015em" }}>{title}</h3>
      <p style={{ margin: "8px 0 0", fontSize: 15, color: t.text2 }}>{children}</p>
    </div>
  );
}

const I = {
  key: ["M5 11h14v10H5z", "M8 11V7a4 4 0 0 1 8 0v4", "M12 15v2"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "M9 12l2 2 4-4"],
  building: ["M3 21h18", "M5 21V7l7-4 7 4v14", "M9 9h.01M15 9h.01M9 13h.01M15 13h.01M10 21v-4h4v4"],
  users: ["M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2", "M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8z", "M22 21v-2a4 4 0 0 0-3-3.87", "M16 3.13a4 4 0 0 1 0 7.75"],
  bot: ["M12 8V4H8", "M4 8h16v12H4z", "M2 14h2M20 14h2M15 13v2M9 13v2"],
  bolt: ["M13 2L3 14h9l-1 8 10-12h-9l1-8z"],
};

export function Features() {
  const blue: [string, string] = [t.brand, t.brandSoft];
  const green: [string, string] = [t.green, t.greenSoft];
  const violet: [string, string] = [t.violet, t.violetSoft];
  const amber: [string, string] = [t.amber, t.amberSoft];
  return (
    <Section id="product">
      <Heading eyebrow="Product" title="Everything sign-in needs, in one place." lead="Turn on what your organization needs from the console. Your apps get one standard way to sign people in." />
      <div style={{ marginTop: 40 }}><Stage /></div>
      <div className="av-grid3" style={{ marginTop: 24 }}>
        <Card icon={I.key} title="Every way to sign in" tone={blue}>Passwords checked against breach lists, passkeys, email codes, Google, Microsoft and GitHub, and phone sign-in in India.</Card>
        <Card icon={I.shield} title="Two-step and attack protection" tone={green}>Authenticator apps and passkeys as a second step, recovery codes, bot checks, and alerts for a new device or impossible travel.</Card>
        <Card icon={I.building} title="Single sign-on and user sync" tone={violet}>Connect your customers' identity providers with OIDC or SAML, keep people in step with SCIM, and require single sign-on for a verified domain.</Card>
        <Card icon={I.users} title="Roles and permissions" tone={amber}>Built-in and your own roles, app permissions and groups, fine-grained roles on parts of your organization, access requests and reviews.</Card>
        <Card icon={I.bot} title="Sign-in for AI agents" tone={blue}>Agents get short-lived tokens that say who they act for. Set hours, rate limits and permissions, and ask a person before an agent acts. Your coding agent can set Aiveth up through its MCP server.</Card>
        <Card icon={I.bolt} title="Events for your tools" tone={green}>Signed webhooks, log streams to your security tools, and Shared Signals so your apps hear about risky sessions at once.</Card>
      </div>
    </Section>
  );
}


/** Short names for the tabs (the full ones head each panel). */
const TAB_LABELS = ["Product teams", "Your own people", "AI agents"];

const USES: [string, string, string, string[]][] = [
  ["For teams building a product", "Sign-in for your customers' users, a workspace for each of your customers with its own members and roles, and single sign-on and user sync for the enterprises that ask for it.", "B2B and consumer apps",
    ["Sign-in on your own page, or Aiveth's in your look", "A workspace per customer, with its own roles", "Single sign-on and SCIM for your enterprise customers", "API keys your users make for your API"]],
  ["For your own people", "One sign-in for your staff's apps, roles from your directory, and the activity log your auditors want.", "Workforce sign-in",
    ["Single sign-on with Okta, Microsoft Entra ID or Google Workspace", "Roles from your directory groups", "Access requests and access reviews", "An activity log kept one year, with a CERT-In export"]],
  ["For AI agents", "Let agents act for a person with short-lived tokens, limits you set, and a person's yes before anything that matters.", "Agents and MCP servers",
    ["Ten-minute tokens that say who the agent acts for", "Hours, rate limits and permissions per agent", "A person's approval before an action that matters", "An MCP server your coding agent can set Aiveth up with"]],
];

export function UseCases() {
  const [i, setI] = useState(0);
  const [title, text, tag, points] = USES[i];
  return (
    <Section alt>
      <Heading center eyebrow="Who it's for" title={<>One sign-in. <span style={{ color: t.text3 }}>Three kinds of user.</span></>} />
      <div role="tablist" aria-label="Who it's for" style={{ display: "flex", width: "fit-content", maxWidth: "100%", overflowX: "auto", gap: 2, padding: 4, margin: "32px auto 0", borderRadius: 999, background: t.surface2 }}>
        {USES.map(([, , tag], n) => (
          <button key={tag} type="button" role="tab" aria-selected={n === i} onClick={() => setI(n)}
            style={{ border: 0, borderRadius: 999, height: 38, padding: "0 16px", fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", background: n === i ? t.surface : "transparent", color: n === i ? t.text : t.text2, boxShadow: n === i ? t.softShadow : "none" }}>
            {TAB_LABELS[n]}
          </button>
        ))}
      </div>
      <div key={tag} role="tabpanel" className="av-split gc-row-in" style={{ marginTop: 32, borderRadius: 24, border: `1px solid ${t.border}`, background: t.bg, padding: "clamp(22px, 3vw, 40px)" }}>
        <div>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".1em", color: t.brand, textTransform: "uppercase" }}>{tag}</div>
          <h3 style={{ margin: "10px 0 0", fontSize: "clamp(24px, 2.4vw, 34px)", fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.12 }}>{title}</h3>
          <p style={{ margin: "12px 0 0", fontSize: 16, color: t.text2 }}>{text}</p>
        </div>
        <ul style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 10 }}>
          {points.map((x) => (
            <li key={x} style={{ display: "flex", gap: 10, padding: "12px 14px", borderRadius: 14, background: t.surface, border: `1px solid ${t.border}`, fontSize: 15 }}><Check />{x}</li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function Developers() {
  return (
    <Section id="developers" alt>
      <div className="av-split">
        <div>
          <Heading eyebrow="Developers" title="Add “Login with Aiveth” in an afternoon." lead="Aiveth is a standard OpenID Connect provider, so the OIDC library you already use works. SDKs for Node, Python, React and Next.js, an admin API with scoped keys, and docs for every step." />
          <ul style={{ listStyle: "none", padding: 0, margin: "24px 0 0", display: "grid", gap: 10, fontSize: 15.5, color: t.text2 }}>
            {["Authorization code with PKCE, refresh tokens and logout", "Step-up sign-in and DPoP-bound tokens when an action needs more", "Device login for TVs and command-line tools, machine apps for servers", "Signed access tokens your own API checks itself, with the person's organization and role", "Test and live keys, kept apart by environment"].map((x) => (
              <li key={x} style={{ display: "flex", gap: 10 }}><Check />{x}</li>
            ))}
          </ul>
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href={`${DOCS}/quickstart`}>Read the quickstart</Button>
            <Button href={`${DOCS}/api-reference/introduction`} kind="quiet">API reference</Button>
          </div>
        </div>
        <DevCode />
      </div>
    </Section>
  );
}

export function Compliance() {
  const items = [
    ["Consent that holds up", "Notices and purposes, a consent screen, signed receipts, time-bound purposes with reminders, and a record you can check from your own app."],
    ["People's rights, built in", "A rights page for each organization: download or delete my data, ask for a correction, name a nominee, raise a complaint."],
    ["Children and guardians", "Verifiable consent from a parent or guardian before a child's account is used."],
    ["Erasure and breach notices", "Erasure tasks when a purpose ends, and a breach register with the notices to send."],
    ["A log you can trust", "An append-only activity log kept for one year with a hash chain, a yearly audit report, and a CERT-In log export."],
    ["Work with Consent Managers", "Accept consent from registered Consent Managers and tell them when it changes."],
  ];
  return (
    <Section id="compliance">
      <Heading eyebrow="Privacy and compliance" title={<>Built for India's DPDP Act. <span style={{ color: t.text3 }}>From the first line.</span></>} lead="The Digital Personal Data Protection Act 2023 and its Rules ask a lot of every sign-in. Aiveth does that work, so your apps don't have to — and production data stays in India." />
      <DpdpTrack />
      <div className="av-grid3" style={{ marginTop: 40 }}>
        {items.map(([title, text]) => (
          <div key={title} style={{ borderTop: `2px solid ${t.brand}`, paddingTop: 16 }}>
            <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600 }}>{title}</h3>
            <p style={{ margin: "8px 0 0", fontSize: 15, color: t.text2 }}>{text}</p>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 32 }}><Button href="/security" kind="quiet">Security and compliance</Button></div>
    </Section>
  );
}

/** The DPDP Rules' dates as a step track (design system §5): notified, today, the main duties. */
const STEPS: [string, string, string, boolean][] = [
  ["14 Nov 2025", "Rules notified", "The Data Protection Board is set up.", true],
  ["Today", "Get ready", "Consent, notices, rights and breach steps take time to put in place.", true],
  ["13 May 2027", "The main duties apply", "Notice and consent, security safeguards, breach notices, people's rights.", false],
];

export function DpdpTrack() {
  return (
    <div style={{ marginTop: 36, borderRadius: 24, border: `1px solid ${t.border}`, background: t.surface, padding: "clamp(20px, 3vw, 32px)" }}>
      <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))", gap: 20 }}>
        {STEPS.map(([when, title, text, done], n) => (
          <li key={title} style={{ position: "relative" }}>
            <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
              <span style={{ width: 14, height: 14, borderRadius: 999, flex: "none", background: done ? t.brand : t.surface, border: `2px solid ${done ? t.brand : t.track}`, boxShadow: n === 1 ? `0 0 0 6px ${t.brandSoft}` : "none" }} />
              <span style={{ flex: 1, height: 2, background: n < STEPS.length - 1 ? (done ? t.brand : t.track) : "transparent", borderRadius: 2 }} />
            </div>
            <div style={{ marginTop: 14, fontFamily: mono, fontSize: 12, letterSpacing: ".06em", color: n === 1 ? t.brand : t.text3 }}>{when.toUpperCase()}</div>
            <div style={{ marginTop: 4, fontWeight: 600 }}>{title}</div>
            <div style={{ marginTop: 4, fontSize: 14.5, color: t.text2 }}>{text}</div>
          </li>
        ))}
      </ol>
      <div style={{ marginTop: 18, fontFamily: mono, fontSize: 10.5, letterSpacing: ".06em", color: t.text3 }}>SOURCE · PRESS INFORMATION BUREAU, DPDP RULES 2025</div>
    </div>
  );
}

export function Enterprise() {
  const rows = [
    ["Your brand", "Your logo, colours, fonts, background and words on the sign-in card and in emails, your own sign-in address, and a sign-in button in your look for your app."],
    ["Twelve languages", "The sign-in card speaks your people's language, chosen from their browser."],
    ["Session control", "Idle sign-out, country rules, session watch, remembered devices and device-bound sessions."],
    ["Emergency accounts", "Require single sign-on and keep up to two emergency accounts, so you can still get in when your identity provider is down."],
  ];
  return (
    <Section alt>
      <div className="av-split">
        <Heading eyebrow="For every organization" title="Your look, your rules." lead="Aiveth works for a five-person team and for an enterprise with its own identity provider, from the same console." />
        <div style={{ display: "grid", gap: 14 }}>
          {rows.map(([title, text]) => (
            <div key={title} style={{ borderRadius: 16, border: `1px solid ${t.border}`, background: t.bg, padding: "18px 20px" }}>
              <div style={{ fontWeight: 600 }}>{title}</div>
              <div style={{ marginTop: 4, fontSize: 15, color: t.text2 }}>{text}</div>
            </div>
          ))}
        </div>
      </div>
    </Section>
  );
}

export function FinalCta() {
  return (
    <section style={{ borderBottom: `1px solid ${t.border}` }}>
      <div style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 96px)", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
        <div style={{ position: "relative", overflow: "hidden", borderRadius: 28, background: t.stage, border: `1px solid ${t.border}`, boxShadow: t.stageShadow, padding: "clamp(40px, 6vw, 88px) clamp(20px, 4vw, 48px)", textAlign: "center" }}>
          <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 520, height: 520, left: "-6%", top: "-40%", background: t.meshA, animation: "av-drift-a 18s ease-in-out infinite alternate" }} />
          <div aria-hidden="true" className="av-glow" style={{ position: "absolute", width: 480, height: 480, right: "-4%", bottom: "-45%", background: t.meshB, animation: "av-drift-b 16s ease-in-out infinite alternate" }} />
          <h2 style={{ position: "relative", margin: 0, fontSize: "clamp(32px, 4.4vw, 60px)", lineHeight: 1.04, fontWeight: 500, letterSpacing: "-0.04em" }}>
            Start free. <span style={{ color: t.text3 }}>Grow when you need to.</span>
          </h2>
          <p style={{ position: "relative", margin: "16px auto 0", maxWidth: 580, fontSize: 18, color: t.text2 }}>The Free plan has sign-in, passkeys, two-step, attack protection, the activity log and consent. Talk to us when you need more.</p>
          <div style={{ position: "relative", marginTop: 30, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
            <Button href={SIGN_UP} big>Start free</Button>
            <Button href={salesPage()} kind="quiet" big>Talk to sales</Button>
          </div>
        </div>
      </div>
    </section>
  );
}
