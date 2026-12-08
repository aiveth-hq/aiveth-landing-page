# Changelog

All notable changes to aiveth-landing-page. Format: [Keep a Changelog](https://keepachangelog.com/en/1.0.0/)

## [Unreleased]

### Added
- 2026-12-08 — a new hero: the promise on the left ("Know who's acting. Not just who signed in.", all
  of Aiveth or Action Trust alone), and on the right Action Trust checking a risky action live — each
  pillar answers in turn, the decision flips onto a split-flap board, four scenarios to pick from
  (sample data, labelled). The dot grid lights up under the pointer. Phones: the promise first, centred.
- 2026-12-08 — the problem and the answer, shown: "Fraud doesn't break in. It signs in." with a
  spotlight over a session (what every usual check sees vs what Action Trust sees) and a before /
  after slider (sign-in only vs with Action Trust), on the home page and the Action Trust page.
  "Two ways to use it": all of Aiveth, or Action Trust alone beside the login you already have —
  plug in, plug out (add-on mode). Action Trust page: a split-flap board of the four decisions, the
  five pillars as an exploded view, behaviour as a particle portrait of a typing rhythm; magnetic
  main buttons; the 404 heading falls into place. Effects live in `src/effects/` — every one is
  readable at rest, stills for reduced motion and touch, pauses off screen.
- 2026-12-08 — "Start free" in the phone's top bar, beside the menu; a "Skip to content" link for
  keyboard users; a plain "Something went wrong" page (reload, home, contact) instead of a blank
  screen when a page breaks.

### Changed
- 2026-12-08 — one story, no repeats: the home page's old Action Trust demo is gone (the hero's live
  check shows the same four scenarios); the sign-in product's four views moved from under the hero
  into the Product section, without the floating fact cards (the facts live once, in "Why now"). The
  Action Trust page drops "How it works" and "Try it" (the problem / answer, the split-flap board and
  the behaviour and trajectory sections tell the same). Their unused code is gone.
- 2026-12-08 — Action Trust caught up with the product: live in early access (no "in development"
  anywhere, title included); behaviour, Notice, Compare, Decide, Receipt and A person are today;
  each pillar lists what runs now (mouse, clicks and scrolling, habits over weeks, a new payee, a
  live call, a passkey tied to the action, a step-up on your own login). Lines that weren't true are
  gone: a call-back and "a person calls", a payee-name check, one device across many accounts,
  DigiLocker as the proof that teaches behaviour; spotting a shared screen is marked as still to come.

### Added
- 2026-11-26 — caught up with the product: the Next.js SDK everywhere the SDKs are named; signed
  access tokens for your own API (developer bullet, a "Tokens for your API" guide, RFC 9068 and
  RFC 8707 in the standards); "Your coding agent" (Aiveth's MCP server) and "Branding" guides; the
  brand row now names fonts, background, emails and the sign-in button in your look.
- Home: hero with a drawing of the sign-in card, "Works with" strip, who it is for, features,
  developers (OIDC settings), DPDP compliance, branding and sessions, FAQ, final call to action.
- Pages: Pricing (Free + Talk to sales), Security, Integrations, Developers, About, Contact,
  Privacy policy, Terms, Data processing agreement, Sub-processors, 404.
- Official logos where their owners allow (`ASSETS.md`); Google, Microsoft and Truecaller only as
  sign-in buttons.
- `security.txt`, `sitemap.xml`, `robots.txt`; security headers in `vercel.json`.

### Changed
- Production address is `accounts.aiveth.com`.
- Repository renamed from `aiveth-site` to `aiveth-landing-page`.
