import { flushSync } from "react-dom";

/** Light and dark change places through a growing circle that starts at the button (View Transitions).
 *  Where the browser has none, or the visitor asked for less motion, it simply changes. */
export function reveal(from: Element, change: () => void): void {
  const doc = document as Document & { startViewTransition?: (update: () => void) => { ready: Promise<void>; finished: Promise<void> } };
  if (!doc.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) { change(); return; }
  const r = from.getBoundingClientRect();
  const [x, y] = [r.left + r.width / 2, r.top + r.height / 2];
  const far = Math.hypot(Math.max(x, window.innerWidth - x), Math.max(y, window.innerHeight - y));
  const root = document.documentElement;
  root.classList.add("theme-changing"); // the colours change at once: the circle is the motion
  const turn = doc.startViewTransition(() => flushSync(change));
  void turn.finished.catch(() => undefined).then(() => root.classList.remove("theme-changing"));
  void turn.ready.then(() => {
    root.animate(
      { clipPath: [`circle(0 at ${x}px ${y}px)`, `circle(${far}px at ${x}px ${y}px)`] },
      { duration: 450, easing: "cubic-bezier(.16, 1, .3, 1)", pseudoElement: "::view-transition-new(root)" },
    );
  }).catch(() => undefined);
}
