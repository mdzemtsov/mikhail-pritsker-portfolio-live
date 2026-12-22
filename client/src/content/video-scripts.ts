// Video scripts — private drafts for Mikhail to record himself.
// Rendered only in the private preview (not public builds). No synthetic voice or face.

export const MESSAGE_SCRIPT: { line: string; onScreen?: string }[] = [
  {
    line: "At some point in your career, you realize that being good at your job and knowing what to do next are two very different things.",
    onScreen: "From professional to principal",
  },
  {
    line: "I’ve spent more than twenty years in real estate — land, development, a $250M+ portfolio across eleven states, and now building FoxRidge with my partners.",
    onScreen: "20+ years · Co-Founder & Managing Partner, FoxRidge",
  },
  {
    line: "Every time I moved up, the questions changed. Early on it was how do I do this better. Later it was: should I take the bigger role, should I bring in a partner, should I go out on my own.",
    onScreen: "Bigger role · Partnership · Your own business",
  },
  {
    line: "Those are different questions, and nobody hands you a plan for them.",
    onScreen: "Nobody hands you a plan for them.",
  },
  {
    line: "That’s the work I do now — with executives and founders, one real decision at a time.",
    onScreen: "The Next Move · Think Like an Owner",
  },
  {
    line: "Before we talk about working together, try one on this page. It takes a minute. Pick an answer, then read the question underneath it.",
    onScreen: "Try a decision",
  },
  {
    line: "If it reminds you of a decision you’ve been putting off, let’s talk about it.",
    onScreen: "mdpritsker.com",
  },
];

export interface Clip {
  slug: string;
  title: string;
  length: string;
  hook: string;
  shots: string[];
  subtitles: string[];
  finalQuestion: string;
}

export const CLIPS: Clip[] = [
  {
    slug: "terrible-partner",
    title: "A good friend can make a terrible business partner",
    length: "30–45 s · vertical 9:16",
    hook: "A good friend can make a terrible business partner. Here’s the question I’d ask before saying yes.",
    shots: [
      "0–3 s: close-up, talking straight to camera, plain office or kitchen-table background.",
      "3–12 s: cutaway — two coffee cups and a blank sheet of paper; hands write “50/50” on it.",
      "12–30 s: medium shot; the three questions appear on screen as they are spoken.",
      "30–40 s: wide shot, slow lean back; final question as an end card with your name.",
    ],
    subtitles: [
      "Your friend wants to go fifty-fifty. Before you say yes, ask one thing.",
      "Who decides when you disagree?",
      "If you can’t agree, either someone decides — or nothing moves and you both pay.",
      "Effort and money can be renegotiated. A deadlock clause gets written after the first argument.",
      "So write the rule about bad days before you have customers.",
    ],
    finalQuestion: "What would you put in writing before you say yes?",
  },
  {
    slug: "before-you-quit",
    title: "Before you quit, try selling it",
    length: "30–45 s · vertical 9:16",
    hook: "Before you quit your job to start a business, try to sell something this week.",
    shots: [
      "0–3 s: walking into frame, hand on a door frame, then to camera.",
      "3–15 s: B-roll — laptop with a simple one-page offer, a payment link being tapped.",
      "15–35 s: medium close-up; the “set yourself a number” line appears in large type.",
      "35–45 s: end card with final question.",
    ],
    subtitles: [
      "A business plan mostly tells you how good the plan is.",
      "A deposit, a paid pilot or a pre-sale tells you whether anyone will pay.",
      "Set yourself a number: if ten people pay for this by a set date, I go.",
      "If not, I change the offer and try again.",
      "Friends will cheer you on for free. Strangers won’t.",
    ],
    finalQuestion: "What would ten paying customers need to say before you hand in your notice?",
  },
  {
    slug: "automate-first",
    title: "What I’d automate before hiring another employee",
    length: "30–45 s · vertical 9:16",
    hook: "Before you hire your next employee, look at the work you do every Monday.",
    shots: [
      "0–3 s: camera on the desk; a stack of reports drops into frame.",
      "3–20 s: screen recording — the same occupancy number in three different reports, then one shared report.",
      "20–38 s: to camera; the “three hours” line appears on screen.",
      "38–45 s: end card with final question.",
    ],
    subtitles: [
      "At Tempo I oversaw about fifty properties and more than ten property managers.",
      "The first problem wasn’t headcount. It was the same number meaning different things.",
      "Software, and now AI, is good at the copying, the pulling and the formatting.",
      "What it can’t do is decide. If it saves an analyst three hours, I want to know which question they finally had time to ask.",
    ],
    finalQuestion: "Which task on your desk is really a report someone else could read by Friday?",
  },
];

export function clipBySlug(slug: string): Clip | undefined {
  return CLIPS.find((c) => c.slug === slug);
}
