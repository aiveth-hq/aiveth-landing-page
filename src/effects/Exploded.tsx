import { useState } from "react";
import { mono, t } from "@/site/theme";

export interface Plate { name: string; asks: string; tone: string }

const PLATE = 220;
/** Pulled apart (at rest) and put together: the space between two plates. */
const APART = 46;
const TOGETHER = 8;
/** The plates' own corner-to-corner lift (isometric), on top of the gaps. */
const PLATE_DROP = 0.62;

/** How far plate ``i`` (0 = the bottom pillar) moves when the plates come together: toward the
 *  stack's middle, so the stack stays centred in its box and the box never changes size. */
export function togetherShift(i: number, count: number): number {
  const fromTop = count - i;
  return (count * (APART - TOGETHER)) / 2 - fromTop * (APART - TOGETHER);
}

/** An exploded view: the layers of one decision drawn as plates pulled apart, each named, the
 *  decision on top. The button puts them back together — one answer. At rest it is exploded, so
 *  every layer is readable. Narrow screens get the named list only.
 *  🔴 Never resized and never moved by hover (2026-12-11, founder: "glitch on scroll"): the plates
 *  shrank the box by 190 px on mouse-over, so a page scrolled with the mouse resting on it jumped
 *  under the pointer, left it, grew back — over and over. The box keeps its pulled-apart height
 *  and the plates move by transform only, when the button says so. */
export function Exploded({ plates, top, labels = true }: { plates: Plate[]; top: string; labels?: boolean }) {
  const [together, setTogether] = useState(false);
  return (
    <div>
      <style dangerouslySetInnerHTML={{ __html: EXPLODED_CSS }} />
      <div className={labels ? "av-exploded" : "av-exploded av-exploded--plates"}>
        <div className="av-exploded-stack" aria-hidden="true" style={{ height: PLATE * PLATE_DROP + APART * plates.length }}>
          {[...plates, { name: "Decision", asks: top, tone: t.text }].map((p, i) => {
            const isTop = i === plates.length;
            const lift = together ? togetherShift(i, plates.length) : 0;
            return (
              <div key={p.name} className="av-plate" style={{ top: (plates.length - i) * APART, zIndex: i,
                transform: `translateY(${lift}px) ${PLATE_FACE}`,
                background: isTop ? t.btnBg : t.surface, borderColor: isTop ? t.btnBg : t.border }}>
                {isTop
                  ? <span className="av-plate-word" style={{ color: t.btnText }}>ONE ANSWER</span>
                  : <span className="av-plate-word" style={{ color: p.tone }}>{p.name.toUpperCase()}</span>}
              </div>
            );
          })}
        </div>
        {labels && <ol className="av-exploded-labels">
          {[{ name: "Decision", asks: top, tone: t.text }, ...[...plates].reverse()].map((p, i) => (
            <li key={p.name} style={{ display: "flex", gap: 10, alignItems: "baseline" }}>
              <span aria-hidden="true" style={{ width: 8, height: 8, borderRadius: 999, background: p.tone, flex: "none", transform: "translateY(-1px)" }} />
              <span>
                <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: i === 0 ? t.text : p.tone }}>{p.name.toUpperCase()}</span>
                <span style={{ display: "block", color: i === 0 ? t.text : t.text2, fontWeight: i === 0 ? 600 : 400 }}>{p.asks}</span>
              </span>
            </li>
          ))}
        </ol>}
      </div>
      <button type="button" className="av-exploded-toggle" onClick={() => setTogether((v) => !v)} aria-pressed={together}
        style={{ marginTop: 14, minHeight: 40, padding: "0 16px", borderRadius: 999, border: `1px solid ${t.border}`, background: t.surface, color: t.text, fontSize: 14, fontWeight: 500 }}>
        {together ? "Pull the pillars apart" : "Put them together: one answer"}
      </button>
    </div>
  );
}

/** An isometric plate: the top face of a box, drawn flat (no perspective, so it stays centred). */
const PLATE_FACE = "translate(-50%,-22%) rotate(-30deg) skewX(30deg) scaleY(.864)";

const EXPLODED_CSS =
  ".av-exploded{display:grid;grid-template-columns:minmax(280px,1fr) minmax(0,1.1fr);gap:clamp(20px,4vw,56px);align-items:center}" +
  ".av-exploded-stack{position:relative}" +
  `.av-plate{position:absolute;left:50%;width:${PLATE}px;height:${PLATE}px;border-radius:26px;border:1px solid;` +
  "box-shadow:0 24px 50px rgba(0,0,0,.14);will-change:transform;transition:transform .5s cubic-bezier(.16,1,.3,1)}" +
  ".av-plate-word{position:absolute;left:20px;bottom:18px;font-family:'JetBrains Mono',monospace;font-size:12px;letter-spacing:.1em;font-weight:600}" +
  ".av-exploded-labels{list-style:none;margin:0;padding:0;display:grid;gap:14px}" +
  ".av-exploded--plates{grid-template-columns:1fr;justify-items:center}.av-exploded--plates .av-exploded-stack{width:100%}" +
  "@media (max-width:760px){.av-exploded{grid-template-columns:1fr}.av-exploded-stack{display:none}.av-exploded--plates+.av-exploded-toggle{display:none}}" +
  "@media (prefers-reduced-motion:reduce){.av-plate{transition:none}}";
