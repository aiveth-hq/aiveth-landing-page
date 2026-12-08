import { useEffect, useState, type RefObject } from "react";

/** The visitor asked for less motion (the OS setting). False while prerendering. */
export function useReducedMotion(): boolean {
  const [reduced, setReduced] = useState(false);
  useEffect(() => {
    const q = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => setReduced(q.matches);
    sync();
    q.addEventListener("change", sync);
    return () => q.removeEventListener("change", sync);
  }, []);
  return reduced;
}

/** A pointer that hovers (a mouse or a pen) — touch screens get the still version. */
export function useFinePointer(): boolean {
  const [fine, setFine] = useState(false);
  useEffect(() => { setFine(window.matchMedia("(hover: hover) and (pointer: fine)").matches); }, []);
  return fine;
}

/** The element is on screen — effects pause off screen so a long page stays light. */
export function useVisible(ref: RefObject<Element>): boolean {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof IntersectionObserver === "undefined") { setVisible(true); return undefined; }
    const seen = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { rootMargin: "120px" });
    seen.observe(el);
    return () => seen.disconnect();
  }, [ref]);
  return visible;
}
