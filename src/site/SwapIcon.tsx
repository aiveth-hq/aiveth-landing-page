import type { ReactNode } from "react";

/** Two icons in one place: the old one blurs out while the new one comes into focus (copy → copied,
 *  menu → close), so the eye reads one thing that changed. */
export function SwapIcon({ on, from, to, size = 18 }: { on: boolean; from: ReactNode; to: ReactNode; size?: number }) {
  const svg = (inner: ReactNode) => (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">{inner}</svg>
  );
  return <span className="gc-swap" data-on={on || undefined}><span>{svg(from)}</span><span>{svg(to)}</span></span>;
}
