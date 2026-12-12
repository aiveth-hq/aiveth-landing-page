/**
 * The problems an organization's sign-in faces now and next — each one a published fact with its
 * source and the date we checked it (the design system's "source & date" rule: no number without
 * where it came from). Shown in the home page's Problem section (`Problem.tsx`, grouped: at the door,
 * after the door, the law), on the Action Trust, AI agents and DPDP pages.
 *
 * 🔴 Every `aiveth` line must be true in the product today (CLAUDE.md). Recheck every figure when
 * a newer edition of its report comes out, and change `checked`.
 */

export interface Risk {
  key: string;
  /** The number, as big as the card allows. */
  stat: string;
  /** One line: the fact. */
  title: string;
  /** What the source says, in a sentence or two. */
  detail: string;
  /** What Aiveth does about it — features that exist today. */
  aiveth: string;
  /** The publisher and report, as the source names itself. */
  source: string;
  /** The tag on a card: publisher and year, a few words. */
  short: string;
  url: string;
  /** When we last read the source (ISO day). */
  checked: string;
  tone: "danger" | "amber" | "brand" | "members" | "violet" | "green";
}

const CHECKED = "2026-12-06";
const CHECKED_FRAUD = "2026-12-08";
const CHECKED_ACTIONS = "2026-12-12";

export const RISKS: Risk[] = [
  {
    key: "credentials",
    short: "Verizon DBIR 2026",
    stat: "39%",
    title: "of breaches involve stolen or abused credentials",
    detail:
      "Credential abuse appears somewhere in the attack in 39% of the breaches Verizon studied — more than any other way in.",
    aiveth:
      "Passkeys, passwords checked against breach lists at every sign-in, a code for a new device, and alerts for impossible travel.",
    source: "Verizon, 2026 Data Breach Investigations Report",
    url: "https://www.verizon.com/business/resources/reports/dbir/",
    checked: CHECKED,
    tone: "danger",
  },
  {
    key: "two-step",
    short: "Microsoft Research",
    stat: "99.22%",
    title: "less risk of account takeover with two-step sign-in",
    detail:
      "Microsoft measured accounts with and without a second step: the second step cut the risk of compromise by 99.22%, and by 98.56% even when the password had leaked.",
    aiveth:
      "Two-step for everyone with one switch, authenticator apps and passkeys as the second step, recovery codes, and a security grade that flags admins still without it.",
    source: "Microsoft Research, “How effective is multifactor authentication at deterring cyberattacks?” (2023)",
    url: "https://www.microsoft.com/en-us/research/publication/how-effective-is-multifactor-authentication-at-deterring-cyberattacks/",
    checked: CHECKED,
    tone: "green",
  },
  {
    key: "dpdp",
    short: "PIB · DPDP Rules 2025",
    stat: "₹250 cr",
    title: "the highest DPDP penalty, with the main duties due 13 May 2027",
    detail:
      "The Digital Personal Data Protection Rules were notified on 14 November 2025 and phase in over 18 months. Failing to keep reasonable security safeguards can cost up to ₹250 crore.",
    aiveth:
      "Consent with signed receipts, a rights page for every organization, guardian consent for children, erasure tasks and a breach register with the notices to send.",
    source: "Press Information Bureau, Digital Personal Data Protection Rules, 2025",
    url: "https://static.pib.gov.in/WriteReadData/specificdocs/documents/2025/nov/doc20251117695301.pdf",
    checked: CHECKED,
    tone: "amber",
  },
  {
    key: "cert-in",
    short: "CERT-In · 2022",
    stat: "6 hours",
    title: "to report a cyber incident to CERT-In, with 180 days of logs kept in India",
    detail:
      "CERT-In's directions of 28 April 2022 require specified incidents to be reported within six hours of noticing them, and ICT system logs kept for a rolling 180 days within India.",
    aiveth:
      "An append-only activity log with a hash chain, kept for a year in India, and a CERT-In export: the log for any period in one file, with a manifest and its SHA-256.",
    source: "CERT-In directions under section 70B(6) of the IT Act (28 April 2022), via PIB",
    url: "https://pib.gov.in/PressReleasePage.aspx?PRID=1820904",
    checked: CHECKED,
    tone: "brand",
  },
  {
    key: "cost",
    short: "IBM · 2026",
    stat: "₹25.5 cr",
    title: "the average cost of a data breach in India",
    detail:
      "IBM's 2026 report puts India's average breach cost at ₹25.5 crore, a record and 15.9% more than the year before; phishing was the most common way in.",
    aiveth:
      "Phishing-resistant passkeys, device-bound sessions that a stolen cookie can't use, and session watch, which can end a session used from another country.",
    source: "IBM, Cost of a Data Breach Report 2026 (India)",
    url: "https://in.newsroom.ibm.com/India-Records-its-Highest-Average-Cost-of-a-Data-Breach-2026",
    checked: CHECKED,
    tone: "violet",
  },
  {
    key: "agents",
    short: "Gartner · 2025",
    stat: "50%",
    title: "less time to exploit exposed accounts, as attackers use AI agents",
    detail:
      "Gartner predicts that by 2027 AI agents will halve the time it takes to exploit account exposures, automating steps such as credential abuse.",
    aiveth:
      "AI agents get short-lived tokens that say who they act for, with hours, rate limits and permissions you set, and a person's approval before anything that matters.",
    source: "Gartner press release, 18 March 2025",
    url: "https://www.gartner.com/en/newsroom/press-releases/2025-03-18-gartner-predicts-ai-agents-will-reduce-the-time-it-takes-to-exploit-account-exposures-by-50-percent-by-2027",
    checked: CHECKED,
    tone: "members",
  },
  {
    key: "data-theft",
    short: "Google Cloud · H1 2026",
    stat: "73%",
    title: "of cloud-related incidents targeted data, through genuine access",
    detail:
      "In the cases Mandiant worked on in the second half of 2025, attackers went after data in 73% of cloud-related incidents, mostly through compromised but legitimate access. Identity issues gave the first way in for 83% of incidents in major cloud and SaaS environments.",
    aiveth:
      "Action Trust checks the export itself: how the person types and moves, the country, the pace against their own busiest hour — and can ask for a passkey or hold it for a person on your team.",
    source: "Google Cloud, Cloud Threat Horizons Report H1 2026",
    url: "https://services.google.com/fh/files/misc/cloud_threat_horizons_report_h12026.pdf",
    checked: CHECKED_ACTIONS,
    tone: "danger",
  },
  {
    key: "agent-scope",
    short: "CSA · 2026",
    stat: "53%",
    title: "of organizations have had AI agents exceed their permissions",
    detail:
      "The Cloud Security Alliance surveyed 445 IT and security professionals in September and November 2025. 53% of organizations had seen AI agents go beyond what they were meant to do. The study was commissioned by Zenity.",
    aiveth:
      "You say what an agent may do with each action: never, only with the person's yes, or allowed. The check verifies the agent and who it acts for before the action runs.",
    source: "Cloud Security Alliance, “Enterprise AI Security Starts with AI Agents” (April 2026)",
    url: "https://cloudsecurityalliance.org/press-releases/2026/04/16/more-than-half-of-organizations-experience-ai-agent-scope-violations-cloud-security-alliance-study-finds",
    checked: CHECKED_ACTIONS,
    tone: "members",
  },
  {
    key: "cyber-fraud",
    short: "MHA · Lok Sabha 2025",
    stat: "₹22,845 cr",
    title: "lost by people in India to cyber fraud in 2024",
    detail:
      "Citizens reported losing ₹22,845.73 crore to cyber fraud in 2024, on the National Cybercrime Reporting Portal and the citizen financial cyber fraud reporting system run by I4C, the Ministry of Home Affairs told the Lok Sabha.",
    aiveth:
      "Action Trust checks the moment of each risky action — how the person types and moves, the device, a new payee, a live call — and can ask for a passkey or hold the action for a person on your team.",
    source: "Ministry of Home Affairs, answer in the Lok Sabha, 2 December 2025",
    url: "https://www.mha.gov.in/MHA1/Par2017/pdfs/par2025-pdfs/LS02122025/432.pdf",
    checked: CHECKED_FRAUD,
    tone: "danger",
  },
  {
    key: "card-internet",
    short: "RBI Annual Report 2024-25",
    stat: "56.5%",
    title: "of bank fraud cases were card and internet fraud",
    detail:
      "Of the 23,953 bank fraud cases of ₹1 lakh and above in 2024-25, 13,516 were card and internet frauds — the largest kind by number, the RBI's annual report says.",
    aiveth:
      "These frauds happen after a genuine sign-in. Action Trust asks before the payment or the change, and an action can require a passkey tied to it — never only an SMS code.",
    source: "Reserve Bank of India, Annual Report 2024-25",
    url: "https://www.rbi.org.in/Scripts/AnnualReportMainDisplay.aspx",
    checked: CHECKED_FRAUD,
    tone: "amber",
  },
];

/** "6 Dec 2026" — the day a source was checked. */
export function checkedOn(day: string): string {
  return new Date(`${day}T00:00:00Z`).toLocaleDateString("en-GB", { day: "numeric", month: "short", year: "numeric", timeZone: "UTC" });
}
