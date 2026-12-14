import { useState } from "react";
import { SwapIcon } from "@/site/SwapIcon";
import { mono, t } from "@/site/theme";

/* The developer section's code: the SDKs' own first steps, as the docs show them
 * (docs.aiveth.com/sdks/nextjs, /node, /python) — keep them equal when the docs change. */

const SNIPPETS: { key: string; label: string; file: string; code: string }[] = [
  {
    key: "nextjs", label: "Next.js", file: "proxy.ts",
    code: `import { aivethProxy } from '@aiveth/nextjs';

export default aivethProxy({ protect: ['/dashboard'] });

// app/dashboard/page.tsx
import { requireUser } from '@aiveth/nextjs';

export default async function Dashboard() {
  const user = await requireUser('/dashboard');
  return <p>Hello {user.name}</p>;
}`,
  },
  {
    key: "node", label: "Node.js", file: "api.ts",
    code: `import { Aiveth } from '@aiveth/node';

const aiveth = new Aiveth({ baseUrl: 'https://accounts.aiveth.com' });

// a person's token for your own API, checked with Aiveth's public keys
const claims = await aiveth.tokens.verifyAccessToken(bearerToken, {
  audience: 'https://api.yourcompany.com',
});
// claims.sub, claims.org_id, claims.role, claims.permissions`,
  },
  {
    key: "python", label: "Python", file: "api.py",
    code: `from aiveth import Aiveth

aiveth = Aiveth("https://accounts.aiveth.com")

# a person's token for your own API, checked with Aiveth's public keys
claims = aiveth.tokens.verify_access_token(
    bearer_token, audience="https://api.yourcompany.com"
)
# claims["sub"], claims["org_id"], claims["role"], claims["permissions"]`,
  },
];

export default function DevCode() {
  const [i, setI] = useState(0);
  const [copied, setCopied] = useState(false);
  const s = SNIPPETS[i];
  const copy = () => {
    void navigator.clipboard?.writeText(s.code).then(() => { setCopied(true); window.setTimeout(() => setCopied(false), 1600); });
  };
  return (
    <div style={{ borderRadius: 20, background: t.code, color: t.codeText, boxShadow: t.cardShadow, overflow: "hidden", minWidth: 0 }}>
      <div style={{ display: "flex", alignItems: "center", gap: 4, padding: "10px 12px", borderBottom: "1px solid rgba(255,255,255,.08)" }}>
        <div role="tablist" aria-label="Language" style={{ display: "flex", gap: 2 }}>
          {SNIPPETS.map((x, n) => (
            <button key={x.key} type="button" role="tab" aria-selected={n === i} onClick={() => { setI(n); setCopied(false); }}
              style={{ border: 0, borderRadius: 999, padding: "6px 12px", fontSize: 13, fontWeight: 500, background: n === i ? "rgba(255,255,255,.12)" : "transparent", color: n === i ? "#FFFFFF" : t.codeDim }}>
              {x.label}
            </button>
          ))}
        </div>
        <span style={{ marginLeft: "auto", fontFamily: mono, fontSize: 12, color: t.codeDim }}>{s.file}</span>
        <button type="button" onClick={copy} aria-live="polite" className={copied ? "gc-confirmed" : undefined}
          style={{ display: "inline-flex", alignItems: "center", gap: 6, minHeight: 32, marginLeft: 8, border: "1px solid rgba(255,255,255,.14)", borderRadius: 999, padding: "5px 12px", fontSize: 12.5, background: "transparent", color: "#FFFFFF" }}>
          <SwapIcon on={copied} size={14} from={<path d="M9 9h11v11H9zM5 15H4V4h11v1" />} to={<path d="M20 6 9 17l-5-5" />} /> {copied ? "Copied" : "Copy"}
        </button>
      </div>
      <pre tabIndex={0} role="region" aria-label={`${s.label} code`} style={{ margin: 0, padding: "18px 20px 22px", fontFamily: mono, fontSize: 13, lineHeight: 1.75, overflowX: "auto" }}>
        <code>{s.code}</code>
      </pre>
    </div>
  );
}
