export type ActivityOption = "Coffee" | "Dinner" | "Movie" | "Walk" | "Surprise";

export interface AnswerChoice {
  id: string;
  label: string;
  /** Short meme tag shown in the popup header, e.g. "EXHIBITED: AUDACITY" */
  reactionBadge: string;
  /** Funny contextual reaction shown after selecting this option */
  reactionTitle: string;
  reactionBody: string;
  /** Emoji or meme stamp displayed in the reaction popup */
  reactionEmoji: string;
}

export interface InvestigationQuestion {
  id: string;
  exhibitCode: string;
  prompt: string;
  subnote?: string;
  choices: [AnswerChoice, AnswerChoice, AnswerChoice] | AnswerChoice[];
}

export interface InvestigationConfig {
  caseNumber: string;
  title: string;
  subtitle: string;
  smallText: string;
  enterCta: string;
  loadingMessages: {
    toInterrogation: string[];
    toVerdict: string[];
  };
  questions: InvestigationQuestion[];
  verdict: {
    eyebrow: string;
    heading: string;
    question: string;
    yesLabel: string;
    noLabel: string;
  };
  yesEnding: {
    stamp: string;
    heading: string;
    subtitle: string;
    cta: string;
    activities: ActivityOption[];
    finalMessage: string;
  };
  noEnding: {
    stamp: string;
    heading: string;
    subtitle: string;
    smallText: string;
    buttonLabel: string;
  };
}

/**
 * Editable configuration for the entire investigation flow.
 * Add, remove, or customize questions, choices, and meme reactions here.
 */
export const INVESTIGATION_CONFIG: InvestigationConfig = {
  caseNumber: "CASE #404",
  title: "WHERE HAVE YOU BEEN?!",
  subtitle:
    "A very important investigation regarding your suspicious disappearance.",
  smallText: "Case #404: Reply Not Found",
  enterCta: "ENTER THE INVESTIGATION",
  loadingMessages: {
    toInterrogation: [
      "Gathering evidence...",
      "Consulting the FBI...",
      "Checking last-seen timestamps...",
    ],
    toVerdict: [
      "Analyzing your alibi...",
      "Cross-referencing read receipts...",
      "Summoning the courtroom jury...",
    ],
  },
  questions: [
    {
      id: "q1-alive",
      exhibitCode: "EXHIBIT 01 // PROOF OF LIFE",
      prompt: "Are you alive or should I contact the FBI?",
      subnote: "Checking pulse before filing a missing persons report.",
      choices: [
        {
          id: "alive",
          label: "I'm alive 💀",
          reactionBadge: "STATUS: BREATHING",
          reactionEmoji: "🕵️‍♂️",
          reactionTitle: "Good. Call off the helicopter.",
          reactionBody:
            "Glad to know you didn't join witness protection. Your phone battery clearly survived though.",
        },
        {
          id: "barely",
          label: "Barely.",
          reactionBadge: "STATUS: LOW BATTERY",
          reactionEmoji: "🪫",
          reactionTitle: "Dramatic. Very editorial.",
          reactionBody:
            "Honestly, same. Still doesn't explain how you watched 14 Reels and missed one text.",
        },
        {
          id: "business",
          label: "Mind your business.",
          reactionBadge: "SUSPECT: UNCOOPERATIVE",
          reactionEmoji: "🚨",
          reactionTitle: "Whoa, hostile witness.",
          reactionBody:
            "Noted in the official transcript. Bold strategy for someone currently on trial.",
        },
      ],
    },
    {
      id: "q2-response-time",
      exhibitCode: "EXHIBIT 02 // RESPONSE LATENCY",
      prompt: "How long does it take to reply to one message?",
      subnote: "Please answer under penalty of screenshot.",
      choices: [
        {
          id: "two-mins",
          label: "2 minutes.",
          reactionBadge: "LIE DETECTOR: 🚨",
          reactionEmoji: "🧢",
          reactionTitle: "The cap on this statement is astronomical.",
          reactionBody:
            "2 minutes in dog years maybe. We have timestamps, ma'am.",
        },
        {
          id: "business-days",
          label: "A few business days.",
          reactionBadge: "HONESTY: 10/10",
          reactionEmoji: "📬",
          reactionTitle: "At least she admits it.",
          reactionBody:
            "Thank you for treating my text like a DMV application. Submitting a follow-up ticket now.",
        },
        {
          id: "investigating",
          label: "I'm currently investigating this myself.",
          reactionBadge: "PLOT TWIST",
          reactionEmoji: "🔍",
          reactionTitle: "Internal affairs has entered the chat.",
          reactionBody:
            "Let me know when your task force publishes its findings. I'll wait. (Clearly I'm good at waiting.)",
        },
      ],
    },
    {
      id: "q3-miss-talking",
      exhibitCode: "EXHIBIT 03 // MOTIVE CHECK",
      prompt: "Do you actually miss talking to me?",
      subnote: "Careful. Everything you click can be used in brunch conversation.",
      choices: [
        {
          id: "obviously",
          label: "Obviously.",
          reactionBadge: "EVIDENCE: PROMISING",
          reactionEmoji: "👀",
          reactionTitle: "Interesting way of showing it.",
          reactionBody:
            "Telepathy doesn't show up in iMessage, just so we're clear. But I'll allow it.",
        },
        {
          id: "sometimes",
          label: "Sometimes.",
          reactionBadge: "STATUS: LUKEWARM",
          reactionEmoji: "☕",
          reactionTitle: "Respect the brutal honesty.",
          reactionBody:
            "Fair enough. Nobody misses anyone 24/7 unless they owe them money.",
        },
        {
          id: "next-question",
          label: "Next question, detective.",
          reactionBadge: "PLEADING THE 5TH",
          reactionEmoji: "🕶️",
          reactionTitle: "Very mysterious. Very guarded.",
          reactionBody:
            "Declining to answer is legally suspicious, by the way. Moving right along.",
        },
      ],
    },
    {
      id: "q4-hobby",
      exhibitCode: "EXHIBIT 04 // CAREER PATH",
      prompt: "Is ignoring me a new hobby or are you going professional?",
      subnote: "Asking for Olympic committee scouting purposes.",
      choices: [
        {
          id: "talent",
          label: "It's a talent.",
          reactionBadge: "GOLD MEDALIST",
          reactionEmoji: "🏆",
          reactionTitle: "Elite-level ghosting mechanics.",
          reactionBody:
            "Honestly, the discipline to see a notification and just let it marinate? Unmatched.",
        },
        {
          id: "sorry",
          label: "I'm sorry 😂",
          reactionBadge: "PLEA BARGAIN",
          reactionEmoji: "🤝",
          reactionTitle: "Apology tentatively accepted.",
          reactionBody:
            "A laughing-crying emoji counts as 40% of a real apology in this jurisdiction.",
        },
        {
          id: "no-comment",
          label: "No comment.",
          reactionBadge: "PR TRAINED",
          reactionEmoji: "🎙️",
          reactionTitle: "Did your publicist write that?",
          reactionBody:
            "Smooth. Very celebrity scandal press conference of you.",
        },
      ],
    },
    {
      id: "q5-serious",
      exhibitCode: "EXHIBIT 05 // REAL TALK",
      prompt: "Okay, seriously... what's going on?",
      subnote: "Jokes aside for 10 seconds. Straight answer goes in the file.",
      choices: [
        {
          id: "busy",
          label: "I've been busy.",
          reactionBadge: "FILE NOTE: RECORDED",
          reactionEmoji: "🗓️",
          reactionTitle: "Fair. Life gets chaotic.",
          reactionBody:
            "Totally get it—calendars can be ruthless. Appreciate you actually saying so.",
        },
        {
          id: "space",
          label: "I needed some space.",
          reactionBadge: "FILE NOTE: RESPECTED",
          reactionEmoji: "🌬️",
          reactionTitle: "Totally valid.",
          reactionBody:
            "Everyone needs breathing room. Thank you for being upfront instead of just vanishing.",
        },
        {
          id: "explain",
          label: "I don't know how to explain it.",
          reactionBadge: "FILE NOTE: UNDERSTOOD",
          reactionEmoji: "💭",
          reactionTitle: "Honest answer accepted.",
          reactionBody:
            "You don't need a whole TED Talk. One final question to settle the case.",
        },
      ],
    },
  ],
  verdict: {
    eyebrow: "COURTROOM SESSION // FINAL VERDICT",
    heading: "ENOUGH WITH THE NONSENSE.",
    question: "Do you actually want to continue this thing between us?",
    yesLabel: "YES, WHY NOT 😂",
    noLabel: "NO, CASE CLOSED 💀",
  },
  yesEnding: {
    stamp: "CASE RESOLVED // SEASON 2 GREENLIT",
    heading: "THE SUSPECT HAS AGREED TO ANOTHER EPISODE.",
    subtitle: "Well, look who's finally making an appearance.",
    cta: "LET'S PLAN A DATE",
    activities: ["Coffee", "Dinner", "Movie", "Walk", "Surprise"],
    finalMessage: "Appointment successfully scheduled. Try not to disappear. 😂",
  },
  noEnding: {
    stamp: "ARCHIVE // CASE CLOSED",
    heading: "WELL, LADIES AND GENTLEMEN, WE'VE LOST THIS ONE.",
    subtitle: "Case closed. No further questions.",
    smallText: "At least we got an answer. Take care.",
    buttonLabel: "CLOSE CASE",
  },
};
