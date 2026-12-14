import { useEffect, useMemo, useState } from "react";
import SEOHead from "@/components/SEOHead";
import { GLYPH, GROUPS, STANDARDS, haystack, type Group, type Integration } from "@/lib/integrations";
import { DOCS, salesPage } from "@/lib/links";
import { search } from "@/lib/search";
import { SEO_INTEGRATIONS } from "@/lib/seo";
import SiteLayout from "@/site/SiteLayout";
import { mono, t } from "@/site/theme";
import { Button, Eyebrow, Icon, TRADEMARKS, wrap } from "@/site/ui";

/**
 * Integrations — a directory, not a wall of logos: search, one chip per group, and each group as a
 * list whose rows say what you get and which standard it rides on. The list itself is
 * `lib/integrations.ts` (logo rules in ASSETS.md); a group's address (`#sso`) opens it filtered.
 */

const ALL = "all";
const TOTAL = GROUPS.reduce((n, g) => n + g.items.length, 0);

const CSS = `
.av-int-chips{display:flex;flex-wrap:wrap;gap:8px}
.av-int-chip{height:40px;padding:0 16px;border-radius:999px;border:1px solid ${t.border};background:${t.surface};color:${t.text2};font-size:14px;font-weight:500;display:inline-flex;align-items:center;gap:8px;transition:border-color .2s,color .2s,background .2s}
.av-int-chip:hover{border-color:${t.brandLine};color:${t.text}}
.av-int-chip[aria-pressed="true"]{background:${t.btnBg};border-color:${t.btnBg};color:${t.btnText}}
.av-int-chip:focus-visible,.av-int-search:focus-visible,.av-int-row:focus-visible{outline:2px solid ${t.brand};outline-offset:2px}
.av-int-search{width:100%;height:52px;padding:0 18px 0 48px;border-radius:999px;border:1px solid ${t.border};background:${t.surface};color:${t.text};font:inherit;font-size:16px;box-sizing:border-box;box-shadow:${t.softShadow}}
.av-int-search::placeholder{color:${t.text3}}
.av-int-std{display:grid;grid-template-columns:repeat(4,minmax(0,1fr))}
.av-int-std>div{padding:22px 24px;border-left:1px solid ${t.border}}
.av-int-std>div:first-child{border-left:0}
.av-int-group{display:grid;grid-template-columns:300px minmax(0,1fr);gap:56px;padding:48px 0;border-top:1px solid ${t.border}}
.av-int-group:first-child{border-top:0}
.av-int-side{position:sticky;top:96px;align-self:start}
.av-int-row{position:relative;display:grid;grid-template-columns:104px minmax(0,1fr) auto;align-items:center;gap:20px;padding:16px 14px;margin:0 -14px;border-radius:16px;color:inherit;transition:background .2s}
.av-int-row+.av-int-row::before{content:"";position:absolute;left:14px;right:14px;top:0;height:1px;background:${t.border}}
.av-int-row:hover{background:${t.surface2};opacity:1!important}
.av-int-row:hover::before,.av-int-row:hover+.av-int-row::before{display:none}
.av-int-arrow{color:${t.text3};transition:transform .2s,color .2s}
.av-int-row:hover .av-int-arrow{color:${t.brand};transform:translateX(3px)}
@media (max-width:979px){.av-int-group{grid-template-columns:1fr;gap:20px;padding:36px 0}.av-int-side{position:static}}
@media (max-width:899px){.av-int-std{grid-template-columns:repeat(2,minmax(0,1fr))}.av-int-std>div:nth-child(3){border-left:0}.av-int-std>div:nth-child(n+3){border-top:1px solid ${t.border}}}
@media (max-width:639px){.av-int-chips{gap:6px}.av-int-chip{height:36px;padding:0 12px;font-size:13.5px}.av-int-count{display:none}.av-int-std>div{padding:18px 14px}.av-int-row{grid-template-columns:72px minmax(0,1fr);gap:14px}.av-int-plate{width:72px!important;height:44px!important}.av-int-arrow{display:none}.av-int-end{grid-column:2}.av-int-tags{justify-content:flex-start!important}}
@media (prefers-reduced-motion:reduce){.av-int-row,.av-int-arrow,.av-int-chip{transition:none}.av-int-row:hover .av-int-arrow{transform:none}}
`;

/** A logo unchanged on a white plate (ASSETS.md), else a neutral icon — one size for every row. */
function Plate({ item }: { item: Integration }) {
  const logo = item.logo && !item.button;
  return (
    <div className="av-int-plate" style={{ width: 104, height: 52, borderRadius: 12, display: "flex", alignItems: "center", justifyContent: "center", flex: "none",
      background: logo ? "#FFFFFF" : t.surface2, border: `1px solid ${logo ? "rgba(12,10,9,.08)" : t.border}`, color: t.text2 }}>
      {logo ? (
        <img src={item.logo} alt={item.wordmark ? item.name : ""} loading="lazy" decoding="async"
          style={item.wordmark ? { maxWidth: "76%", maxHeight: 26, width: "auto", height: "auto" } : { height: 28, width: "auto" }} />
      ) : (
        <Icon d={[...GLYPH[item.button ? "login" : item.glyph ?? "globe"]]} />
      )}
    </div>
  );
}

/** Google, Microsoft and Truecaller only ever as a sign-in button, with the words their rules ask for. */
function SignInButton({ item }: { item: Integration }) {
  return (
    <span style={{ display: "inline-flex", alignItems: "center", gap: 10, height: 36, padding: "0 14px 0 12px", borderRadius: 999, background: "#FFFFFF",
      border: "1px solid #DADCE0", color: "#1F1F1F", fontSize: 14, fontWeight: 500, whiteSpace: "nowrap", maxWidth: "100%" }}>
      <img src={item.logo} alt="" width={18} height={18} style={{ width: 18, height: 18, flex: "none" }} />
      {item.button}
    </span>
  );
}

function Tags({ tags }: { tags?: string[] }) {
  if (!tags?.length) return null;
  return (
    <span className="av-int-tags" style={{ display: "flex", flexWrap: "wrap", gap: 6, justifyContent: "flex-end" }}>
      {tags.map((tag) => (
        <span key={tag} style={{ fontFamily: mono, fontSize: 11.5, letterSpacing: ".02em", padding: "3px 8px", borderRadius: 999,
          background: tag === "India" ? t.amberSoft : t.brandSoft, color: tag === "India" ? t.amber : t.brand }}>{tag}</span>
      ))}
    </span>
  );
}

function Row({ group, item }: { group: Group; item: Integration }) {
  return (
    <a className="av-int-row" href={`${DOCS}${item.doc ?? group.doc}`} target="_blank" rel="noopener noreferrer" aria-label={`${item.name}: ${item.what} Read the guide.`}>
      <Plate item={item} />
      <span style={{ display: "grid", gap: 6, minWidth: 0 }}>
        {item.button ? <span><SignInButton item={item} /></span> : <span style={{ fontSize: 16, fontWeight: 600, letterSpacing: "-0.01em", color: t.text }}>{item.name}</span>}
        <span style={{ fontSize: 14.5, lineHeight: 1.5, color: t.text2 }}>{item.what}</span>
      </span>
      <span className="av-int-end" style={{ display: "flex", alignItems: "center", gap: 14 }}>
        <Tags tags={item.tags} />
        <span className="av-int-arrow" aria-hidden="true"><Icon d={["M5 12h14", "M12 5l7 7-7 7"]} /></span>
      </span>
    </a>
  );
}

export default function Integrations() {
  const [chosen, setChosen] = useState(ALL);
  const [query, setQuery] = useState("");

  // A group's own address (#sso) opens it filtered; choosing a chip keeps the address in step.
  useEffect(() => {
    const id = window.location.hash.slice(1);
    if (GROUPS.some((g) => g.id === id)) setChosen(id);
  }, []);
  const choose = (id: string) => {
    setChosen(id);
    window.history.replaceState(null, "", id === ALL ? window.location.pathname : `#${id}`);
  };

  const words = query.trim().toLowerCase();
  const shown = useMemo(() => {
    const open = GROUPS.filter((g) => chosen === ALL || g.id === chosen);
    const hits = new Set(search(open.flatMap((g) => g.items.map((i) => ({ g, i }))), words, ({ g, i }) => [haystack(g, i)]).map(({ i }) => i));
    return open.map((g) => ({ group: g, items: g.items.filter((i) => hits.has(i)) })).filter((s) => s.items.length > 0);
  }, [chosen, words]);
  const count = shown.reduce((n, s) => n + s.items.length, 0);

  return (
    <SiteLayout>
      <SEOHead seo={SEO_INTEGRATIONS} path="/integrations" />
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <section style={{ borderBottom: `1px solid ${t.border}` }}>
        <div style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 88px)", paddingBottom: "clamp(32px, 4vw, 48px)" }}>
          <div style={{ maxWidth: 1000 }}>
            <Eyebrow>Integrations</Eyebrow>
            <h1 style={{ margin: "12px 0 0", fontSize: "clamp(34px, 4.4vw, 60px)", lineHeight: 1.05, fontWeight: 500, letterSpacing: "-0.04em" }}>
              Works with what{" "}
              <span style={{ backgroundImage: t.grad, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}>you already use.</span>
            </h1>
            <p style={{ margin: "18px 0 0", maxWidth: 720, fontSize: "clamp(16px, 1.25vw, 18px)", lineHeight: 1.6, color: t.text2 }}>
              Identity providers, sign-in methods, security tools and your stack — {TOTAL} integrations on open standards, each with its own guide.
            </p>
          </div>
          <div style={{ marginTop: 32, display: "grid", gap: 16 }}>
            <label style={{ position: "relative", display: "block", maxWidth: 720 }}>
              <span style={{ position: "absolute", width: 1, height: 1, overflow: "hidden", clip: "rect(0 0 0 0)" }}>Search integrations</span>
              <span style={{ position: "absolute", left: 18, top: 15, color: t.text3, pointerEvents: "none" }}><Icon d={[...GLYPH.search]} /></span>
              <input className="av-int-search" type="search" placeholder="Search — Okta, SCIM, passkeys, Python…" value={query}
                onChange={(e) => setQuery(e.target.value)} autoComplete="off" spellCheck={false} />
            </label>
            <div className="av-int-chips" role="group" aria-label="Show a group">
              <button type="button" className="av-int-chip" aria-pressed={chosen === ALL} onClick={() => choose(ALL)}>All</button>
              {GROUPS.map((g) => (
                <button key={g.id} type="button" className="av-int-chip" aria-pressed={chosen === g.id} onClick={() => choose(g.id)}>
                  {g.chip}<span className="av-int-count" style={{ fontFamily: mono, fontSize: 12, opacity: 0.7 }}>{g.items.length}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section style={{ borderBottom: `1px solid ${t.border}`, background: t.surface }}>
        <div style={wrap}>
          <div className="av-int-std" aria-label="Open standards">
            {STANDARDS.map((s) => (
              <div key={s.name} style={{ display: "flex", gap: 14, alignItems: "flex-start" }}>
                <span style={{ color: t.brand, marginTop: 2 }}><Icon d={[...GLYPH[s.glyph]]} /></span>
                <span style={{ display: "grid", gap: 2 }}>
                  <strong style={{ fontSize: 15, fontWeight: 600 }}>{s.name}</strong>
                  <span style={{ fontSize: 14, color: t.text2 }}>{s.what}</span>
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section style={{ borderBottom: `1px solid ${t.border}` }}>
        <div style={{ ...wrap, paddingTop: 8, paddingBottom: "clamp(40px, 5vw, 72px)" }}>
          <p aria-live="polite" style={{ margin: "24px 0 0", fontSize: 14, color: t.text3 }}>
            {words ? `${count} ${count === 1 ? "match" : "matches"} for “${query.trim()}”` : `${count} integrations`}
          </p>
          {shown.length === 0 ? (
            <div style={{ padding: "56px 0 24px", maxWidth: 620 }}>
              <h2 style={{ margin: 0, fontSize: 24, fontWeight: 500, letterSpacing: "-0.02em" }}>Nothing here by that name yet.</h2>
              <p style={{ margin: "10px 0 0", fontSize: 16, color: t.text2 }}>
                Any identity provider that speaks OpenID Connect or SAML 2.0 works today. Tell us what you use and we will tell you how it fits.
              </p>
              <div style={{ marginTop: 20, display: "flex", gap: 12, flexWrap: "wrap" }}>
                <Button href={salesPage()}>Talk to sales</Button>
                <Button href={`${DOCS}/sign-in/single-sign-on`} kind="quiet">Single sign-on guide</Button>
              </div>
            </div>
          ) : (
            <div>
              {shown.map(({ group, items }) => (
                <div key={group.id} id={group.id} className="av-int-group">
                  <div className="av-int-side">
                    <h2 style={{ margin: 0, fontSize: 24, fontWeight: 500, letterSpacing: "-0.025em", lineHeight: 1.2 }}>{group.title}</h2>
                    <p style={{ margin: "10px 0 0", fontSize: 15, lineHeight: 1.6, color: t.text2 }}>{group.lead}</p>
                    <a href={`${DOCS}${group.doc}`} target="_blank" rel="noopener noreferrer"
                      style={{ display: "inline-flex", marginTop: 14, fontSize: 14, fontWeight: 500, color: t.brand }}>Read the guide →</a>
                  </div>
                  <div>{items.map((i) => <Row key={`${group.id}-${i.name}`} group={group} item={i} />)}</div>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      <section>
        <div style={{ ...wrap, paddingTop: "clamp(48px, 6vw, 80px)", paddingBottom: "clamp(48px, 6vw, 80px)", display: "flex", gap: 32, justifyContent: "space-between", alignItems: "flex-end", flexWrap: "wrap" }}>
          <div style={{ maxWidth: 640 }}>
            <h2 style={{ margin: 0, fontSize: "clamp(26px, 3vw, 36px)", fontWeight: 500, letterSpacing: "-0.03em", lineHeight: 1.15 }}>Don't see yours?</h2>
            <p style={{ margin: "12px 0 0", fontSize: 16, lineHeight: 1.6, color: t.text2 }}>
              If it speaks OpenID Connect, SAML 2.0 or SCIM 2.0, it already works. For anything else, tell us what you run.
            </p>
          </div>
          <div style={{ display: "flex", gap: 12, flexWrap: "wrap" }}>
            <Button href={salesPage()}>Talk to sales</Button>
            <Button href={DOCS} kind="quiet">All documentation</Button>
          </div>
        </div>
        <div style={{ ...wrap, paddingBottom: 40 }}>
          <p style={{ margin: 0, fontSize: 13, color: t.text3 }}>{TRADEMARKS}</p>
        </div>
      </section>
    </SiteLayout>
  );
}
