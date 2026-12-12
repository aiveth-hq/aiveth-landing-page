/**
 * Action Trust — live in Aiveth, offered in EARLY ACCESS (plan:
 * claude-task-plans/auth-product/Aiveth-Action-Trust-Plan.md). Every `true` / "today" below is in the
 * product (aiveth-hq/aiveth, aiveth-signals, aiveth-trust-engine) — check there before changing one.
 * Its scenarios are illustrations of how the decision works, not measured results.
 */

export type PillarKey = "identity" | "behaviour" | "context" | "proof" | "intent";
export type Verdict = "pass" | "doubt" | "fail" | "ask" | "skip";
export type Decision = "Allow" | "Verify again" | "Hold" | "Refuse";

/** Each signal says whether Action Trust runs it today (`true`) or it is still to come. */
export const PILLARS: { key: PillarKey; name: string; asks: string; signals: [string, boolean][] }[] = [
  { key: "identity", name: "Identity", asks: "Who signed in?", signals: [["Passkey", true], ["Two-step", true], ["How strong and how fresh the session is", true], ["Your own login's token", true]] },
  { key: "behaviour", name: "Behaviour", asks: "Do they act like themselves, now?", signals: [["Typing rhythm, key by key", true], ["Mouse, clicks and scrolling", true], ["Hesitation", true], ["Pasted or typed", true], ["Familiarity", true], ["How their habits change over weeks", true]] },
  { key: "context", name: "Context", asks: "Does this moment fit them?", signals: [["Known device", true], ["A new country, or too far too soon", true], ["A device clock that fits the place", true], ["Tor and cloud servers", true], ["Far more actions than their busiest hour", true], ["An amount far above their usual", true], ["A new payee", true], ["A live call", true], ["A shared screen", false]] },
  { key: "proof", name: "Proof", asks: "Can they show what only they hold?", signals: [["A passkey, tied to this one action", true], ["A two-step code", true], ["A step-up on your own login", true], ["A call-back", false]] },
  { key: "intent", name: "Intent", asks: "Who is asking, and for whom?", signals: [["Who asked: a person, your server or an AI agent", true], ["A verified AI agent acting for this person", true]] },
];

/** "In Aiveth today", "Partly in Aiveth today" or "Coming" — from the signals themselves. */
export function status(signals: [string, boolean][]): "today" | "partly" | "coming" {
  const have = signals.filter(([, today]) => today).length;
  return have === signals.length ? "today" : have ? "partly" : "coming";
}

export interface Scenario {
  key: string;
  label: string;
  /** The risky action being checked. */
  action: string;
  story: string;
  verdicts: Record<PillarKey, Verdict>;
  decision: Decision;
  reasons: string[];
}

/** SaaS and AI-agent actions first, one payment (founder 2026-12-12: Action Trust isn't only for
 *  payments). Each decision is the engine's own answer for these verdicts (rules-8, usual levels). */
export const SCENARIOS: Scenario[] = [
  {
    key: "owner", label: "The real person", action: "Export the customer list",
    story: "Asha exports her team's customer list from her own laptop, as she does every month.",
    verdicts: { identity: "pass", behaviour: "pass", context: "pass", proof: "skip", intent: "pass" },
    decision: "Allow", // risk 5
    reasons: ["Types the way she usually does", "Known device, usual place", "A strong, fresh sign-in"],
  },
  {
    key: "stolen", label: "Stolen password", action: "Make someone an admin",
    story: "Someone with Asha's password signs in and gives a new account admin rights.",
    verdicts: { identity: "pass", behaviour: "fail", context: "doubt", proof: "ask", intent: "pass" },
    decision: "Hold", // risk 76
    reasons: ["Typing far from her usual way", "The first time from this country", "Making an admin asks for her passkey"],
  },
  {
    key: "agent", label: "An AI agent", action: "Delete 2,400 records",
    story: "An AI agent working for Asha starts a bulk delete she hasn't approved.",
    verdicts: { identity: "pass", behaviour: "skip", context: "pass", proof: "skip", intent: "ask" },
    decision: "Verify again", // with_approval, no yes yet
    reasons: ["An AI agent may do this only with her yes", "A verified agent, acting for Asha"],
  },
  {
    key: "coached", label: "Coached on a call", action: "Change the payout account",
    story: "Asha herself changes where her money is paid while a caller tells her what to type.",
    verdicts: { identity: "pass", behaviour: "doubt", context: "fail", proof: "pass", intent: "pass" },
    decision: "Hold", // coaching with a live call
    reasons: ["Long pauses, account number pasted", "A live call during the action", "A payee added minutes ago"],
  },
  {
    key: "bot", label: "A bot", action: "Create an API key",
    story: "A script replays Asha's session through Tor, again and again, to make itself a key.",
    verdicts: { identity: "pass", behaviour: "fail", context: "fail", proof: "ask", intent: "pass" },
    decision: "Refuse", // risk 86
    reasons: ["A copy of an earlier session", "Far more tries in an hour than ever", "Comes through Tor"],
  },
];

/** India's frauds, and what gives each away — the plan's map, in words. */
export const FRAUD_MAP: [string, string, string][] = [
  ["Digital arrest and investment scams", "The real person, coached on a call.", "Long pauses, a pasted account number, a live call, a brand-new payee → hold, and a person on your team decides."],
  ["Screen sharing and remote access", "Someone else drives the screen.", "Machine-like input → verify again; with another pillar against too, held or refused. A pointer moved the way remote-control apps relay it counts beside signs of coaching."],
  ["SIM swap and stolen OTPs", "The code arrives on the thief's phone.", "A new device, a rhythm that isn't theirs → held for a person, or proved with a passkey — never an SMS code."],
  ["Mule accounts", "Most are used for less than a day.", "A payee added minutes ago → a higher risk, checked again or held. An account only days old is noted beside the answer."],
  ["Stolen passwords", "Credentials match, so the door opens.", "How the person types and moves today — and the device — catch what the password can't."],
];

/** Promises — what Action Trust will and won't do (the plan's rules). */
export const PROMISES: [string, string][] = [
  ["Behaviour alone never holds or refuses", "It can only raise the bar: on its own, at most it asks the person to verify again."],
  ["Timing, never content", "Only timing and movement leave the page. Never what was typed, never the screen."],
  ["A person stays in the loop", "Every hold of an acted-on action waits for a person on your team, with the reasons in words."],
  ["Data stays in India", "With DPDP consent first, deletion on request — and children are never profiled."],
];

/** What Aiveth gives — grouped by who gets it (the plan's list, in short). */
export const GIVES: { who: string; items: string[] }[] = [
  { who: "Your app", items: ["One answer: go ahead, verify again, wait or refuse", "A risk score from 0 to 100, and how sure it is", "The reasons, in codes and in plain words", "The next step, ready to show", "A receipt for every allowed action"] },
  { who: "Your customers", items: ["Nothing extra when all is normal", "A clear step when something looks wrong", "A person, not a machine, decides when it waits", "Consent first, and the right to withdraw"] },
  { who: "Your team", items: ["A list of risky actions and their rules", "Every check, as it happens, with its reasons", "A queue for actions that wait", "Watch only first: what would have happened, before it acts"] },
  { who: "Your auditors", items: ["Receipts that can't be faked or changed", "Every decision in the activity log", "Consent records", "An explanation for every decision"] },
];
