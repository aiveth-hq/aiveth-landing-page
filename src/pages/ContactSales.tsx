import { useEffect, useRef, useState, type CSSProperties, type FormEvent, type ReactNode, type SelectHTMLAttributes } from "react";
import { useSearchParams } from "react-router-dom";
import SEOHead from "@/components/SEOHead";
import { CONTACT_EMAIL, SALES_API, TURNSTILE_SITE_KEY } from "@/lib/links";
import { SEO_CONTACT_SALES } from "@/lib/seo";
import SiteLayout from "@/site/SiteLayout";
import { t } from "@/site/theme";
import { Check, Heading, wrap } from "@/site/ui";
import { GridStyle } from "@/home/Sections";

/** The keys Aiveth accepts (`plan_choice.SIZES`, `plans.PLANS` in the product). */
const SIZES: [string, string][] = [["one", "Just me"], ["small", "2 to 50"], ["medium", "51 to 500"], ["large", "More than 500"]];
/** What a link can ask about besides a plan (`?interest=`): it starts the message for the visitor. */
const INTERESTS: Record<string, string> = {
  "action-trust": "We'd like early access to Action Trust. Our risky actions are: ",
};
const PLANS: [string, string][] = [["", "Not sure yet"], ["pro", "Pro"], ["business", "Business"], ["enterprise", "Enterprise"]];
const NEXT = [
  "A person at Aiveth reads every request and replies within one working day.",
  "We reply by email to agree what you need and the price, in writing.",
  "Free stays free: you can start now and move to a paid plan later.",
];

declare global {
  interface Window {
    turnstile?: { render: (el: HTMLElement, opts: Record<string, unknown>) => string; reset: (id?: string) => void };
  }
}

/** Cloudflare Turnstile, loaded only on this page; `onToken` gets each fresh token. */
function useTurnstile(onToken: (token: string) => void) {
  const box = useRef<HTMLDivElement>(null);
  const widget = useRef<string | null>(null);
  useEffect(() => {
    const draw = () => {
      if (!box.current || !window.turnstile || widget.current) return;
      widget.current = window.turnstile.render(box.current, {
        sitekey: TURNSTILE_SITE_KEY, action: "sales", callback: onToken, "expired-callback": () => onToken(""),
      });
    };
    if (window.turnstile) { draw(); return; }
    const script = document.createElement("script");
    script.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    script.async = true;
    script.onload = draw;
    document.head.appendChild(script);
  }, [onToken]);
  return { box, reset: () => { if (widget.current) window.turnstile?.reset(widget.current); } };
}

type Checked = "name" | "email" | "organization" | "size";
const EMAIL = /^[^\s@<>]+@[^\s@<>]+\.[^\s@<>]+$/;
/** What is wrong with a field, in a sentence, or "". */
function wrongWith(key: Checked, value: string): string {
  const v = value.trim();
  if (key === "email") return EMAIL.test(v) ? "" : v ? "An email address, like name@yourcompany.com." : "We need an email address to reply to.";
  if (v) return "";
  return { name: "Please tell us your name.", organization: "Please tell us your organization's name.", size: "Choose the closest one." }[key];
}
/** Mailboxes that say nothing of where a person works. */
const PERSONAL = /^(gmail|googlemail|yahoo|outlook|hotmail|live|msn|icloud|me|mac|aol|proton|protonmail|pm|zoho|zohomail|rediffmail|gmx|mail|yandex|fastmail|tutanota|hey)$/;
/** A first guess at the organization from a work address ("asha@acme-labs.in" → "Acme Labs"); the
 *  visitor changes it as they like. */
export function organizationOf(email: string): string {
  if (!EMAIL.test(email.trim())) return "";
  const parts = email.trim().split("@")[1].toLowerCase().split(".");
  const second = parts.length > 2 && /^(co|com|org|net|gov|ac|edu|gen|ind|firm)$/.test(parts[parts.length - 2]);
  const own = parts[parts.length - (second ? 3 : 2)] ?? "";
  return PERSONAL.test(own) ? "" : own.split("-").filter(Boolean).map((w) => w[0].toUpperCase() + w.slice(1)).join(" ");
}

const field: CSSProperties = { display: "grid", alignContent: "start", gap: 6, fontSize: 14, fontWeight: 500 };
const input: CSSProperties = {
  width: "100%", minHeight: 44, padding: "10px 14px", borderRadius: 12, border: `1px solid ${t.border}`,
  background: t.bg, color: t.text, fontSize: 16, fontFamily: "inherit", fontWeight: 400, boxSizing: "border-box",
};

/** A native select without the browser's own arrow (it sat on the edge): our chevron, room for it. */
function Select({ value, onChange, required, more, children }: { more?: SelectHTMLAttributes<HTMLSelectElement>; value: string; onChange: (e: { target: { value: string } }) => void; required?: boolean; children: ReactNode }) {
  return (
    <span style={{ position: "relative", display: "block" }}>
      <select {...more} style={{ ...input, ...more?.style, appearance: "none", WebkitAppearance: "none", MozAppearance: "none", paddingRight: 44, cursor: "pointer", color: value ? t.text : t.text3 }}
        required={required} value={value} onChange={onChange}>
        {children}
      </select>
      <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={t.text2} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"
        style={{ position: "absolute", right: 16, top: "50%", transform: "translateY(-50%)", pointerEvents: "none" }}>
        <path d="M6 9l6 6 6-6" />
      </svg>
    </span>
  );
}

export default function ContactSales() {
  const [params] = useSearchParams();
  const fromPlan = PLANS.some(([k]) => k && k === params.get("plan")) ? params.get("plan") ?? "" : "";
  const fromInterest = INTERESTS[params.get("interest") ?? ""] ?? "";
  const [form, setForm] = useState({ name: "", email: "", organization: "", size: "", plan: fromPlan, message: fromInterest, website: "" });
  const [token, setToken] = useState("");
  const [state, setState] = useState<{ kind: "idle" | "sending" | "done" | "failed"; line?: string }>({ kind: "idle" });
  const onToken = useRef((v: string) => setToken(v)).current;
  const bot = useTurnstile(onToken);
  const set = (k: keyof typeof form) => (e: { target: { value: string } }) => setForm((f) => ({ ...f, [k]: e.target.value }));

  // A mistake is said when a field is left, never while it is typed; its words go the moment it is right.
  const [left, setLeft] = useState<Partial<Record<Checked, boolean>>>({});
  const wrong = (k: Checked) => (left[k] ? wrongWith(k, form[k]) : "");
  const guess = useRef("");
  const leave = (k: Checked) => () => {
    if (form[k].trim()) setLeft((l) => ({ ...l, [k]: true }));
    if (k === "email") {
      // the guess follows a corrected address, and never replaces what the visitor wrote
      const last = guess.current;
      guess.current = organizationOf(form.email);
      setForm((f) => (!f.organization.trim() || f.organization === last ? { ...f, organization: guess.current } : f));
    }
  };
  const said = (k: Checked) => wrong(k) && <span id={`cs-${k}-wrong`} role="alert" style={{ fontSize: 13, fontWeight: 400, color: t.danger }}>{wrong(k)}</span>;
  const checked = (k: Checked) => ({ id: `cs-${k}`, "aria-invalid": wrong(k) ? true : undefined, "aria-describedby": wrong(k) ? `cs-${k}-wrong` : undefined, onBlur: leave(k),
    style: { ...input, ...(wrong(k) ? { borderColor: t.danger } : {}) } });

  const send = async (e: FormEvent) => {
    e.preventDefault();
    const first = (["name", "email", "organization", "size"] as Checked[]).find((k) => wrongWith(k, form[k]));
    if (first) {
      setLeft({ name: true, email: true, organization: true, size: true });
      document.getElementById(`cs-${first}`)?.focus();
      return;
    }
    setState({ kind: "sending" });
    try {
      const res = await fetch(SALES_API, {
        method: "POST", headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...form, plan: form.plan || null, token }),
      });
      const body = await res.json().catch(() => ({}));
      if (res.ok) { setState({ kind: "done", line: body.said }); return; }
      const line = typeof body.detail === "string" ? body.detail : "Check the fields and try again.";
      setState({ kind: "failed", line });
      bot.reset();
    } catch {
      setState({ kind: "failed", line: `We couldn't send that. Write to ${CONTACT_EMAIL} instead.` });
    }
  };

  return (
    <SiteLayout>
      <SEOHead seo={SEO_CONTACT_SALES} path="/contact-sales" />
      <GridStyle />
      <section style={{ borderBottom: `1px solid ${t.border}` }}>
        <div className="av-split" style={{ ...wrap, alignItems: "start", paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(48px, 6vw, 88px)" }}>
          <div>
            <Heading eyebrow="Talk to sales" title="Tell us what your organization needs." lead="Pro, Business and Enterprise are agreed with you: the features, the people and the price. A few lines are enough to start." />
            <ul style={{ listStyle: "none", padding: 0, margin: "28px 0 0", display: "grid", gap: 12 }}>
              {NEXT.map((line) => <li key={line} style={{ display: "flex", gap: 10, fontSize: 15, color: t.text2 }}><Check />{line}</li>)}
            </ul>
            <p style={{ marginTop: 28, fontSize: 14, color: t.text3 }}>Prefer email? Write to <a href={`mailto:${CONTACT_EMAIL}`} style={{ color: t.brand, fontWeight: 500 }}>{CONTACT_EMAIL}</a>.</p>
          </div>
          <div style={{ borderRadius: 24, border: `1px solid ${t.border}`, background: t.surface, padding: "clamp(20px, 3vw, 32px)", boxShadow: t.softShadow }}>
            {state.kind === "done" ? (
              <div role="status" className="gc-confirmed" style={{ display: "grid", gap: 10 }}>
                <span style={{ width: 44, height: 44, borderRadius: 999, display: "grid", placeItems: "center", background: t.greenSoft }}><Check color={t.green} /></span>
                <div style={{ fontSize: 22, fontWeight: 600 }}>Request sent</div>
                <p style={{ margin: 0, color: t.text2 }}>{state.line}</p>
              </div>
            ) : (
              <form onSubmit={send} noValidate style={{ display: "grid", gap: 16 }}>
                <div style={field}><label style={field}>Your name<input {...checked("name")} required maxLength={120} autoComplete="name" value={form.name} onChange={set("name")} /></label>{said("name")}</div>
                <div style={field}><label style={field}>Work email<input {...checked("email")} required type="email" inputMode="email" maxLength={254} autoComplete="email" value={form.email} onChange={set("email")} /></label>{said("email")}</div>
                <div style={field}><label style={field}>Organization<input {...checked("organization")} required maxLength={160} autoComplete="organization" value={form.organization} onChange={set("organization")} /></label>{said("organization")}</div>
                <div style={{ display: "grid", gap: 20, gridTemplateColumns: "repeat(auto-fit, minmax(200px, 1fr))" }}>
                  <div style={field}><label style={field}>People in your organization
                    <Select required value={form.size} onChange={set("size")} more={checked("size")}>
                      <option value="" disabled>Choose…</option>
                      {SIZES.map(([k, label]) => <option key={k} value={k}>{label}</option>)}
                    </Select></label>{said("size")}</div>
                  <label style={field}>Plan
                    <Select value={form.plan || "none"} onChange={(e) => setForm((f) => ({ ...f, plan: e.target.value === "none" ? "" : e.target.value }))}>
                      {PLANS.map(([k, label]) => <option key={k || "none"} value={k || "none"}>{label}</option>)}
                    </Select>
                  </label>
                </div>
                <label style={field}><span>What do you need? <span style={{ fontWeight: 400, color: t.text3 }}>(optional)</span></span>
                  <textarea style={{ ...input, minHeight: 110, resize: "vertical" }} maxLength={2000} value={form.message} onChange={set("message")} />
                </label>
                {/* A field people never see: a bot that fills it is dropped. */}
                <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" value={form.website} onChange={set("website")}
                  style={{ position: "absolute", left: "-10000px", width: 1, height: 1, opacity: 0 }} />
                <div ref={bot.box} />
                {state.kind === "failed" && <p role="alert" style={{ margin: 0, padding: "10px 14px", borderRadius: 12, background: t.amberSoft, color: t.amber, fontSize: 14 }}>{state.line}</p>}
                <button type="submit" disabled={state.kind === "sending"} style={{ minHeight: 52, borderRadius: 999, border: "none", background: t.btnBg, color: t.btnText, fontSize: 16, fontWeight: 500, opacity: state.kind === "sending" ? 0.7 : 1 }}>
                  {state.kind === "sending" ? "Sending…" : "Send request"}
                </button>
                <p style={{ margin: 0, fontSize: 13, color: t.text3 }}>We use what you send only to reply to you. It is kept in India for up to a year. See our <a href="/privacy" style={{ color: t.text2, textDecoration: "underline" }}>privacy policy</a>.</p>
              </form>
            )}
          </div>
        </div>
      </section>
    </SiteLayout>
  );
}
