import { mono, t } from "@/site/theme";
import { Check } from "@/site/ui";
import { GIVES } from "./actionTrustFacts";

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
