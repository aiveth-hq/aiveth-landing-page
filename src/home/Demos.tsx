import type React from "react";
import { mono, t } from "@/site/theme";

/* The four drawings on the hero stage — what an organization and its people see in Aiveth.
 * Drawings, not screenshots; every number in them is sample data and says so. */

export function SampleTag() {
  return <span style={{ fontFamily: mono, fontSize: 10, letterSpacing: ".1em", color: t.text3, border: `1px solid ${t.glassLine}`, borderRadius: 999, padding: "2px 8px" }}>SAMPLE DATA</span>;
}

const panel: React.CSSProperties = {
  position: "relative", width: "100%", maxWidth: 420, margin: "0 auto", borderRadius: 20, border: `1px solid ${t.border}`,
  background: t.surface, boxShadow: t.cardShadow, padding: 24, textAlign: "left",
};

function Field({ label, value }: { label: string; value: string }) {
  return (
    <div>
      <div style={{ fontSize: 12.5, fontWeight: 500, color: t.text2, marginBottom: 6 }}>{label}</div>
      <div style={{ height: 42, borderRadius: 10, border: `1px solid ${t.border}`, background: t.surface, display: "flex", alignItems: "center", padding: "0 12px", fontSize: 14 }}>{value}</div>
    </div>
  );
}

/** A sign-in button with its owner's official logo (ASSETS.md) and the words its rules ask for. */
function Provider({ name, children }: { name: string; children: React.ReactNode }) {
  return (
    <div style={{ height: 40, borderRadius: 10, border: `1px solid ${t.border}`, background: t.surface, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 13.5, fontWeight: 500 }}>
      {children}
      {name}
    </div>
  );
}

export function SignInDemo() {
  return (
    <div style={panel}>
      <div style={{ display: "flex", alignItems: "center", justifyContent: "center", gap: 10, fontWeight: 600, fontSize: 17 }}>
        <span style={{ width: 28, height: 28, borderRadius: 8, background: t.text, color: t.bg, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 15, fontWeight: 700 }}>A</span> Acme Health
      </div>
      <div style={{ textAlign: "center", marginTop: 12, fontSize: 19, fontWeight: 600, letterSpacing: "-0.02em" }}>Sign in</div>
      <div style={{ display: "grid", gap: 11, marginTop: 16 }}>
        <Field label="Email" value="asha@acmehealth.in" />
        <div style={{ height: 44, borderRadius: 999, background: t.btnBg, color: t.btnText, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14.5, fontWeight: 500 }}>Continue</div>
        <div style={{ display: "flex", alignItems: "center", gap: 10, fontSize: 12, color: t.text3 }}>
          <span style={{ flex: 1, height: 1, background: t.border }} />or<span style={{ flex: 1, height: 1, background: t.border }} />
        </div>
        <div style={{ height: 40, borderRadius: 10, border: `1px solid ${t.brandLine}`, background: t.brandSoft, color: t.brand, display: "flex", alignItems: "center", justifyContent: "center", gap: 8, fontSize: 13.5, fontWeight: 600 }}>
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><circle cx="8" cy="9" r="4" /><path d="M2 21a6 6 0 0 1 12 0M15 12l5-5M18 9l2 2" /></svg>
          Sign in with a passkey
        </div>
        <Provider name="Continue with Google"><img src="/logos/google.png" alt="" width={16} height={16} /></Provider>
        <Provider name="Continue with Microsoft"><img src="/logos/microsoft.svg" alt="" width={15} height={15} /></Provider>
      </div>
      <div style={{ marginTop: 16, textAlign: "center", fontFamily: mono, fontSize: 10.5, letterSpacing: ".1em", color: t.text3 }}>SECURED BY AIVETH</div>
    </div>
  );
}

const CHECKS: [boolean, string, string][] = [
  [true, "Passkeys on", ""],
  [true, "Breached passwords refused", ""],
  [false, "Two-step for every admin", "2 admins without it"],
  [true, "Bot check on sign-up", ""],
];

export function ConsoleDemo() {
  return (
    <div style={panel}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".1em", color: t.brand }}>SECURITY CHECK</span>
        <SampleTag />
      </div>
      <div style={{ display: "flex", alignItems: "center", gap: 18, marginTop: 14 }}>
        <div style={{ width: 72, height: 72, borderRadius: 999, background: `conic-gradient(${t.brand} 0 82%, ${t.track} 82% 100%)`, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <div style={{ width: 58, height: 58, borderRadius: 999, background: t.surface, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 26, fontWeight: 500, letterSpacing: "-0.03em" }}>B</div>
        </div>
        <div>
          <div style={{ fontSize: 22, fontWeight: 600, letterSpacing: "-0.02em" }}>82 out of 100</div>
          <div style={{ fontSize: 14, color: t.text2 }}>One change to an A.</div>
        </div>
      </div>
      <div style={{ display: "grid", gap: 8, marginTop: 18 }}>
        {CHECKS.map(([ok, title, note]) => (
          <div key={title} style={{ display: "flex", alignItems: "center", gap: 10, padding: "10px 12px", borderRadius: 12, background: ok ? t.surface2 : t.amberSoft, fontSize: 14 }}>
            <span aria-hidden="true" style={{ color: ok ? t.green : t.amber, fontWeight: 700 }}>{ok ? "✓" : "!"}</span>
            <span style={{ flex: 1 }}>{title}</span>
            {note && <span style={{ fontSize: 12.5, color: t.amber, fontWeight: 500 }}>{note}</span>}
          </div>
        ))}
      </div>
      <div style={{ marginTop: 14, height: 40, borderRadius: 999, background: t.btnBg, color: t.btnText, display: "flex", alignItems: "center", justifyContent: "center", fontSize: 14, fontWeight: 500 }}>Require two-step for admins</div>
    </div>
  );
}

export function AgentDemo() {
  return (
    <div style={panel}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".1em", color: t.members }}>AN AI AGENT ASKS</span>
        <SampleTag />
      </div>
      <div style={{ display: "flex", gap: 12, alignItems: "center", marginTop: 14 }}>
        <span style={{ width: 40, height: 40, borderRadius: 12, background: t.membersSoft, color: t.members, display: "flex", alignItems: "center", justifyContent: "center" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M12 8V4H8" /><path d="M4 8h16v12H4z" /><path d="M2 14h2M20 14h2M15 13v2M9 13v2" /></svg>
        </span>
        <div>
          <div style={{ fontWeight: 600 }}>Support agent</div>
          <div style={{ fontSize: 13, color: t.text2 }}>acting for Asha Rao</div>
        </div>
      </div>
      <div style={{ marginTop: 16, padding: 16, borderRadius: 14, background: t.surface2 }}>
        <div style={{ fontSize: 13, color: t.text2 }}>Wants to</div>
        <div style={{ marginTop: 4, fontSize: 17, fontWeight: 600, letterSpacing: "-0.01em" }}>Refund order A-1042 · ₹4,200</div>
        <div style={{ marginTop: 10, display: "flex", gap: 6, flexWrap: "wrap" }}>
          {["refunds:write", "within business hours", "10 a day"].map((x) => (
            <span key={x} style={{ fontFamily: mono, fontSize: 11, padding: "3px 8px", borderRadius: 999, border: `1px solid ${t.border}`, color: t.text2 }}>{x}</span>
          ))}
        </div>
      </div>
      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: 10, marginTop: 16 }}>
        <div style={{ height: 42, borderRadius: 999, border: `1px solid ${t.border}`, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 14 }}>Deny</div>
        <div style={{ height: 42, borderRadius: 999, background: t.btnBg, color: t.btnText, display: "flex", alignItems: "center", justifyContent: "center", fontWeight: 500, fontSize: 14 }}>Approve</div>
      </div>
      <div style={{ marginTop: 12, fontSize: 12.5, color: t.text3, textAlign: "center" }}>Nothing happens until Asha approves. The agent's token lasts 10 minutes.</div>
    </div>
  );
}

const EVENTS: [string, string, string, string][] = [
  ["sign_in", "Asha Rao · passkey · Bengaluru", "10:42:07", "green"],
  ["new_device_proved", "Rohan Mehta · code from email · Chrome", "10:39:51", "amber"],
  ["agent_approval_given", "Support agent · refund A-1042", "10:37:12", "members"],
  ["consent_given", "Priya Nair · analytics, 365 days", "10:31:40", "brand"],
  ["impossible_travel", "Vikram Shah · Mumbai, then Frankfurt", "10:28:03", "danger"],
];

export function LogDemo() {
  const dot: Record<string, string> = { green: t.green, amber: t.amber, members: t.members, brand: t.brand, danger: t.danger };
  return (
    <div style={panel}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
        <span style={{ fontFamily: mono, fontSize: 11, letterSpacing: ".1em", color: t.amber }}>ACTIVITY LOG</span>
        <SampleTag />
      </div>
      <div style={{ marginTop: 10 }}>
        {EVENTS.map(([event, detail, time, tone]) => (
          <div key={event} style={{ display: "grid", gridTemplateColumns: "10px minmax(0,1fr) auto", gap: 10, alignItems: "center", padding: "11px 0", borderBottom: `1px solid ${t.border}` }}>
            <span style={{ width: 8, height: 8, borderRadius: 999, background: dot[tone] }} />
            <span style={{ minWidth: 0 }}>
              <span style={{ display: "block", fontFamily: mono, fontSize: 12.5 }}>{event}</span>
              <span style={{ display: "block", fontSize: 13, color: t.text2, overflow: "hidden", textOverflow: "ellipsis", whiteSpace: "nowrap" }}>{detail}</span>
            </span>
            <span style={{ fontFamily: mono, fontSize: 12, color: t.text3, fontVariantNumeric: "tabular-nums" }}>{time}</span>
          </div>
        ))}
      </div>
      <div style={{ marginTop: 12, fontFamily: mono, fontSize: 10.5, letterSpacing: ".1em", color: t.amber }}>SHA-256 CHAINED · KEPT ONE YEAR IN INDIA</div>
    </div>
  );
}
