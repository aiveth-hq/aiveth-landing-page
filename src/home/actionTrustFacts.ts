/**
 * Action Trust — live in Aiveth, offered in EARLY ACCESS (plan:
 * claude-task-plans/auth-product/Aiveth-Action-Trust-Plan.md). Every `true` / "today" below is in the
 * product (aiveth-hq/aiveth, aiveth-signals, aiveth-trust-engine) — check there before changing one.
 * Its scenarios are illustrations of how the decision works, not measured results.
 */

export type PillarKey = "identity" | "behaviour" | "context" | "proof" | "intent";
export type Verdict = "pass" | "doubt" | "fail" | "ask";
export type Decision = "Allow" | "Verify again" | "Hold" | "Refuse";

/** Each signal says whether Action Trust runs it today (`true`) or it is still to come. */
export const PILLARS: { key: PillarKey; name: string; asks: string; signals: [string, boolean][] }[] = [
  { key: "identity", name: "Identity", asks: "Who signed in?", signals: [["Passkey", true], ["Two-step", true], ["How strong and how fresh the session is", true], ["Your own login's token", true]] },
  { key: "behaviour", name: "Behaviour", asks: "Do they act like themselves, now?", signals: [["Typing rhythm, key by key", true], ["Mouse, clicks and scrolling", true], ["Hesitation", true], ["Pasted or typed", true], ["Familiarity", true], ["How their habits change over weeks", true]] },
  { key: "context", name: "Context", asks: "Does this moment fit them?", signals: [["Known device", true], ["Place and impossible travel", true], ["A new payee", true], ["A live call", true], ["A shared screen", false]] },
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
  story: string;
  verdicts: Record<PillarKey, Verdict>;
  decision: Decision;
  reasons: string[];
  /** Typing speed at the moment of the action, against the person's usual way (see the chart). */
  now: "inside" | "jump" | "drop" | "slow";
}

export const SCENARIOS: Scenario[] = [
  {
    key: "owner", label: "The real person",
    story: "Asha changes her payout account from her own laptop, as she has done before.",
    verdicts: { identity: "pass", behaviour: "pass", context: "pass", proof: "pass", intent: "pass" },
    decision: "Allow",
    reasons: ["Types the way she usually does", "Known device, usual city", "A strong, fresh sign-in"],
    now: "inside",
  },
  {
    key: "stolen", label: "Stolen password",
    story: "Someone with Asha's password and a SIM-swapped OTP signs in and changes the payout account.",
    // The engine's answer for these verdicts (rules-4): two pillars against → risk 76 → hold.
    verdicts: { identity: "pass", behaviour: "fail", context: "doubt", proof: "ask", intent: "pass" },
    decision: "Hold",
    reasons: ["Typing far from her usual way", "Signed in from a new device today", "This action always needs her passkey — a person on the team decides"],
    now: "drop",
  },
  {
    key: "coached", label: "Coached on a call",
    story: "Asha herself sends money to a new account while a caller tells her what to type.",
    verdicts: { identity: "pass", behaviour: "doubt", context: "fail", proof: "pass", intent: "doubt" },
    decision: "Hold",
    reasons: ["Long pauses, account number pasted", "A live call during the action", "First transfer to a payee made minutes ago"],
    now: "slow",
  },
  {
    key: "bot", label: "A bot",
    story: "A script replays Asha's session to add an admin to her organization.",
    verdicts: { identity: "pass", behaviour: "fail", context: "fail", proof: "fail", intent: "fail" },
    decision: "Refuse",
    reasons: ["Inhumanly even input", "A copy of an earlier session", "Input made by a script"],
    now: "jump",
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
