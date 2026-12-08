import { useEffect, useRef, useState } from "react";
import { mono, t } from "@/site/theme";
import { useReducedMotion, useVisible } from "./motion";

const GLYPHS = "ABCDEFGHIJKLMNOPQRSTUVWXYZ ";
const STEP_MS = 45;
const SCRAMBLE = 7;

/** A split-flap board (the departures board at a station): each cell flips through letters and
 *  lands on the next word. Every word is readable at rest; motion stops for reduced motion and
 *  while the board is off screen. The words are announced once, never on every flip. */
export function SplitFlap({ items, everyMs = 2800, at, list = true, small = false }: {
  items: { word: string; tone: string; caption: string }[];
  everyMs?: number;
  /** Show this item (the parent decides); without it the board turns by itself. */
  at?: number;
  /** The items as a list under the board. */
  list?: boolean;
  small?: boolean;
}) {
  const width = Math.max(...items.map((i) => i.word.length));
  const pad = (w: string) => w.padEnd(width, " ");
  const [own, setOwn] = useState(0);
  const index = at ?? own;
  const [shown, setShown] = useState(() => pad(items[0].word).split(""));
  const [flipping, setFlipping] = useState<boolean[]>(() => Array(width).fill(false));
  const reduced = useReducedMotion();
  const box = useRef<HTMLDivElement>(null);
  const visible = useVisible(box);

  useEffect(() => {
    if (at !== undefined || reduced || !visible) return undefined;
    const id = window.setInterval(() => setOwn((i) => (i + 1) % items.length), everyMs);
    return () => window.clearInterval(id);
  }, [at, reduced, visible, everyMs, items.length]);

  useEffect(() => {
    const target = pad(items[index].word).split("");
    if (reduced) { setShown(target); return undefined; }
    let step = 0;
    const id = window.setInterval(() => {
      step += 1;
      setShown((now) => now.map((c, i) => {
        const settle = SCRAMBLE + i; // cells land left to right
        if (step >= settle || c === target[i] && step > 1) return target[i];
        return GLYPHS[(GLYPHS.indexOf(c) + 1 + i) % GLYPHS.length];
      }));
      setFlipping(target.map((_, i) => step < SCRAMBLE + i));
      if (step >= SCRAMBLE + width) window.clearInterval(id);
    }, STEP_MS);
    return () => window.clearInterval(id);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [index, reduced]);

  const now = items[index];
  return (
    <div ref={box} style={{ display: "grid", gap: 12, justifyItems: "start" }}>
      <style dangerouslySetInnerHTML={{ __html: FLAP_CSS }} />
      <div role="img" aria-label={`Action Trust answers one of: ${items.map((i) => i.word.toLowerCase()).join(", ")}.`}
        style={{ display: "flex", gap: 3, padding: 8, borderRadius: 18, background: t.code, boxShadow: t.floatShadow, maxWidth: "100%", overflow: "hidden" }}>
        {shown.map((c, i) => (
          <span key={i} aria-hidden="true" className={`av-flap${small ? " av-flap--sm" : ""}${flipping[i] ? " av-flap--on" : ""}`}
            style={{ color: c === " " ? "transparent" : now.tone }}>
            {c === " " ? "·" : c}
          </span>
        ))}
      </div>
      {list && <ul style={{ listStyle: "none", margin: "6px 0 0", padding: 0, display: "grid", gap: 6, width: "100%", maxWidth: 460 }}>
        {items.map((it, i) => (
          <li key={it.caption} style={{ display: "flex", justifyContent: "space-between", gap: 12, padding: "9px 14px", borderRadius: 12,
            border: `1px solid ${i === index ? t.border : "transparent"}`, background: i === index ? t.surface : "transparent", transition: "background .3s, border-color .3s" }}>
            <span style={{ color: i === index ? t.text : t.text2 }}>{it.caption}</span>
            <span style={{ fontFamily: mono, fontSize: 12, letterSpacing: ".06em", color: it.tone }}>{it.word}</span>
          </li>
        ))}
      </ul>}
    </div>
  );
}

const FLAP_CSS =
  ".av-flap{position:relative;display:inline-grid;place-items:center;width:clamp(21px,2.6vw,34px);height:clamp(34px,4vw,52px);" +
  `border-radius:6px;background:linear-gradient(180deg,rgba(255,255,255,.07) 0 49%,rgba(0,0,0,.35) 49% 51%,rgba(255,255,255,.04) 51%);` +
  `font-family:${mono};font-weight:600;font-size:clamp(17px,2.2vw,28px);transform-origin:50% 50%;transition:color .2s}` +
  "@keyframes av-flip{0%{transform:rotateX(0)}50%{transform:rotateX(-80deg)}100%{transform:rotateX(0)}}" +
  ".av-flap--on{animation:av-flip .09s linear infinite}" +
  ".av-flap--sm{width:clamp(17px,1.7vw,24px);height:clamp(28px,2.6vw,36px);font-size:clamp(14px,1.4vw,19px);border-radius:5px}" +
  "@media (prefers-reduced-motion:reduce){.av-flap--on{animation:none}}";
