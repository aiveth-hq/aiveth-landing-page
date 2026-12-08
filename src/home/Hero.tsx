import { useRef, useState, type PointerEvent } from "react";
import { Link } from "react-router-dom";
import { SIGN_UP, salesPage } from "@/lib/links";
import { mono, t } from "@/site/theme";
import { Button, wrap } from "@/site/ui";
import { Magnetic } from "@/effects/Magnetic";
import { useFinePointer, useReducedMotion } from "@/effects/motion";
import LiveCheck from "./LiveCheck";

/** What the free plan and every plan carry — the trust strip under the buttons (all true today). */
const STRIP = ["Free plan · No card", "Production data in India", "OpenID Connect · SAML · SCIM", "DPDP consent built in"];

/** The hero (research 2026-12-08: show the product in the hero, one main action, trust next to it):
 *  the promise on the left, Action Trust checking a risky action live on the right; the dot grid
 *  behind lights up under the pointer. The sign-in product's own views are in the Product section. */
export default function Hero() {
  const box = useRef<HTMLElement>(null);
  const [light, setLight] = useState({ x: 30, y: 28 });
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const move = (e: PointerEvent<HTMLElement>) => {
    const r = box.current?.getBoundingClientRect();
    if (r) setLight({ x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 });
  };
  const grid = `radial-gradient(circle 420px at ${light.x}% ${light.y}%, #000 0%, transparent 70%)`;
  return (
    <section ref={box} id="top" onPointerMove={fine && !reduced ? move : undefined}
      style={{ position: "relative", overflow: "hidden", borderBottom: `1px solid ${t.border}` }}>
      <style dangerouslySetInnerHTML={{ __html: HERO_CSS }} />
      <div aria-hidden="true" style={{ position: "absolute", inset: 0, backgroundImage: `radial-gradient(${t.dot} 1px, transparent 1px)`, backgroundSize: "28px 28px", WebkitMaskImage: grid, maskImage: grid }} />
      <div className="av-hero" style={{ ...wrap, position: "relative", paddingTop: "clamp(40px, 6vw, 88px)", paddingBottom: "clamp(40px, 5vw, 72px)" }}>
        <div className="av-hero-copy">
          <Link to="/action-trust" style={{ display: "inline-flex", alignItems: "center", gap: 10, minHeight: 36, padding: "4px 6px 4px 14px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, fontSize: 14, color: t.text2 }}>
            <span style={{ width: 7, height: 7, borderRadius: 999, background: t.brand }} />
            <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: ".08em", color: t.text, whiteSpace: "nowrap" }}>ACTION-AWARE IDENTITY</span>
            <span style={{ padding: "3px 10px", borderRadius: 999, background: t.btnBg, color: t.btnText, fontSize: 12.5, fontWeight: 500, whiteSpace: "nowrap" }}><span className="av-hide-sm">Action Trust · </span>early access →</span>
          </Link>
          <h1 style={{ margin: "26px 0 0", fontSize: "clamp(40px, 5.6vw, 80px)", lineHeight: 1, fontWeight: 500, letterSpacing: "-0.045em", textWrap: "balance" }}>
            Know who’s acting.{" "}
            <span style={{ display: "block", backgroundImage: t.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent", paddingBottom: "0.06em" }}>Not just who signed in.</span>
          </h1>
          <p style={{ margin: "24px 0 0", maxWidth: 560, fontSize: "clamp(17px, 1.35vw, 19px)", lineHeight: 1.55, color: t.text2 }}>
            Sign-in, access and AI agents for your apps — and Action Trust, a check before every risky action. Take all of Aiveth, or plug Action Trust in beside the login you already have.
          </p>
          <div className="av-hero-actions" style={{ marginTop: 32, display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Magnetic><Button href={SIGN_UP} big>Start free</Button></Magnetic>
            <Button href={salesPage()} kind="quiet" big>Talk to sales</Button>
          </div>
          <ul aria-label="What you get" className="av-hero-actions" style={{ listStyle: "none", padding: 0, margin: "24px 0 0", display: "flex", gap: 8, flexWrap: "wrap" }}>
            {STRIP.map((s) => (
              <li key={s} style={{ fontFamily: mono, fontSize: 11.5, letterSpacing: ".04em", color: t.text2, padding: "6px 12px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface }}>{s}</li>
            ))}
          </ul>
        </div>
        <LiveCheck />
      </div>
    </section>
  );
}

const HERO_CSS =
  ".av-hero{display:grid;grid-template-columns:minmax(0,1.08fr) minmax(0,.92fr);gap:clamp(28px,4vw,64px);align-items:center}" +
  // a phone or a narrow window: the promise first, centred, then the live check
  "@media (max-width:1023px){.av-hero{grid-template-columns:1fr}.av-hero-copy{text-align:center}.av-hero-copy p{margin-left:auto!important;margin-right:auto!important}.av-hero-actions{justify-content:center}}";
