import { useRef, useState, type PointerEvent, type ReactNode } from "react";
import { useFinePointer, useReducedMotion } from "./motion";

/** A small pull toward the pointer (at most `reach` px), for the one main action on a screen.
 *  Mouse only; still for touch and for reduced motion. */
export function Magnetic({ children, reach = 8 }: { children: ReactNode; reach?: number }) {
  const box = useRef<HTMLSpanElement>(null);
  const [at, setAt] = useState({ x: 0, y: 0 });
  const fine = useFinePointer();
  const reduced = useReducedMotion();
  const on = fine && !reduced;
  const move = (e: PointerEvent<HTMLSpanElement>) => {
    const r = box.current?.getBoundingClientRect();
    if (!r) return;
    const dx = (e.clientX - (r.left + r.width / 2)) / (r.width / 2);
    const dy = (e.clientY - (r.top + r.height / 2)) / (r.height / 2);
    setAt({ x: Math.max(-1, Math.min(1, dx)) * reach, y: Math.max(-1, Math.min(1, dy)) * reach * 0.6 });
  };
  return (
    <span ref={box} onPointerMove={on ? move : undefined} onPointerLeave={on ? () => setAt({ x: 0, y: 0 }) : undefined}
      style={{ display: "inline-flex", transform: `translate(${at.x}px, ${at.y}px)`, transition: "transform .25s cubic-bezier(.16,1,.3,1)" }}>
      {children}
    </span>
  );
}
