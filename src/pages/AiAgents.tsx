import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { DOCS, SIGN_UP } from "@/lib/links";
import { SEO_AI_AGENTS } from "@/lib/seo";
import SiteLayout from "@/site/SiteLayout";
import { t } from "@/site/theme";
import { Button, Check, Heading, wrap } from "@/site/ui";
import { GridStyle } from "@/home/Sections";
import { AgentDemo } from "@/home/Demos";
import { RISKS, type Risk } from "@/home/riskFacts";
import { RiskChip, RiskDialog } from "@/home/Stage";

/** Every line is a feature in the product today (agent tokens, controls, approvals, alerts,
 *  reviews, enterprise passes, Aiveth's MCP server). */
const BLOCKS: { title: string; points: string[] }[] = [
  { title: "Tokens that say who", points: ["An agent gets a ten-minute token for one MCP server, naming the person it acts for.", "The person allows it on a consent screen — Aiveth's, or one on your own app.", "With an enterprise pass, people who signed in with their identity provider skip the consent screen once IT approves the agent."] },
  { title: "Limits you set", points: ["For each agent: an owner, an end date, the hours it may work, a rate limit and its permissions.", "Rules that keep two permissions from ever going to one agent.", "One switch pauses every agent at once."] },
  { title: "A person says yes", points: ["Before an action that matters, the person approves it in Aiveth — the request shows exactly what the agent wants to do.", "Nothing happens until they approve; a request that waits too long ends."] },
  { title: "Watched and reviewed", points: ["Alerts when an agent asks for far more tokens than usual, reaches a server it never used, or keeps hitting its limits — and it can be stopped at once.", "Access reviews, where each agent's owner keeps or stops it.", "Your apps report what agents did, so every action is in the record."] },
];

export default function AiAgents() {
  const [risk, setRisk] = useState<Risk | null>(null);
  const agents = RISKS.find((r) => r.key === "agents") as Risk;
  return (
    <SiteLayout>
      <SEOHead seo={SEO_AI_AGENTS} path="/ai-agents" />
      <GridStyle />
      <section style={{ borderBottom: `1px solid ${t.border}` }}>
        <div className="av-split" style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
          <div>
            <Heading
              eyebrow="AI agents"
              title={<>Let agents act for people. <span style={{ color: t.text3 }}>Never instead of them.</span></>}
              lead="AI agents now sign in to your apps and MCP servers. Aiveth gives each one a short-lived token that says who it acts for, the limits you set, and a person's approval before anything that matters."
            />
            <div style={{ marginTop: 24 }}><RiskChip risk={agents} onOpen={setRisk} wide /></div>
            <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Button href={SIGN_UP}>Start free</Button>
              <Button href={`${DOCS}/agents/overview`} kind="quiet">Read the agent docs</Button>
            </div>
          </div>
          <div style={{ borderRadius: 28, background: t.stage, border: `1px solid ${t.border}`, boxShadow: t.stageShadow, padding: "clamp(20px, 3vw, 40px)" }}>
            <AgentDemo />
          </div>
        </div>
      </section>
      <section style={{ borderBottom: `1px solid ${t.border}`, background: t.surface }}>
        <div style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(260px, 1fr))", gap: 16 }}>
            {BLOCKS.map((b) => (
              <div key={b.title} style={{ borderRadius: 20, border: `1px solid ${t.border}`, background: t.bg, padding: 24 }}>
                <h2 style={{ margin: 0, fontSize: 18, fontWeight: 600 }}>{b.title}</h2>
                <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 10, fontSize: 14.5, color: t.text2 }}>
                  {b.points.map((p) => <li key={p} style={{ display: "flex", gap: 8 }}><Check />{p}</li>)}
                </ul>
              </div>
            ))}
          </div>
          <p style={{ margin: "28px 0 0", fontSize: 15.5, color: t.text2, maxWidth: 760 }}>
            Your own coding agent can set Aiveth up too, through Aiveth's MCP server — every change it makes waits for your approval in Aiveth, and shows exactly what will change.
          </p>
        </div>
      </section>
      <RiskDialog risk={risk} onClose={() => setRisk(null)} />
    </SiteLayout>
  );
}
