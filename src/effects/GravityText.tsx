import { useState } from "react";

/** A headline whose letters fall into place, then drop again when pressed — a small, friendly
 *  touch for the page nobody meant to reach. The words are always the heading's text; for
 *  reduced motion the letters simply stand. */
export function GravityText({ text, style }: { text: string; style?: React.CSSProperties }) {
  const [round, setRound] = useState(0);
  return (
    <h1 aria-label={text} style={{ ...style, cursor: "pointer", userSelect: "none" }} onClick={() => setRound((r) => r + 1)}>
      <style dangerouslySetInnerHTML={{ __html: GRAVITY_CSS }} />
      {text.split("").map((c, i) => (
        <span key={`${round}-${i}`} aria-hidden="true" className="av-fall" style={{ animationDelay: `${(i * 37) % 420}ms`, whiteSpace: "pre" }}>{c}</span>
      ))}
    </h1>
  );
}

const GRAVITY_CSS =
  "@keyframes av-fall{0%{transform:translateY(-110px) rotate(-8deg)}55%{transform:translateY(0) rotate(0)}" +
  "70%{transform:translateY(-14px)}82%{transform:translateY(0)}90%{transform:translateY(-4px)}100%{transform:translateY(0)}}" +
  ".av-fall{display:inline-block;animation:av-fall 1.1s cubic-bezier(.33,0,.2,1) both}" +
  "@media (prefers-reduced-motion:reduce){.av-fall{animation:none}}";
