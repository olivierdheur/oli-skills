export type FaqItem = {
  question: string;
  answer: string;
};

export const FAQ_ITEMS: readonly FaqItem[] = [
  {
    question: "Do these work outside Claude Code?",
    answer:
      "Yes. Skills Mixer uses the shared Agent Skills SKILL.md format. The same skill works in Cursor, Claude Code, Codex, Gemini CLI, GitHub Copilot, OpenCode, and other agents that load that format.",
  },
  {
    question: "What is a skill?",
    answer:
      "A folder with a SKILL.md file: when to use it, plus the steps the agent should follow. Some skills also ship references or scripts. The agent loads a skill only when the task matches.",
  },
  {
    question: "Where do installed files go?",
    answer:
      "npx oli-skills install writes skills into .skills/ in your project. Cursor can also use .cursor/skills/ and the rule created by npx oli-skills init. Claude Code uses .claude/skills/. Codex uses .codex/skills/ and .agents/skills/. If another agent only watches its own folder, copy the skill folder there. The SKILL.md stays the same.",
  },
  {
    question: "Skill vs prompt?",
    answer:
      "A prompt is one-shot instructions in chat. A skill is a reusable playbook on disk that the agent can load again for matching work.",
  },
  {
    question: "Is it safe to install?",
    answer:
      "A skill runs with your agent's permissions. Read the SKILL.md (and any scripts) before you install. A listing on Skills Mixer is not a security audit or an endorsement.",
  },
  {
    question: "Browse, pack, or stack?",
    answer:
      "Browse to search or filter. Open a pack for one source collection. Open a stack for a job-shaped set.",
  },
  {
    question: "Who is it for?",
    answer:
      "Vibecoders, indie hackers, and people shipping with Cursor, Claude Code, Codex, GitHub Copilot, or another agent that reads SKILL.md. A project and an agent are enough.",
  },
  {
    question: "Do I need to code?",
    answer:
      "No. Pick the skills, run one install command, and tell the agent to read the file. The skill is instructions for the agent.",
  },
  {
    question: "Is it free?",
    answer:
      "Yes. The catalog and npx oli-skills are free. A skill can still tell the agent to use a paid tool you already have.",
  },
  {
    question: "How many skills should I load?",
    answer:
      "Install the ones for the job in front of you, and load one to three in a chat. Installing the whole catalog is possible, and it is too much context for one task.",
  },
  {
    question: "Can I write my own?",
    answer:
      "Yes. Use Create a skill. A skill is a folder with a SKILL.md. You can keep it in your project and never publish it.",
  },
  {
    question: "Will this change my agent?",
    answer:
      "No. Install only copies files into the project. The agent uses a skill when you ask it to read one.",
  },
];

export function faqPageJsonLd() {
  return {
    "@type": "FAQPage",
    mainEntity: FAQ_ITEMS.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: item.answer,
      },
    })),
  };
}
