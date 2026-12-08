import type { ReactNode } from "react";
import SEOHead from "@/components/SEOHead";
import { SEO_ACTION_TRUST } from "@/lib/seo";
import SiteLayout from "@/site/SiteLayout";
import { mono, t } from "@/site/theme";
import { Button, Check, Heading, wrap } from "@/site/ui";
import { ActionTrustDemo, EARLY_ACCESS, EarlyAccessTag, Trajectory } from "@/home/ActionTrust";
import { FRAUD_MAP, PILLARS, PROMISES, status } from "@/home/actionTrustFacts";
import LayerStack from "@/home/LayerStack";
import { HowItWorks, WhatYouGet } from "@/home/ActionTrustExplain";
import ProblemSolution from "@/home/ProblemSolution";
import TwoWays from "@/home/TwoWays";
import { SCENARIOS } from "@/home/actionTrustFacts";
import { DECISION_TONE, toneOf } from "@/home/TrustViz";
import { SplitFlap } from "@/effects/SplitFlap";
import { Exploded } from "@/effects/Exploded";
import { RhythmPortrait } from "@/effects/RhythmPortrait";
import { Magnetic } from "@/effects/Magnetic";

/** The five pillars as plates of one decision, each in its own accent (exploded view). */
const PLATES = [
  { name: "Intent", asks: "Who is asking, and for whom?", tone: t.members },
  { name: "Proof", asks: "Can they show what only they hold?", tone: t.green },
  { name: "Context", asks: "Does this moment fit them?", tone: t.amber },
  { name: "Behaviour", asks: "Do they act like themselves, now?", tone: t.violet },
  { name: "Identity", asks: "Who signed in?", tone: t.brand },
].reverse();

/** The split-flap board: each scenario and the decision Action Trust gives it. */
const BOARD = SCENARIOS.map((s) => ({ word: s.decision.toUpperCase(), tone: toneOf(DECISION_TONE[s.decision])[0], caption: s.label }));

function Band({ children, alt, id }: { children: ReactNode; alt?: boolean; id?: string }) {
  return (
    <section id={id} style={{ borderBottom: `1px solid ${t.border}`, background: alt ? t.surface : undefined, scrollMarginTop: 72 }}>
      <div style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>{children}</div>
    </section>
  );
}

/** Action Trust — early access. Every "today" line is a feature Action Trust runs now; the rest is
 *  marked as coming (plan: claude-task-plans/auth-product/Aiveth-Action-Trust-Plan.md). */
export default function ActionTrustPage() {
  return (
    <SiteLayout>
      <SEOHead seo={SEO_ACTION_TRUST} path="/action-trust" />
      <Band>
        <div className="av-split" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 420px), 1fr))", gap: "clamp(28px, 4vw, 56px)", alignItems: "center" }}>
          <div>
            <EarlyAccessTag />
            <h1 style={{ margin: "18px 0 0", maxWidth: 900, fontSize: "clamp(36px, 5.2vw, 72px)", lineHeight: 1.02, fontWeight: 500, letterSpacing: "-0.045em" }}>
              Credentials match.{" "}
              <span style={{ backgroundImage: t.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>Behaviour doesn't.</span>
            </h1>
            <p style={{ margin: "22px 0 0", maxWidth: 680, fontSize: "clamp(17px, 1.4vw, 19px)", color: t.text2 }}>
              Most fraud in India doesn't break in — it signs in. A stolen password, a swapped SIM, or the real person coached on a call all pass the usual checks. Action Trust looks at the moment of the action itself, and asks two questions: is this the same person, and are they acting freely?
            </p>
            <div style={{ marginTop: 30, display: "flex", gap: 12, flexWrap: "wrap" }}>
              <Magnetic><Button href={EARLY_ACCESS} big>Request early access</Button></Magnetic>
            </div>
          </div>
          <SplitFlap items={BOARD} />
        </div>
      </Band>

      <ProblemSolution />

      <Band alt id="pillars">
        <Heading eyebrow="Five pillars, one decision" title={<>A thief can fake one. <span style={{ color: t.text3 }}>Not all five at once.</span></>}
          lead="Each pillar answers its own question. Together they give one answer — so faking a password, a code or a device is never enough." />
        <div style={{ marginTop: 36 }}><Exploded plates={PLATES} top="Allow · verify again · hold · deny" /></div>
        <div style={{ marginTop: 48, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(210px, 1fr))", gap: 14 }}>
          {PILLARS.map((p, n) => (
            <div key={p.key} style={{ borderRadius: 20, border: `1px solid ${t.border}`, background: t.bg, padding: 22 }}>
              <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.brand }}>{String(n + 1).padStart(2, "0")} · {p.name.toUpperCase()}</div>
              {(() => {
                const st = status(p.signals);
                const [fg, bg, word] = st === "today" ? [t.green, t.greenSoft, "IN AIVETH TODAY"] : st === "partly" ? [t.brand, t.brandSoft, "PARTLY IN AIVETH TODAY"] : [t.members, t.membersSoft, "COMING"];
                return <span style={{ display: "inline-block", marginTop: 8, fontFamily: mono, fontSize: 10, letterSpacing: ".06em", color: fg, background: bg, padding: "2px 8px", borderRadius: 999 }}>{word}</span>;
              })()}
              <h2 style={{ margin: "10px 0 0", fontSize: 18, fontWeight: 600 }}>{p.asks}</h2>
              <ul style={{ listStyle: "none", padding: 0, margin: "12px 0 0", display: "grid", gap: 6, fontSize: 14, color: t.text2 }}>
                {p.signals.map(([x, today]) => (
                  <li key={x} style={{ display: "flex", gap: 8, color: today ? t.text2 : t.text3 }}>
                    {today ? <Check /> : <span aria-hidden="true" style={{ width: 16, flex: "none", textAlign: "center", color: t.members }}>◌</span>}
                    {x}{!today && status(p.signals) === "partly" && <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: ".06em", color: t.members, marginLeft: 4, alignSelf: "center" }}>COMING</span>}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <p style={{ margin: "22px 0 0", fontSize: 14.5, color: t.text3, maxWidth: 760 }}>
          A tick is a signal Action Trust runs today; ◌ is still to come. Together they meet at the moment of each risky action, with one decision on top.
        </p>
      </Band>

      <Band id="behaviour">
        <div className="av-split" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(min(100%, 340px), 1fr))", gap: 40, alignItems: "center" }}>
          <Heading eyebrow="Behaviour, up close" title={<>A password can be stolen. <span style={{ color: t.text3 }}>A rhythm can't.</span></>}
            lead="Everyone types their own email the same way, key by key — how long each key is held, the gap before the next — and moves, clicks and scrolls in their own way. Action Trust learns each person's own pattern, only from sessions they proved, and never what they typed." />
          <div style={{ borderRadius: 24, border: `1px solid ${t.border}`, background: t.stage, padding: 22 }}><RhythmPortrait /></div>
        </div>
      </Band>

      <Band alt>
        <div className="av-split" style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: 40, alignItems: "center" }}>
          <div>
            <Heading eyebrow="The trajectory, not a snapshot" title={<>People change slowly. <span style={{ color: t.text3 }}>Thieves change suddenly.</span></>}
              lead="Everyone's typing and movement drift a little over weeks. So Action Trust follows each person's own band and where it is heading. Inside it is normal; a sudden jump or a sudden drop asks for proof. The band moves only after a strong proof — a passkey or a two-step code — or an outcome your team marks genuine, and only a little each week, so a thief can never teach it his habits." />
          </div>
          <div style={{ borderRadius: 24, border: `1px solid ${t.border}`, background: t.surface, padding: 22 }}>
            <Trajectory now="drop" />
            <div style={{ marginTop: 6, fontSize: 13, color: t.text3 }}>Eight weeks of one person's typing, and an action typed far slower than her own band.</div>
          </div>
        </div>
      </Band>

      <TwoWays id="plug-in" />

      <Band alt>
        <Heading eyebrow="How it works" title={<>One action, <span style={{ color: t.text3 }}>step by step.</span></>} lead="Asha changes the bank account her payouts go to. Here is everything that happens — most of it she never sees." />
        <div style={{ marginTop: 32 }}><HowItWorks /></div>
      </Band>

      <Band>
        <Heading eyebrow="The layers" title={<>Eight layers. <span style={{ color: t.text3 }}>One answer at the top.</span></>} lead="Move over a layer to see what it does, in plain words — or follow one action from the bottom to the top." />
        <div style={{ marginTop: 36 }}><LayerStack /></div>
      </Band>

      <Band alt>
        <Heading eyebrow="What you get" title={<>Not just a score. <span style={{ color: t.text3 }}>What happens next, handled.</span></>} />
        <div style={{ marginTop: 32 }}><WhatYouGet /></div>
      </Band>

      <Band>
        <Heading eyebrow="Try it" title="Four people. One question each time." lead="Pick who is acting, and see what each pillar says and what Action Trust decides." />
        <div style={{ marginTop: 32 }}><ActionTrustDemo /></div>
      </Band>

      <Band alt>
        <Heading eyebrow="Built for India" title={<>India's frauds, <span style={{ color: t.text3 }}>and what gives each away.</span></>} />
        <div style={{ marginTop: 32, display: "grid", gap: 10 }}>
          {FRAUD_MAP.map(([fraud, how, tell]) => (
            <div key={fraud} style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12, borderRadius: 16, border: `1px solid ${t.border}`, background: t.surface, padding: "16px 18px" }}>
              <div><div style={{ fontWeight: 600 }}>{fraud}</div><div style={{ marginTop: 2, fontSize: 14, color: t.text3 }}>{how}</div></div>
              <div style={{ fontSize: 14.5, color: t.text2 }}>{tell}</div>
            </div>
          ))}
        </div>
      </Band>

      <Band>
        <Heading eyebrow="Our promises" title="Strong on fraud. Careful with people." />
        <div className="av-grid3" style={{ marginTop: 32, display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14 }}>
          {PROMISES.map(([title, text]) => (
            <div key={title} style={{ borderTop: `2px solid ${t.brand}`, paddingTop: 14 }}>
              <h3 style={{ margin: 0, fontSize: 16.5, fontWeight: 600 }}>{title}</h3>
              <p style={{ margin: "6px 0 0", fontSize: 15, color: t.text2 }}>{text}</p>
            </div>
          ))}
        </div>
        <div style={{ marginTop: 36, borderRadius: 24, border: `1px solid ${t.border}`, background: t.bg, padding: "clamp(22px, 3vw, 36px)", display: "flex", gap: 20, flexWrap: "wrap", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ maxWidth: 620 }}>
            <div style={{ fontSize: 20, fontWeight: 600, letterSpacing: "-0.015em" }}>Building it with a few founding partners.</div>
            <div style={{ marginTop: 6, color: t.text2 }}>If your organization moves money, pays claims or changes bank details online, tell us about your risky actions — we'll shape Action Trust around them.</div>
          </div>
          <Button href={EARLY_ACCESS}>Request early access</Button>
        </div>
      </Band>
    </SiteLayout>
  );
}
