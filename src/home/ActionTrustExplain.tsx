import { useState } from "react";
import { mono, t } from "@/site/theme";
import { Check } from "@/site/ui";
import { FLOW, GIVES } from "./actionTrustFacts";

/** How it works — one action, as a step track (design system §5): pick a step to read it. */
export function HowItWorks() {
  const [i, setI] = useState(2);
  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: "@media (max-width:719px){.av-flow-title{display:none!important}}" }} />
      <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gridTemplateColumns: `repeat(${FLOW.length}, minmax(0, 1fr))`, gap: 0 }}>
        {FLOW.map(([title], n) => {
          const done = n <= i;
          return (
            <li key={title}>
              <button type="button" onClick={() => setI(n)} aria-current={n === i ? "step" : undefined} aria-label={`Step ${n + 1}: ${title}`}
                style={{ width: "100%", border: 0, background: "transparent", padding: "4px 6px 10px", textAlign: "left", color: t.text }}>
                <span style={{ display: "flex", alignItems: "center" }}>
                  <span style={{ width: 30, height: 30, flex: "none", borderRadius: 999, display: "inline-flex", alignItems: "center", justifyContent: "center", fontFamily: mono, fontSize: 12.5, fontWeight: 600, background: done ? t.brand : t.surface, color: done ? "#FFFFFF" : t.text3, border: `2px solid ${done ? t.brand : t.track}`, boxShadow: n === i ? `0 0 0 6px ${t.brandSoft}` : "none", transition: "box-shadow .25s, background .25s" }}>{n + 1}</span>
                  {n < FLOW.length - 1 && <span style={{ flex: 1, height: 2, margin: "0 6px", borderRadius: 2, background: n < i ? t.brand : t.track, transition: "background .25s" }} />}
                </span>
                <span className="av-flow-title" style={{ display: "block", marginTop: 10, fontSize: 14, fontWeight: n === i ? 600 : 500, color: n === i ? t.text : t.text2 }}>{title}</span>
              </button>
            </li>
          );
        })}
      </ol>
      <div key={i} className="gc-row-in" aria-live="polite" style={{ marginTop: 18, borderRadius: 20, border: `1px solid ${t.border}`, background: t.surface, padding: "20px 22px", display: "flex", gap: 16, alignItems: "baseline", flexWrap: "wrap" }}>
        <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: ".08em", color: t.brand }}>STEP {i + 1}</span>
        <span style={{ fontSize: 18, fontWeight: 600 }}>{FLOW[i][0]}</span>
        <span style={{ flexBasis: "100%", fontSize: 16, color: t.text2 }}>{FLOW[i][1]}</span>
      </div>
    </div>
  );
}

/** What Aiveth gives — one card per who gets it. */
export function WhatYouGet() {
  return (
    <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(240px, 1fr))", gap: 14 }}>
      {GIVES.map((g) => (
        <div key={g.who} style={{ borderRadius: 20, border: `1px solid ${t.border}`, background: t.surface, padding: 22 }}>
          <div style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.brand }}>{g.who.toUpperCase()}</div>
          <ul style={{ listStyle: "none", padding: 0, margin: "14px 0 0", display: "grid", gap: 10, fontSize: 14.5, color: t.text2 }}>
            {g.items.map((x) => <li key={x} style={{ display: "flex", gap: 8 }}><Check />{x}</li>)}
          </ul>
        </div>
      ))}
    </div>
  );
}
