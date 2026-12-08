import { mono, t } from "@/site/theme";
import { Trajectory } from "./TrustViz";

export { Trajectory };

/** "Early access" — Action Trust is live in Aiveth and offered to organizations one by one. */
export function EarlyAccessTag() {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 8, fontFamily: mono, fontSize: 11, letterSpacing: ".08em", color: t.members, background: t.membersSoft, padding: "4px 10px", borderRadius: 999 }}>
      <span style={{ width: 6, height: 6, borderRadius: 999, background: t.members }} />
      EARLY ACCESS
    </span>
  );
}

export const EARLY_ACCESS = "/contact-sales?interest=action-trust";
