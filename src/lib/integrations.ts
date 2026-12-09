/**
 * What Aiveth works with — every line as the docs state it (each `doc` is the guide that says so).
 *
 * Logos follow ASSETS.md: a logo only where its owner's rules allow it on a page like this, shown
 * unchanged on a white plate. Google, Microsoft and Truecaller appear only as sign-in buttons with
 * the words their rules ask for (`button`). Every other name is plain text beside a neutral icon —
 * never a drawn look-alike of someone's mark.
 */

/** Stroke icons (Lucide/Feather shapes, 24-grid) for names shown without a logo. */
export const GLYPH = {
  building: ["M3 21h18", "M5 21V7l7-4 7 4v14", "M9 10h.01", "M15 10h.01", "M9 14h.01", "M15 14h.01"],
  globe: ["M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0z", "M2 12h20", "M12 2a15.3 15.3 0 0 1 4 10 15.3 15.3 0 0 1-4 10 15.3 15.3 0 0 1-4-10 15.3 15.3 0 0 1 4-10z"],
  key: ["M21 2l-2 2m-7.61 7.61a5.5 5.5 0 1 1-7.778 7.778 5.5 5.5 0 0 1 7.777-7.777zm0 0L15.5 7.5m0 0l3 3L22 7l-3-3m-3.5 3.5L19 4"],
  mail: ["M4 4h16a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M22 6l-10 7L2 6"],
  phone: ["M7 2h10a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2z", "M12 18h.01"],
  plus: ["M22 12A10 10 0 1 1 2 12a10 10 0 0 1 20 0z", "M12 8v8", "M8 12h8"],
  shield: ["M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z", "M9 12l2 2 4-4"],
  pulse: ["M22 12h-4l-3 9L9 3l-3 9H2"],
  bucket: ["M21 5c0 1.66-4 3-9 3S3 6.66 3 5s4-3 9-3 9 1.34 9 3z", "M21 12c0 1.66-4 3-9 3s-9-1.34-9-3", "M3 5v14c0 1.66 4 3 9 3s9-1.34 9-3V5"],
  bell: ["M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9", "M13.73 21a2 2 0 0 1-3.46 0"],
  send: ["M22 2L11 13", "M22 2l-7 20-4-9-9-4 20-7z"],
  terminal: ["M4 17l6-6-6-6", "M12 19h8"],
  code: ["M16 18l6-6-6-6", "M8 6l-6 6 6 6"],
  chip: ["M6 4h12a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2z", "M9 9h6v6H9z", "M9 1v3", "M15 1v3", "M9 20v3", "M15 20v3", "M20 9h3", "M20 14h3", "M1 9h3", "M1 14h3"],
  upload: ["M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4", "M17 8l-5-5-5 5", "M12 3v12"],
  lock: ["M5 11h14a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2z", "M7 11V7a5 5 0 0 1 10 0v4"],
  sync: ["M23 4v6h-6", "M1 20v-6h6", "M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15"],
  search: ["M21 21l-4.35-4.35", "M19 11a8 8 0 1 1-16 0 8 8 0 0 1 16 0z"],
  login: ["M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4", "M10 17l5-5-5-5", "M15 12H3"],
} as const;

export type Glyph = keyof typeof GLYPH;

export interface Integration {
  name: string;
  /** What you get, in one line. */
  what: string;
  /** Standards and notes shown as small tags. */
  tags?: string[];
  /** A logo file under /public/logos (ASSETS.md), shown unchanged on a white plate. */
  logo?: string;
  /** The logo is a wordmark: it already says the name. */
  wordmark?: boolean;
  /** Shown only as a sign-in button with these words (the brand's own rule). */
  button?: string;
  glyph?: Glyph;
  /** A guide page of its own (else the group's). */
  doc?: string;
}

export interface Group {
  id: string;
  title: string;
  /** The short label on the filter chip. */
  chip: string;
  lead: string;
  doc: string;
  items: Integration[];
}

export const GROUPS: Group[] = [
  {
    id: "sso", title: "Single sign-on and user sync", chip: "Single sign-on", doc: "/sign-in/single-sign-on",
    lead: "Your customers bring their own identity provider. People added or removed there are added or removed in Aiveth.",
    items: [
      { name: "Okta", logo: "/logos/okta-wordmark.png", wordmark: true, what: "Sign in with Okta, and keep people in step from Okta's directory.", tags: ["SAML", "OIDC", "SCIM"] },
      { name: "Microsoft Entra ID", glyph: "building", what: "Sign in with Entra ID, and keep people in step from its directory.", tags: ["SAML", "OIDC", "SCIM"] },
      { name: "Google Workspace", glyph: "building", what: "Sign in with your organization's Google Workspace accounts.", tags: ["SAML", "OIDC"] },
      { name: "JumpCloud", glyph: "building", what: "Single sign-on, and people added and removed from JumpCloud.", tags: ["SAML", "OIDC", "SCIM"] },
      { name: "OneLogin", glyph: "building", what: "Single sign-on, and people added and removed from OneLogin.", tags: ["SAML", "OIDC", "SCIM"] },
      { name: "Any OpenID Connect or SAML 2.0 provider", glyph: "globe", what: "If it speaks the standard, it works — no plugin to wait for.", tags: ["SAML", "OIDC"] },
    ],
  },
  {
    id: "sign-in", title: "Ways people sign in", chip: "Sign-in methods", doc: "/sign-in/methods",
    lead: "Turn each one on from the console. Two-step and your network rules still apply.",
    items: [
      { name: "Passkeys", glyph: "key", what: "Fingerprint, face or screen lock — no password to steal.", tags: ["WebAuthn"], doc: "/sign-in/passkeys" },
      { name: "Email code and email link", glyph: "mail", what: "An 8-digit code to the person's email, with an optional Sign in button in the same email." },
      { name: "Phone code by WhatsApp or SMS", glyph: "phone", what: "A code by WhatsApp first, by SMS if the person asks.", tags: ["India"], doc: "/sign-in/phone" },
      { name: "Truecaller", button: "Continue with Truecaller", logo: "/logos/truecaller.png", what: "On Android, the person approves the sign-in in the Truecaller app.", tags: ["India"], doc: "/sign-in/phone" },
      { name: "Google", button: "Sign in with Google", logo: "/logos/google.png", what: "Aiveth's Google app or your own — and with your own, Google One Tap on your sites.", doc: "/sign-in/social" },
      { name: "Microsoft", button: "Sign in with Microsoft", logo: "/logos/microsoft.svg", what: "Work, school and personal Microsoft accounts.", doc: "/sign-in/social" },
      { name: "GitHub", logo: "/logos/github-black.svg", what: "Sign in with a GitHub account — Aiveth's app or your own.", doc: "/sign-in/social" },
      { name: "Apple, Discord, X, LinkedIn, GitLab and Slack", glyph: "plus", what: "Add your own app's keys from each provider and turn it on.", tags: ["Your own app"], doc: "/sign-in/social" },
    ],
  },
  {
    id: "action-trust", title: "Action Trust on your current login", chip: "Action Trust", doc: "/action-trust/overview#keep-your-own-login-system",
    lead: "Keep the login you have. Add it to Action Trust once, and check risky actions on top of it.",
    items: [
      { name: "Okta", logo: "/logos/okta-wordmark.png", wordmark: true, what: "Send Okta's token with each check; password and factor changes arrive through Okta's Shared Signals.", tags: ["SSF"] },
      { name: "Auth0", glyph: "shield", what: "Send Auth0's token with each check; account changes arrive through an Auth0 Log Stream." },
      { name: "Any OpenID Connect login", glyph: "globe", what: "Add its issuer once — Aiveth reads its published keys and checks its tokens.", tags: ["OIDC"] },
    ],
  },
  {
    id: "security", title: "Your security tools", chip: "Security tools", doc: "/events/log-streams",
    lead: "The activity log, as it is written, streamed to where your team already looks.",
    items: [
      { name: "Datadog", logo: "/logos/datadog-wordmark.png", wordmark: true, what: "Every entry of the activity log, within seconds of it being written." },
      { name: "Splunk", glyph: "pulse", what: "Splunk Cloud or Splunk Enterprise, through the HTTP Event Collector." },
      { name: "Microsoft Sentinel", glyph: "pulse", what: "The activity log in your Sentinel workspace." },
      { name: "Amazon S3", glyph: "bucket", what: "The activity log kept in your own bucket." },
      { name: "Any HTTPS address", glyph: "send", what: "Sumo Logic, Elastic, Rapid7 or your own service — anything that accepts a POST." },
      { name: "Security signals", glyph: "bell", what: "Sign-outs, password changes and suspensions pushed to your apps the moment they happen.", tags: ["SSF", "CAEP"], doc: "/events/security-signals" },
    ],
  },
  {
    id: "build", title: "Build with", chip: "Developers", doc: "/sdks/overview",
    lead: "SDKs for your stack, on open standards — or any library that already speaks them.",
    items: [
      { name: "Node.js", logo: "/logos/nodejs.svg", what: "Check tokens, call the admin API and verify webhooks from your server.", doc: "/sdks/node" },
      { name: "Python", logo: "/logos/python.svg", what: "The same, for Python back ends.", doc: "/sdks/python" },
      { name: "React", logo: "/logos/react.svg", what: "Ready-made sign-in, sign-up and account screens in your app.", doc: "/sdks/react" },
      { name: "Next.js", glyph: "code", what: "Sign-in routes, sessions and the same ready-made screens.", doc: "/sdks/nextjs" },
      { name: "Aiveth CLI", glyph: "terminal", what: "Manage your organization and test sign-ins from the terminal.", doc: "/sdks/cli" },
      { name: "Aiveth MCP server", glyph: "chip", what: "Manage your organization from Claude, Cursor or ChatGPT; every change waits for your yes.", tags: ["MCP"], doc: "/agents/mcp-server" },
      { name: "Webhooks", glyph: "send", what: "Signed events to your own server when something changes.", doc: "/events/webhooks" },
      { name: "OpenID Connect", logo: "/logos/openid-wordmark.png", wordmark: true, what: "Any OpenID Connect library works with Aiveth as it is.", tags: ["OIDC"] },
    ],
  },
  {
    id: "move", title: "Moving from another provider", chip: "Migration", doc: "/access/import-users",
    lead: "Bring your people with their passwords, then your workspaces and who is in each.",
    items: [
      { name: "Firebase", logo: "/logos/firebase.png", what: "Firebase's scrypt passwords: your old system checks each one once, at the person's first sign-in." },
      { name: "Clerk", glyph: "upload", what: "Clerk's user export carries bcrypt passwords: people sign in with them at once.", doc: "/access/import-users#from-clerk" },
      { name: "Auth0", glyph: "upload", what: "Import people with their bcrypt password hashes; they keep their passwords." },
      { name: "WorkOS", glyph: "upload", what: "Import people and their workspaces through the admin API or a CSV file." },
      { name: "Any system with bcrypt or Argon2id hashes", glyph: "lock", what: "Aiveth checks these itself and upgrades each hash at the next sign-in." },
    ],
  },
];

/** The open standards that make "any provider" true. */
export const STANDARDS: { name: string; what: string; glyph: Glyph }[] = [
  { name: "OpenID Connect", what: "Sign-in and tokens", glyph: "globe" },
  { name: "SAML 2.0", what: "Enterprise single sign-on", glyph: "building" },
  { name: "SCIM 2.0", what: "People kept in step", glyph: "sync" },
  { name: "WebAuthn", what: "Passkeys", glyph: "key" },
];

/** Every word a search can match, lower case. */
export function haystack(group: Group, item: Integration): string {
  return [item.name, item.what, item.button ?? "", ...(item.tags ?? []), group.title, group.chip].join(" ").toLowerCase();
}
