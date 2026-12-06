import { useState } from "react";
import SEOHead from "@/components/SEOHead";
import { DPDP } from "@/lib/dpdp";
import { SIGN_UP, salesPage } from "@/lib/links";
import { SEO_DPDP } from "@/lib/seo";
import SiteLayout from "@/site/SiteLayout";
import { t } from "@/site/theme";
import { Button, Heading, wrap } from "@/site/ui";
import { DpdpTrack, GridStyle } from "@/home/Sections";
import { RISKS, type Risk } from "@/home/riskFacts";
import { RiskChip, RiskDialog } from "@/home/Stage";

const FACTS = ["dpdp", "cert-in", "cost"];

/** The DPDP Act and Rules, and what Aiveth does for each — a page of its own for the people who
 *  search for it; the list itself is `lib/dpdp.ts`, shared with Security. */
export default function Dpdp() {
  const [risk, setRisk] = useState<Risk | null>(null);
  return (
    <SiteLayout>
      <SEOHead seo={SEO_DPDP} path="/dpdp" />
      <GridStyle />
      <section style={{ borderBottom: `1px solid ${t.border}` }}>
        <div style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
          <Heading
            eyebrow="India · DPDP Act 2023"
            title={<>Consent, rights and breach notices. <span style={{ color: t.text3 }}>Built into sign-in.</span></>}
            lead="The Digital Personal Data Protection Act and its Rules reach every sign-in: what you tell people, what they agree to, what they can ask for, and what you must report. Aiveth does that work in the same place people sign in."
          />
          <DpdpTrack />
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            {RISKS.filter((r) => FACTS.includes(r.key)).map((r) => <RiskChip key={r.key} risk={r} onOpen={setRisk} wide />)}
          </div>
        </div>
      </section>
      <section style={{ borderBottom: `1px solid ${t.border}`, background: t.surface }}>
        <div style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
          <Heading eyebrow="What Aiveth does" title="Every duty, in the product today." lead="Aiveth helps you meet what the Act asks of every sign-in. It is not legal advice: your lawyers decide what your organization needs." />
          <div className="av-grid3" style={{ marginTop: 40 }}>
            {DPDP.map(([title, text]) => (
              <div key={title} style={{ borderRadius: 20, border: `1px solid ${t.border}`, background: t.bg, padding: 24 }}>
                <h3 style={{ margin: 0, fontSize: 17, fontWeight: 600 }}>{title}</h3>
                <p style={{ margin: "8px 0 0", fontSize: 15, color: t.text2 }}>{text}</p>
              </div>
            ))}
          </div>
          <p style={{ margin: "28px 0 0", fontSize: 15.5, color: t.text2, maxWidth: 760 }}>
            Every change is recorded in an append-only activity log kept for one year in India, each entry linked to the one before it with a keyed hash — with a CERT-In log export and a yearly audit report.
          </p>
          <div style={{ marginTop: 28, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href={SIGN_UP}>Start free</Button>
            <Button href={salesPage()} kind="quiet">Talk to sales</Button>
          </div>
        </div>
      </section>
      <RiskDialog risk={risk} onClose={() => setRisk(null)} />
    </SiteLayout>
  );
}
