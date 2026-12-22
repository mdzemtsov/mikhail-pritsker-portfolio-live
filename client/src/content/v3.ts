// V3 content — "From professional to principal".
// Private preview copy. All facts come from previously confirmed site copy;
// nothing here is a new claim, quote, testimonial or result.

export interface SqOption {
  label: string;
  answer: string;
}

export interface SqScenario {
  id: string;
  no: string;
  short: string;
  prompt: string;
  options: SqOption[];
  secondQuestion: string;
  reveal: string;
}

export const SQ_SCENARIOS: SqScenario[] = [
  {
    id: "sq-01",
    no: "01",
    short: "A 50/50 partnership",
    prompt: "Your friend wants to go 50/50. What do you ask before you say yes?",
    options: [
      {
        label: "Who does what?",
        answer:
          "A good place to start. Fifty-fifty equity rarely means fifty-fifty hours. Before you split the pie, write down who owns sales, operations, the money and the customers — and what happens in a month when one of you can’t keep up.",
      },
      {
        label: "Where does the money come from?",
        answer:
          "Closer. Equal shares with unequal capital is where a lot of partnerships go quiet. Find out who funds year one, who signs what personally, and what happens when the second check is needed.",
      },
      {
        label: "What happens if we deadlock?",
        answer:
          "That’s the one I’d ask first. If you can’t agree, either someone decides or nothing moves and you both pay for it. Pick the person or the rule before you have customers.",
      },
    ],
    secondQuestion: "If one of you wants to keep funding the business and the other wants out, who decides what happens next?",
    reveal:
      "All three are worth asking, but only one has a deadline. Effort and money can be renegotiated while the business is young. A deadlock clause usually gets written after the first argument — and by then one of you has leverage and the other has a grudge. I’d agree on how disagreements get settled before the meeting where you celebrate the launch. A partnership is mostly a set of agreements about the bad days.",
  },
  {
    id: "sq-02",
    no: "02",
    short: "A job or a business",
    prompt: "You have an idea for a business. The salary is real, the idea is exciting. Before you quit, what would you do first?",
    options: [
      {
        label: "Write a stronger business plan",
        answer:
          "A plan mostly tells you how good the plan is. Investors read dozens of them a year. It won’t tell you whether anyone will actually pay.",
      },
      {
        label: "Ask for a deposit",
        answer:
          "That’s where I’d start. A paid pilot, a pre-sale or a small deposit is the cheapest demand test there is. Someone has to part with money before you leave your job.",
      },
      {
        label: "Wait until the timing feels right",
        answer:
          "It usually doesn’t. Waiting answers the question of whether you’re comfortable, not whether anyone wants what you’re building.",
      },
    ],
    secondQuestion: "If nobody will pay before you quit, is the problem the idea or the offer — and which one would you change first?",
    reveal:
      "Test demand with money, not encouragement. Friends and family will cheer you on for free; strangers won’t. Set yourself a number: “If ten customers pay for this by a set date, I go. If not, I change the offer and try again.” The number doesn’t have to be big. It has to be real, and you have to honor it.",
  },
  {
    id: "sq-03",
    no: "03",
    short: "The owner conversation",
    prompt: "It’s the Monday after a weak quarter. The owner wants to know what went wrong. What do you open with?",
    options: [
      {
        label: "The market",
        answer:
          "True, and true every quarter. The owner has heard it before, and it doesn’t tell them what you’ll do differently.",
      },
      {
        label: "An apology",
        answer: "Honest, and not enough. An apology explains the past. The owner is waiting to hear what happens next.",
      },
      {
        label: "An action, a name and a date",
        answer:
          "That’s the one. One sentence on what happened, then what you’ll change, who owns it and by when.",
      },
    ],
    secondQuestion: "If the same numbers show up next quarter, what exactly will you have done differently?",
    reveal:
      "Lead with the number, not the story. “Occupancy fell three points because two move-ins slipped past the deadline. I’m moving the contractor schedule two weeks earlier. Ana owns it, and we review it on the 15th.” Short, specific and checkable. Bad news gets easier to say when it comes with a plan — and the plan is what an owner remembers.",
  },
];

export const SQ_THEMES = ["Partnerships", "Capital & risk", "Management", "Land & development", "Systems & AI"];

export function sqFromHash(hash: string): number {
  const h = hash.replace(/^#/, "");
  if (h === "q-01" || h === "q-02" || h === "q-03") return 0; // old links → main example
  const i = SQ_SCENARIOS.findIndex((q) => q.id === h);
  return i === -1 ? 0 : i;
}

/* ------------------------------------------------------------------ */

export type StoryFigure = "parcel" | "reporting" | "photo" | "memo";

export interface StoryEpisode {
  id: string;
  when: string;
  org: string;
  role: string;
  title: string;
  text: string;
  lesson: string;
  figure: StoryFigure;
  stats?: { value: string; label: string }[];
}

export const STORY: StoryEpisode[] = [
  {
    id: "chapter-land",
    when: "2011–2018",
    org: "City Asset Management LLC",
    role: "Director, Asset Management",
    title: "The land was already ours. Should we invest in it again?",
    text:
      "I worked on a land portfolio of more than 15,000 hectares and structured joint ventures with homebuilders. A sale and a partnership can look equally attractive on paper. They leave the owner with very different responsibilities. I wanted to know how much control we would keep, what additional capital we might need and how long we could afford to wait.",
    lesson: "A sale and a partnership can look equal on paper. They ask very different things of the owner.",
    figure: "parcel",
  },
  {
    id: "chapter-tempo",
    when: "",
    org: "Tempo",
    role: "Portfolio oversight",
    title: "Getting ten managers to speak the same language",
    text:
      "At Tempo, I oversaw a $250M+ multifamily and mixed-use portfolio across 11 states. With about 50 properties, 5,000+ units and more than ten property management firms, the definition of a number mattered. I established common reporting standards with our GP partners and worked with managers on occupancy, expenses and stabilization. The point of the review was to leave with a decision, a name and a date.",
    lesson: "If a number can mean two things, it will. Agree on the definition before the meeting.",
    figure: "reporting",
    stats: [
      { value: "$250M+", label: "portfolio value" },
      { value: "~50", label: "properties" },
      { value: "5,000+", label: "units" },
    ],
  },
  {
    id: "chapter-wainbridge",
    when: "2021–2023",
    org: "Wainbridge Capital",
    role: "Director of Development",
    title: "The expensive decisions happen while the drawings are still a sketch",
    text:
      "I worked on development, including the early planning of a Caribbean resort. At that stage every choice looks small — a layout, a phase, a date — and nobody is tired of the project yet. Years later those choices show up in the budget, the schedule and the financing.",
    lesson: "Settle what matters most before it becomes expensive to change.",
    figure: "photo",
  },
  {
    id: "chapter-foxridge",
    when: "Now",
    org: "FoxRidge Equity Partners",
    role: "Co-Founder & Managing Partner",
    title: "Building the business behind the deal",
    text:
      "At FoxRidge, my partners and I had to decide what would make us pass on a deal before we fell in love with one. I helped build our underwriting process, broker relationships and approach to equity partnerships. We focus on multifamily investments in Texas and South Florida. One of the first things I want to establish with a partner is how we’ll make decisions when the plan changes.",
    lesson: "Decide what would make you pass on a deal before you fall in love with one.",
    figure: "memo",
  },
];

/* ------------------------------------------------------------------ */

export interface Product {
  id: "next-move" | "owner";
  no: string;
  name: string;
  duration: string;
  forWhom: string;
  line: string;
  steps: [string, string][];
  weeks?: { no: string; title: string }[];
  results?: string[];
  price: string;
  cta: string;
  featured?: boolean;
}

export const PRODUCTS: Product[] = [
  {
    id: "next-move",
    no: "01",
    name: "The Next Move",
    duration: "90-minute private strategy session",
    forWhom: "For an executive or a founder.",
    line: "Bring one decision you’ve been putting off.",
    steps: [
      ["Before the call", "You send a short note: the decision, the options you see and what makes it hard."],
      ["On the call", "We compare the options, name the assumptions and test the ones carrying the most weight."],
      ["You leave with", "A one-page action plan for the next 30 days."],
    ],
    price: "Price on request",
    cta: "Discuss my next move",
  },
  {
    id: "owner",
    no: "02",
    name: "Think Like an Owner",
    duration: "8 weeks of one-on-one mentoring",
    forWhom: "For someone stepping up — into a bigger role, a partnership or a business of their own.",
    line: "Eight weeks to move from doing the work to owning the outcome.",
    steps: [],
    weeks: [
      { no: "01", title: "Current position and goals" },
      { no: "02", title: "Ownership and accountability" },
      { no: "03", title: "Competitive advantage" },
      { no: "04", title: "Relationships" },
      { no: "05", title: "Capital and risk" },
      { no: "06", title: "Partners and negotiation" },
      { no: "07", title: "Systems and AI" },
      { no: "08", title: "Your 12-month plan" },
    ],
    results: [
      "A decision map — what you’re deciding, by when, and what would change your mind",
      "One difficult conversation, prepared and practiced before you have it",
      "A personal 12-month plan you can explain to a partner or a board",
    ],
    price: "Price on request",
    cta: "Explore mentoring",
    featured: true,
  },
];

export const FUTURE_FORMATS = [
  "Founder’s Table — a small group of founders working through decisions together. Not open yet.",
  "Ongoing advisory — a continuing arrangement after a program. Not open yet.",
];

/* ------------------------------------------------------------------ */

/**
 * Video message slot next to the portrait.
 * To add the real recording: put the file in client/public/media/ and set
 *   video: "/media/message.mp4", poster: "/media/message-poster.jpg"
 * The card then plays the video instead of the written note. No fake play buttons.
 */
export const VIDEO_MESSAGE: { video: string | null; poster: string | null; note: string } = {
  video: null,
  poster: null,
  note: "At some point in your career, you realize that being good at your job and knowing what to do next are two very different things.",
};

/** Vertical clips — add a file per slug in client/public/media/ and set video. */
export const VIDEO_CLIPS: { slug: string; title: string; video: string | null }[] = [
  { slug: "terrible-partner", title: "A good friend can make a terrible business partner", video: null },
  { slug: "before-you-quit", title: "Before you quit, try selling it", video: null },
  { slug: "automate-first", title: "What I’d automate before hiring another employee", video: null },
];

export const EXTERNAL = {
  consultingPoint: "https://www.consulting-point.com/",
  foxridge: "https://www.foxridgeequity.com/",
} as const;
