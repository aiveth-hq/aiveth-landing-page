import { useState, type CSSProperties, type ReactElement } from "react";
import { mono, t } from "@/site/theme";
import type { Decision, PillarKey, Scenario, Verdict } from "./actionTrustFacts";
import { PILLARS } from "./actionTrustFacts";

/* Action Trust's three pictures — illustrations of how the decision works, not measured results:
 *  1. Rhythm: Asha's usual typing rhythm against this session's, as bars (how long each key is
 *     held) and gaps (the pauses between keys). Timings only — never the letters (our promise).
 *  2. Trajectory: her typing speed over eight weeks inside her own band, and where this action
 *     falls — the odd point marked by shape and words, not colour alone.
 *  3. Fusion: the five pillars flowing into one decision, each line's style saying its verdict. */

type Tone = "green" | "amber" | "danger" | "brand";
export const toneOf = (tone: Tone): [string, string] =>
  ({ green: [t.green, t.greenSoft], amber: [t.amber, t.amberSoft], danger: [t.danger, t.dangerSoft], brand: [t.brand, t.brandSoft] }[tone] as [string, string]);
export const VERDICT: Record<Verdict, { word: string; tone: Tone; dash: string }> = {
  pass: { word: "Fits", tone: "green", dash: "" },
  doubt: { word: "Doubt", tone: "amber", dash: "7 5" },
  fail: { word: "Doesn't fit", tone: "danger", dash: "2 5" },
  ask: { word: "Asks for proof", tone: "brand", dash: "10 4 2 4" },
};
export const DECISION_TONE: Record<Decision, Tone> = { Allow: "green", "Verify again": "brand", Hold: "amber", Deny: "danger" };

const label: CSSProperties = { fontFamily: mono, fontSize: 10.5, letterSpacing: ".08em", color: t.text3 };

/* ── 1. Rhythm ─────────────────────────────────────────────────────────────────────────── */

/** A steady pseudo-random series, so the server and the browser draw the same bars. */
function series(n: number, seed: number): number[] {
  let x = seed;
  return Array.from({ length: n }, () => { x = (x * 9301 + 49297) % 233280; return x / 233280; });
}
const KEYS = 26;
const BASE = series(KEYS, 7).map((r) => 70 + r * 50); // her usual hold times, ms

interface Key { hold: number; gap: number; pasted?: boolean }

function rhythmOf(kind: Scenario["key"] | "usual"): Key[] {
  const noise = series(KEYS, kind.length * 31 + 3);
  return BASE.map((h, i) => {
    const n = noise[i];
    switch (kind) {
      case "owner": return { hold: h * (0.9 + n * 0.15), gap: 60 + n * 30 };
      case "stolen": return { hold: h * (1.1 + n * 0.9), gap: 90 + n * 200 };
      case "coached": return i >= 16 ? { hold: 0, gap: 0, pasted: i === 16 } : { hold: h * (1 + n * 0.3), gap: i === 6 || i === 12 ? 900 : 70 + n * 40 };
      case "bot": return { hold: 100, gap: 40 };
      default: return { hold: h, gap: 65 + n * 20 };
    }
  });
}

function Lane({ keys, y, color, faint }: { keys: Key[]; y: number; color: string; faint?: boolean }) {
  let x = 8;
  const out: ReactElement[] = [];
  keys.forEach((k, i) => {
    if (k.pasted) {
      out.push(
        <g key={i}>
          <rect x={x} y={y - 46} width={150} height={46} rx={6} fill={t.amberSoft} stroke={t.amber} strokeDasharray="4 3" />
          <text x={x + 75} y={y - 19} textAnchor="middle" fontSize={13} fill={t.amber} fontFamily="JetBrains Mono, monospace">PASTED · 11 DIGITS</text>
        </g>,
      );
      x += 158;
      return;
    }
    if (!k.hold) return;
    const w = Math.max(3, k.hold / 14), h = Math.min(54, k.hold / 2.6);
    out.push(<rect key={i} className={faint ? undefined : "av-key"} style={faint ? undefined : { animationDelay: `${i * 35}ms` }} x={x} y={y - h} width={w} height={h} rx={2} fill={color} opacity={faint ? 0.35 : 1} />);
    if (k.gap > 500 && !faint) {
      out.push(<text key={`p${i}`} x={x + w + Math.min(k.gap / 14, 60) / 2} y={y - 60} textAnchor="middle" fontSize={12.5} fill={t.amber} fontFamily="JetBrains Mono, monospace">PAUSE</text>);
    }
    x += w + Math.min(k.gap / 14, 60);
  });
  return <g>{out}</g>;
}

export function Rhythm({ scenario, color }: { scenario: Scenario; color: string }) {
  const usual = rhythmOf("usual");
  const now = rhythmOf(scenario.key);
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
        <span style={label}>TYPING RHYTHM · HOLD AND PAUSE PER KEY</span>
        <span style={{ fontFamily: mono, fontSize: 12, color, fontVariantNumeric: "tabular-nums" }}>{scenario.rhythmMatch}% like her</span>
      </div>
      <svg key={scenario.key} viewBox="0 0 620 170" width="100%" role="img" aria-label={`Her usual typing rhythm compared with this session: ${scenario.rhythmMatch}% alike. ${scenario.rhythmNote}`} style={{ display: "block", marginTop: 8 }}>
        <line x1={0} x2={620} y1={70} y2={70} stroke={t.border} />
        <line x1={0} x2={620} y1={152} y2={152} stroke={t.border} />
        <text x={8} y={14} fontSize={12.5} fill={t.text3} fontFamily="JetBrains Mono, monospace">HER USUAL</text>
        <text x={8} y={96} fontSize={12.5} fill={t.text3} fontFamily="JetBrains Mono, monospace">THIS SESSION</text>
        <Lane keys={usual} y={70} color={t.brand} faint />
        <Lane keys={now} y={152} color={color} />
      </svg>
      <div style={{ marginTop: 6, fontSize: 13, color: t.text2 }}>{scenario.rhythmNote}</div>
      <div style={{ marginTop: 4, fontSize: 12, color: t.text3 }}>Aiveth would see only these timings — never the letters.</div>
    </div>
  );
}

/* ── 2. Trajectory ─────────────────────────────────────────────────────────────────────── */

const WEEKS = [38, 39.5, 41, 40.5, 43, 44, 46, 47]; // words a minute, slowly rising as she learns
const NOW_WPM: Record<Scenario["now"], number> = { inside: 48.5, drop: 26, slow: 21, jump: 92 };

export function Trajectory({ now }: { now: Scenario["now"] }) {
  const [focus, setFocus] = useState<number | null>(null);
  const W = 620, H = 230, L = 44, R = 16, T = 18, B = 34;
  const x = (i: number) => L + (i * (W - L - R)) / 8;
  const y = (v: number) => T + ((100 - v) * (H - T - B)) / 85; // 15–100 wpm
  const band = (i: number) => 5 + i * 0.25;
  const upper = WEEKS.map((v, i) => `${x(i)},${y(v + band(i))}`).join(" ");
  const lower = WEEKS.map((v, i) => `${x(i)},${y(v - band(i))}`).reverse().join(" ");
  const v = NOW_WPM[now];
  const odd = now !== "inside";
  const line = WEEKS.map((w, i) => `${i ? "L" : "M"}${x(i)},${y(w)}`).join(" ");
  const pts = [...WEEKS, v];
  const word = { inside: "Inside her band", drop: "Far below her band", slow: "Far below, with long pauses", jump: "Far above — inhumanly fast" }[now];
  return (
    <div>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline", gap: 12 }}>
        <span style={label}>TYPING SPEED · EIGHT WEEKS · WORDS A MINUTE</span>
        <span style={{ fontFamily: mono, fontSize: 12, color: odd ? t.danger : t.green }}>{odd ? "▲ " : "● "}{word}</span>
      </div>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label={`Her typing speed rose slowly from 38 to 47 words a minute over eight weeks. This action: ${v} words a minute — ${word.toLowerCase()}.`} style={{ display: "block", marginTop: 8 }}>
        <defs>
          <linearGradient id="av-band" x1="0" x2="1" y1="0" y2="0">
            <stop offset="0" stopColor={t.brand} stopOpacity={0.10} />
            <stop offset="1" stopColor={t.brand} stopOpacity={0.22} />
          </linearGradient>
        </defs>
        {[20, 40, 60, 80, 100].map((g) => (
          <g key={g}>
            <line x1={L} x2={W - R} y1={y(g)} y2={y(g)} stroke={t.border} strokeDasharray="2 4" />
            <text x={L - 8} y={y(g) + 3} textAnchor="end" fontSize={12.5} fill={t.text3} fontFamily="JetBrains Mono, monospace">{g}</text>
          </g>
        ))}
        <polygon points={`${upper} ${lower}`} fill="url(#av-band)" />
        <path d={line} fill="none" stroke={t.brand} strokeWidth={2} />
        <path key={now} d={`M${x(7)},${y(WEEKS[7])} L${x(8)},${y(v)}`} fill="none" stroke={odd ? t.danger : t.brand} strokeWidth={2} strokeDasharray={odd ? "5 4" : ""} />
        {pts.map((p, i) => {
          const isNow = i === 8;
          return (
            <g key={i}>
              {isNow && odd
                ? <path d={`M${x(i)},${y(p) - 9} L${x(i) + 8},${y(p) + 6} L${x(i) - 8},${y(p) + 6} Z`} fill={t.danger} stroke={t.surface} strokeWidth={2} />
                : <circle cx={x(i)} cy={y(p)} r={isNow ? 7 : 4.5} fill={isNow ? t.green : t.brand} stroke={t.surface} strokeWidth={2} />}
              <text x={x(i)} y={H - 12} textAnchor="middle" fontSize={12.5} fill={isNow ? t.text : t.text3} fontFamily="JetBrains Mono, monospace">{isNow ? "NOW" : `W${i + 1}`}</text>
              <rect x={x(i) - 18} y={T} width={36} height={H - T - B} fill="transparent" tabIndex={0} role="button"
                aria-label={`${isNow ? "This action" : `Week ${i + 1}`}: ${p} words a minute`}
                onMouseEnter={() => setFocus(i)} onMouseLeave={() => setFocus(null)} onFocus={() => setFocus(i)} onBlur={() => setFocus(null)} />
            </g>
          );
        })}
        {focus !== null && (
          <g pointerEvents="none">
            <rect x={Math.min(x(focus) - 54, W - R - 108)} y={Math.max(y(pts[focus]) - 44, 2)} width={108} height={30} rx={8} fill={t.text} />
            <text x={Math.min(x(focus) - 54, W - R - 108) + 54} y={Math.max(y(pts[focus]) - 44, 2) + 19} textAnchor="middle" fontSize={13} fill={t.bg} fontFamily="Inter, sans-serif">
              {focus === 8 ? "Now" : `Week ${focus + 1}`} · {pts[focus]} wpm
            </text>
          </g>
        )}
      </svg>
      <div style={{ display: "flex", gap: 16, flexWrap: "wrap", fontSize: 12, color: t.text3 }}>
        <span><span style={{ display: "inline-block", width: 14, height: 8, borderRadius: 2, background: t.brandSoft, border: `1px solid ${t.brandLine}`, marginRight: 6 }} />Her own band — it widens and rises slowly</span>
        <span>▲ an action that doesn't fit</span>
      </div>
    </div>
  );
}

/* ── 3. Fusion ─────────────────────────────────────────────────────────────────────────── */

export function Fusion({ verdicts, decision, reasons }: { verdicts: Record<PillarKey, Verdict>; decision: Decision; reasons: string[] }) {
  const [dfg, dbg] = toneOf(DECISION_TONE[decision]);
  const H = 5 * 56;
  return (
    <div>
      <span style={label}>FIVE PILLARS → ONE DECISION</span>
      <div className="av-fusion" style={{ marginTop: 10 }}>
        <ol style={{ listStyle: "none", padding: 0, margin: 0, display: "grid", gap: 8 }}>
          {PILLARS.map((p) => {
            const v = VERDICT[verdicts[p.key]];
            const [fg, bg] = toneOf(v.tone);
            return (
              <li key={p.key} style={{ height: 48, display: "flex", alignItems: "center", justifyContent: "space-between", gap: 10, padding: "0 12px", borderRadius: 12, border: `1px solid ${t.border}`, background: t.surface }}>
                <span style={{ fontSize: 14, fontWeight: 500 }}>{p.name}</span>
                <span style={{ fontSize: 12, fontWeight: 600, color: fg, background: bg, padding: "3px 9px", borderRadius: 999, whiteSpace: "nowrap" }}>{v.word}</span>
              </li>
            );
          })}
        </ol>
        <svg className="av-fusion-lines" viewBox={`0 0 90 ${H}`} preserveAspectRatio="none" aria-hidden="true" style={{ width: "100%", height: H }}>
          {PILLARS.map((p, i) => {
            const v = VERDICT[verdicts[p.key]];
            const y0 = 24 + i * 56;
            return <path key={`${p.key}-${verdicts[p.key]}`} className="av-flow" d={`M0,${y0} C45,${y0} 45,${H / 2} 90,${H / 2}`} fill="none" stroke={toneOf(v.tone)[0]} strokeWidth={2} strokeDasharray={v.dash || "6 0"} />;
          })}
        </svg>
        <div style={{ alignSelf: "center", display: "grid", justifyItems: "center", gap: 14 }}>
          <div style={{ width: 168, height: 168, borderRadius: 999, background: `conic-gradient(${PILLARS.map((p, i) => `${toneOf(VERDICT[verdicts[p.key]].tone)[0]} ${i * 72 + 2}deg ${(i + 1) * 72 - 2}deg, transparent ${(i + 1) * 72 - 2}deg ${(i + 1) * 72 + 2}deg`).join(", ")})`, display: "flex", alignItems: "center", justifyContent: "center" }}>
            <div key={decision} className="gc-row-in" style={{ width: 140, height: 140, borderRadius: 999, background: t.surface, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", textAlign: "center", padding: 10 }}>
              <span style={{ ...label, fontSize: 9.5 }}>DECISION</span>
              <span style={{ marginTop: 4, fontSize: decision.length > 6 ? 19 : 24, fontWeight: 600, letterSpacing: "-0.02em", color: dfg }}>{decision}</span>
            </div>
          </div>
          <ul style={{ listStyle: "none", padding: 12, margin: 0, display: "grid", gap: 6, fontSize: 13, color: t.text2, borderRadius: 14, background: dbg, width: "100%" }}>
            {reasons.map((r) => <li key={r} style={{ display: "flex", gap: 8 }}><span aria-hidden="true" style={{ color: dfg }}>•</span>{r}</li>)}
          </ul>
        </div>
      </div>
      <div style={{ marginTop: 10, display: "flex", gap: 14, flexWrap: "wrap", fontSize: 11.5, color: t.text3, fontFamily: mono, letterSpacing: ".04em" }}>
        <span>━ FITS</span><span>╍ DOUBT</span><span>┈ DOESN'T FIT</span><span>━ · ━ ASKS FOR PROOF</span>
      </div>
    </div>
  );
}

/** The CSS these pictures need: keys rising in, the new line drawing, the flow moving. */
export const VIZ_CSS =
  ".av-fusion{display:grid;grid-template-columns:minmax(0,1fr) 90px minmax(0,1fr);gap:0 4px;align-items:start}" +
  "@media (max-width:720px){.av-fusion{grid-template-columns:minmax(0,1fr);gap:16px}.av-fusion-lines{display:none}}" +
  "@keyframes av-rise{from{transform:scaleY(.15)}to{transform:scaleY(1)}}" +
  ".av-key{transform-box:fill-box;transform-origin:bottom;animation:av-rise .45s cubic-bezier(.16,1,.3,1) both}" +
  "@keyframes av-flowing{to{stroke-dashoffset:-44}}" +
  ".av-flow{animation:av-flowing 2.4s linear infinite}" +
  "@media (prefers-reduced-motion:reduce){.av-key,.av-flow{animation:none!important}}";
