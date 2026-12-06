/**
 * Action Trust — IN DEVELOPMENT (plan: claude-task-plans/auth-product/Aiveth-Action-Trust-Plan.md).
 * The site shows it as "in development · early access", never as a product people can use today.
 * Its scenarios are illustrations of how the decision works, not measured results.
 */

export type PillarKey = "identity" | "behaviour" | "context" | "proof" | "intent";
export type Verdict = "pass" | "doubt" | "fail" | "ask";
export type Decision = "Allow" | "Verify again" | "Hold" | "Deny";

/** Each signal says whether Aiveth runs it today (`true`) or it is still to come. */
export const PILLARS: { key: PillarKey; name: string; asks: string; signals: [string, boolean][] }[] = [
  { key: "identity", name: "Identity", asks: "Who signed in?", signals: [["Passkey", true], ["Two-step", true], ["The session", true]] },
  { key: "behaviour", name: "Behaviour", asks: "Do they act like themselves, now?", signals: [["Typing rhythm", false], ["Cursor and touch path", false], ["Hesitation", false], ["Pasted or typed", false], ["Familiarity", false]] },
  { key: "context", name: "Context", asks: "Does this moment fit them?", signals: [["Known device", true], ["Place and impossible travel", true], ["New payee or amount", false], ["A live call or shared screen", false]] },
  { key: "proof", name: "Proof", asks: "Can they show what only they hold?", signals: [["Passkey", true], ["Approve on another device", true], ["DigiLocker", true], ["A call-back", false]] },
  { key: "intent", name: "Intent", asks: "Who allowed this, for what, until when?", signals: [["Who asked: a person or an agent", true], ["The approver", true], ["Limits and expiry", true]] },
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
  /** Typing speed at the moment of the action, against the person's own band (see the chart). */
  now: "inside" | "jump" | "drop" | "slow";
  /** How alike this session's rhythm is to hers (an illustration), and what the strip shows. */
  rhythmMatch: number;
  rhythmNote: string;
}

export const SCENARIOS: Scenario[] = [
  {
    key: "owner", label: "The real person",
    story: "Asha changes her payout account from her own laptop, as she has done before.",
    verdicts: { identity: "pass", behaviour: "pass", context: "pass", proof: "pass", intent: "pass" },
    decision: "Allow",
    reasons: ["Typing within her own band", "Known device, usual city", "Payee check matched her name"],
    now: "inside",
    rhythmMatch: 94,
    rhythmNote: "Her own rhythm: a little quicker than her usual, the same shape.",
  },
  {
    key: "stolen", label: "Stolen password",
    story: "Someone with Asha's password and a SIM-swapped OTP signs in and changes the payout account.",
    verdicts: { identity: "pass", behaviour: "fail", context: "doubt", proof: "ask", intent: "pass" },
    decision: "Verify again",
    reasons: ["Typing far outside her band", "New device, new SIM", "Asks for her passkey — an OTP is not enough"],
    now: "drop",
    rhythmMatch: 41,
    rhythmNote: "Uneven holds and long, irregular gaps — someone unfamiliar with her own details.",
  },
  {
    key: "coached", label: "Coached on a call",
    story: "Asha herself sends money to a new account while a caller tells her what to type.",
    verdicts: { identity: "pass", behaviour: "doubt", context: "fail", proof: "pass", intent: "doubt" },
    decision: "Hold",
    reasons: ["Long pauses, account number pasted", "A live call during the action", "First transfer to a payee made minutes ago"],
    now: "slow",
    rhythmMatch: 63,
    rhythmNote: "Her hands, but two long pauses — and an account number pasted, not typed.",
  },
  {
    key: "bot", label: "A bot",
    story: "A script replays Asha's session to add an admin to her organization.",
    verdicts: { identity: "pass", behaviour: "fail", context: "fail", proof: "fail", intent: "fail" },
    decision: "Deny",
    reasons: ["Inhumanly even input", "Replayed on a device without her key", "No one approved this action"],
    now: "jump",
    rhythmMatch: 12,
    rhythmNote: "Every key held and spaced exactly alike — no person types like a metronome.",
  },
];

/** India's frauds, and what gives each away — the plan's map, in words. */
export const FRAUD_MAP: [string, string, string][] = [
  ["Digital arrest and investment scams", "The real person, coached on a call.", "Long pauses, a pasted account number, a live call, a brand-new payee → hold, a call-back and a person reviews."],
  ["Screen sharing and remote access", "Someone else drives the phone.", "Laggy or machine-like input, a remote-access tool, a shared screen → verify or deny."],
  ["SIM swap and stolen OTPs", "The code arrives on the thief's phone.", "A new SIM and device, a rhythm that isn't theirs → verify with a passkey, never an OTP."],
  ["Mule accounts", "Most are used for less than a day.", "A payee or account made minutes ago, one device across many accounts → hold."],
  ["Stolen passwords", "Credentials match, so the door opens.", "The behaviour trajectory and the device catch what the password can't."],
];

/** Promises — what Action Trust will and won't do (the plan's rules). */
export const PROMISES: [string, string][] = [
  ["Behaviour never denies alone", "It can only raise the bar. A deny needs a second pillar to agree."],
  ["Timing, never content", "Only rhythm and movement, made on the device. Never what was typed, never the screen."],
  ["A person stays in the loop", "Every hold can be reviewed by a human, with the reasons in words."],
  ["Data stays in India", "With DPDP consent first, deletion on request — and children are never profiled."],
];
