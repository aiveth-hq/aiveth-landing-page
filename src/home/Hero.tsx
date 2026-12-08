import { Link } from "react-router-dom";
import { SIGN_UP, salesPage } from "@/lib/links";
import { mono, t } from "@/site/theme";
import { Button, wrap } from "@/site/ui";
import Stage from "./Stage";
import { Magnetic } from "@/effects/Magnetic";

/** What the free plan and every plan carry — the trust strip under the buttons (all true today). */
const STRIP = ["Free plan · No card", "Production data in India", "OpenID Connect · SAML · SCIM", "DPDP consent built in"];

export default function Hero() {
  return (
    <section id="top" style={{ position: "relative", overflow: "hidden", borderBottom: `1px solid ${t.border}` }}>
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${t.dot} 1px, transparent 1px)`, backgroundSize: "32px 32px", WebkitMaskImage: "radial-gradient(ellipse 70% 50% at 50% 20%, #000 10%, transparent 100%)", maskImage: "radial-gradient(ellipse 70% 50% at 50% 20%, #000 10%, transparent 100%)" }} />
      <div style={{ ...wrap, position: "relative", paddingTop: "clamp(48px, 7vw, 104px)", paddingBottom: "clamp(40px, 5vw, 72px)", textAlign: "center" }}>
        <Link to="/action-trust" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 36, padding: "4px 6px 4px 14px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, fontSize: 14, color: t.text2 }}>
          <span style={{ width: 7, height: 7, borderRadius: 999, background: t.brand }} />
          <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: ".08em", color: t.text, whiteSpace: "nowrap" }}>ACTION-AWARE IDENTITY</span>
          <span style={{ padding: "3px 10px", borderRadius: 999, background: t.btnBg, color: t.btnText, fontSize: 12.5, fontWeight: 500, whiteSpace: "nowrap" }}><span className="av-hide-sm">Action Trust · </span>early access →</span>
        </Link>
        <h1 style={{ margin: "28px auto 0", maxWidth: 980, fontSize: "clamp(40px, 6.6vw, 92px)", lineHeight: 1, fontWeight: 500, letterSpacing: "-0.045em", textWrap: "balance" }}>
          Know who’s acting.{" "}
          <span style={{ display: "block", backgroundImage: t.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingBottom: "0.06em" }}>Not just who signed in.</span>
        </h1>
        <p style={{ margin: "26px auto 0", maxWidth: 640, fontSize: "clamp(17px, 1.4vw, 19px)", lineHeight: 1.55, color: t.text2 }}>
          Passkeys, two-step, single sign-on, roles, sign-in for AI agents and DPDP consent today — and Action Trust, in early access, to check every risky action after sign-in. One service, with production data in India.
        </p>
        <div style={{ marginTop: 34, display: "flex", gap: 12, justifyContent: "center", flexWrap: "wrap" }}>
          <Magnetic><Button href={SIGN_UP} big>Start free</Button></Magnetic>
          <Button href={salesPage()} kind="quiet" big>Talk to sales</Button>
        </div>
        <ul aria-label="What you get" style={{ listStyle: "none", padding: 0, margin: "28px auto 0", display: "flex", gap: 8, justifyContent: "center", flexWrap: "wrap" }}>
          {STRIP.map((s) => (
            <li key={s} style={{ fontFamily: mono, fontSize: 11.5, letterSpacing: ".04em", color: t.text2, padding: "6px 12px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface }}>{s}</li>
          ))}
        </ul>
      </div>
      <div style={{ ...wrap, position: "relative", paddingBottom: "clamp(48px, 6vw, 96px)" }}>
        <Stage />
      </div>
    </section>
  );
}
