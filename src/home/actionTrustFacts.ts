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

/** The eight layers, bottom (L0) to top (L7) — in plain words, no jargon. `status` is honest:
 *  today = in Aiveth now · partly = some of it is · coming = still to build. */
export const LAYERS: { code: string; name: string; simple: string; asha: string; status: "today" | "partly" | "coming" }[] = [
  { code: "L0", name: "Notice", simple: "On the phone or laptop, it notices how someone types and moves — only the timing, never what they type.", asha: "Asha types her new account number. It notices the rhythm, not the digits.", status: "coming" },
  { code: "L1", name: "Clues", simple: "It gathers clues about the moment: which device, which place, whether this account is new.", asha: "Same laptop as always, same city — but this account was added two minutes ago.", status: "partly" },
  { code: "L2", name: "Compare", simple: "It compares this moment with how the person usually is — and spots bots, copying and nervous pauses.", asha: "Her typing is slower than her usual band, with long pauses.", status: "coming" },
  { code: "L3", name: "Proof", simple: "When unsure, it asks for something only the real person has — a passkey, or a tap on their other phone.", asha: "Asha is asked to confirm with her passkey.", status: "partly" },
  { code: "L4", name: "Decide", simple: "It weighs everything and gives one clear answer: go ahead, check again, wait, or stop.", asha: "Answer: wait — this change needs a second look.", status: "coming" },
  { code: "L5", name: "Receipt", simple: "When it says go ahead, it gives a receipt for that one action that can't be faked or changed.", asha: "Her app keeps the receipt: who changed what, when, and why it was allowed.", status: "partly" },
  { code: "L6", name: "A person", simple: "When it says wait, a real person calls on the registered number and decides.", asha: "A call to Asha's registered number: \"Did you just change your bank account?\"", status: "partly" },
  { code: "L7", name: "Learn", simple: "Every outcome makes it smarter, and everything is kept as a record for auditors.", asha: "Asha said yes, it was her — next time it knows a little more about her.", status: "partly" },
];

/** How it works — one action, step by step (the plan's flow, in plain words). */
export const FLOW: [string, string][] = [
  ["Asha signs in", "As she always does — with Aiveth, or the sign-in her app already has."],
  ["She opens a risky screen", "Change bank account. Quietly, the timing of her typing is noticed — never the digits."],
  ["She taps Save", "Before saving, her app asks Aiveth one question: is this safe?"],
  ["Five pillars weigh in", "Identity, behaviour, context, proof and intent — each says fits, doubt or doesn't fit."],
  ["One answer comes back", "Go ahead, check again, wait, or stop — with the reasons in plain words."],
  ["What happens next is handled", "A passkey to confirm, or a call-back and a person to decide. Every step is recorded."],
];

/** What Aiveth gives — grouped by who gets it (the plan's list, in short). */
export const GIVES: { who: string; items: string[] }[] = [
  { who: "Your app", items: ["One answer: go ahead, check again, wait or stop", "A risk score from 0 to 100, and how sure it is", "The reasons, in codes and in plain words", "The next step, ready to show", "A receipt for every allowed action"] },
  { who: "Your customers", items: ["Nothing extra when all is normal", "A clear step when something looks wrong", "A calm message and a call when it waits", "Consent first, and the right to withdraw"] },
  { who: "Your team", items: ["A list of risky actions and their rules", "Every check, live, with its reasons", "A queue for actions that wait", "A trial run: what would have happened, before switching on"] },
  { who: "Your auditors", items: ["Receipts that can't be faked or changed", "Every decision in the activity log", "Consent records", "An explanation for every decision"] },
];
