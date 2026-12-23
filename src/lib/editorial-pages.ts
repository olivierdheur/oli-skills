export type GuideSection = {
  heading: string;
  paragraphs: readonly string[];
};

export type GuideLink = {
  href: string;
  label: string;
};

export type GuidePage = {
  slug: string;
  title: string;
  description: string;
  h1: string;
  answer: string;
  sections: readonly GuideSection[];
  related: readonly GuideLink[];
};

export type InstallPage = GuidePage & {
  folders: readonly string[];
  docsUrl?: string;
};

export type TopicPage = {
  slug: string;
  category: string;
  title: string;
  description: string;
  h1: string;
  intro: string;
  related: readonly GuideLink[];
};

export type CompareRow = {
  point: string;
  mixer: string;
  other: string;
};

export type ComparePage = GuidePage & {
  otherName: string;
  checkedOn: string;
  rows: readonly CompareRow[];
};

export const LEARN_PAGES: readonly GuidePage[] = [
  {
    slug: "agent-skill",
    title: "What is an agent skill?",
    description:
      "An agent skill is a SKILL.md folder an agent loads when the task matches. Browse Skills Mixer and install it with npx oli-skills.",
    h1: "What is an agent skill?",
    answer:
      "An agent skill is a folder with a SKILL.md file. The file says when to use the skill and the steps the agent should follow. The agent loads it only when the task matches. Skills Mixer lists these folders and installs the ones you pick with npx oli-skills.",
    sections: [
      {
        heading: "What sits in the folder",
        paragraphs: [
          "The required file is SKILL.md. Some skills also ship references or scripts. Read those files before you install, because the skill runs with your agent's permissions.",
          "A listing on Skills Mixer is not a security audit. The page shows the skill's own text and, when the skill names one, a link to the upstream repo.",
        ],
      },
      {
        heading: "How you install one",
        paragraphs: [
          "Run npx oli-skills install and the skill name inside the project. The files land in .skills/. If your agent only watches its own folder, copy the skill folder there. Load one to three skills for the task, then stop.",
        ],
      },
    ],
    related: [
      { href: "/learn/skill-md", label: "What is SKILL.md?" },
      { href: "/install", label: "Install by agent" },
      { href: "/packs", label: "Skill packs" },
    ],
  },
  {
    slug: "skill-md",
    title: "What is SKILL.md?",
    description:
      "SKILL.md is the file inside a skill folder: when to use the skill, then the steps. The same file works in Cursor, Claude Code, and Codex.",
    h1: "What is SKILL.md?",
    answer:
      "SKILL.md is the file inside a skill folder. It starts with a name and a description of when to use the skill, then the steps the agent should follow. The same file works in Cursor, Claude Code, Codex, and other agents that read this format. Skills Mixer publishes the file on each skill page.",
    sections: [
      {
        heading: "What the file is for",
        paragraphs: [
          "The description tells the agent when the skill applies. The body tells it what to do. Some files point at extra markdown in the same folder. Those extra pages on Skills Mixer are not separate catalog entries.",
        ],
      },
      {
        heading: "Where the file goes after install",
        paragraphs: [
          "npx oli-skills install writes the folder to .skills/ in the project. Cursor can also use .cursor/skills/ and the rule from npx oli-skills init. Claude Code reads .claude/skills/. Codex reads .codex/skills/ and .agents/skills/.",
        ],
      },
    ],
    related: [
      { href: "/learn/agent-skill", label: "What is an agent skill?" },
      { href: "/learn/skill-vs-prompt", label: "Skill vs prompt" },
      { href: "/install/cursor", label: "Install for Cursor" },
    ],
  },
  {
    slug: "skill-vs-prompt",
    title: "Skill vs prompt",
    description:
      "A prompt is one-shot instructions in a chat. A skill is a reusable SKILL.md playbook on disk. Install it with npx oli-skills.",
    h1: "Skill vs prompt",
    answer:
      "A prompt is one-shot instructions in a chat. A skill is a reusable playbook on disk that the agent can load again when the task matches. You can paste a prompt once. You install a skill, then ask the agent to read that SKILL.md for the next job of the same kind.",
    sections: [
      {
        heading: "When a prompt is enough",
        paragraphs: [
          "Use a prompt for a one-off instruction that you will not repeat. Nothing is saved, and the next chat does not have it unless you paste it again.",
        ],
      },
      {
        heading: "When a skill is the better fit",
        paragraphs: [
          "Use a skill for a workflow you want the agent to follow the same way next time: a review, a launch checklist, a draft. Install the skill, then tell the agent to read the file. You do not need to paste the whole playbook into the chat.",
        ],
      },
    ],
    related: [
      { href: "/learn/agent-skill", label: "What is an agent skill?" },
      { href: "/learn/skill-md", label: "What is SKILL.md?" },
      { href: "/", label: "Browse the catalog" },
    ],
  },
  {
    slug: "skill-pack",
    title: "What is a skill pack?",
    description:
      "A pack is every skill from one source, such as Agency or GTM. Open the pack, then install with npx oli-skills.",
    h1: "What is a skill pack?",
    answer:
      "A pack is every skill from one source, such as Agency, GTM, or Claude Legal. Open a pack when you want that author's or topic's set. You can install the whole pack or open one skill and install only that name with npx oli-skills.",
    sections: [
      {
        heading: "Pack vs stack",
        paragraphs: [
          "A pack follows the source. A stack follows a job, and it pulls a few skills from more than one source. Use a pack to read one collection. Use a stack when you already know the job.",
        ],
      },
    ],
    related: [
      { href: "/packs", label: "All skill packs" },
      { href: "/learn/template-stack", label: "What is a template stack?" },
      { href: "/topics", label: "Skills by topic" },
    ],
  },
  {
    slug: "template-stack",
    title: "What is a template stack?",
    description:
      "A template stack is a small set of skills for one job, such as a launch or a security review. Install the ones you need with npx oli-skills.",
    h1: "What is a template stack?",
    answer:
      "A stack is a small set of skills for one job, such as a SaaS launch or a security review. It is shorter than a pack. Open the stack, read the skill names, and install the ones that match the job in front of you.",
    sections: [
      {
        heading: "How to use a stack",
        paragraphs: [
          "Each stack page lists capabilities and recipes for the job. You do not have to install every skill. Pick the capability that matches, run npx oli-skills stacks install with that capability, and ask the agent to read one skill at a time.",
        ],
      },
    ],
    related: [
      { href: "/stacks", label: "All template stacks" },
      { href: "/stacks/saas-launch", label: "SaaS Launch stack" },
      { href: "/learn/skill-pack", label: "What is a skill pack?" },
    ],
  },
];

export const INSTALL_PAGES: readonly InstallPage[] = [
  {
    slug: "cursor",
    title: "Install agent skills in Cursor",
    description:
      "Install a Skills Mixer skill for Cursor with npx oli-skills install. Cursor reads .cursor/skills/ and the rule from npx oli-skills init.",
    h1: "Install agent skills in Cursor",
    answer:
      "Cursor reads project skills from .cursor/skills/ and from the rule that npx oli-skills init writes. Install a named skill with npx oli-skills install, then ask Cursor to read the SKILL.md. Load one to three skills for the task, then stop.",
    folders: [".skills/<name>/", ".cursor/skills/<name>/"],
    sections: [
      {
        heading: "Commands",
        paragraphs: [
          "npx oli-skills init writes the catalog files to .skills/ and adds a Cursor rule. npx oli-skills install <name> writes one skill. If you already have the files in .skills/, copy that folder into .cursor/skills/ when you want Cursor to load it from the path it watches.",
        ],
      },
      {
        heading: "After install",
        paragraphs: [
          "Tell Cursor to read the SKILL.md, for example Read .skills/marketing/cro/SKILL.md. The skill is instructions. It does not change Cursor until you ask the agent to use it.",
        ],
      },
    ],
    related: [
      { href: "/stacks/saas-launch", label: "SaaS Launch stack" },
      { href: "/stacks/security-audit", label: "Security Audit stack" },
      { href: "/install/claude-code", label: "Install for Claude Code" },
    ],
  },
  {
    slug: "claude-code",
    title: "Install agent skills in Claude Code",
    description:
      "Claude Code reads .claude/skills/. Install with npx oli-skills install, then copy the skill folder there if Claude Code does not read .skills/.",
    h1: "Install agent skills in Claude Code",
    answer:
      "Claude Code reads skills from .claude/skills/ in the project. npx oli-skills install writes the folder to .skills/. Copy that folder into .claude/skills/ when Claude Code is not reading .skills/ on its own. Then ask it to read the SKILL.md for the job.",
    folders: [".skills/<name>/", ".claude/skills/<name>/"],
    sections: [
      {
        heading: "Commands",
        paragraphs: [
          "Run npx oli-skills install and the skill name in the project. The SKILL.md is the same file Cursor and Codex read. Claude Code does not need the Cursor rule that npx oli-skills init creates.",
        ],
      },
    ],
    related: [
      { href: "/stacks/content-creator", label: "Content Creator stack" },
      { href: "/stacks/devops-cloud", label: "DevOps & Cloud stack" },
      { href: "/install/codex", label: "Install for Codex" },
    ],
  },
  {
    slug: "codex",
    title: "Install agent skills in Codex",
    description:
      "Codex reads .codex/skills/ and .agents/skills/. Install with npx oli-skills install, then copy the folder if Codex does not read .skills/.",
    h1: "Install agent skills in Codex",
    answer:
      "Codex reads skills from .codex/skills/ and from .agents/skills/. npx oli-skills install writes the folder to .skills/ in the project. Copy it into the folder Codex watches, then ask Codex to read the SKILL.md. The file is the same one the other agents use.",
    folders: [".skills/<name>/", ".codex/skills/<name>/", ".agents/skills/<name>/"],
    sections: [
      {
        heading: "Commands",
        paragraphs: [
          "Run npx oli-skills install and the skill name. You do not need the Cursor rule from npx oli-skills init. If both .codex/skills/ and .agents/skills/ are in use, one copy in the folder your Codex setup already reads is enough.",
        ],
      },
    ],
    related: [
      { href: "/stacks/consultant-toolkit", label: "Consultant Toolkit stack" },
      { href: "/stacks/market-research", label: "Market Research stack" },
      { href: "/install/copilot", label: "Install for GitHub Copilot" },
    ],
  },
  {
    slug: "copilot",
    title: "Install agent skills in GitHub Copilot",
    description:
      "GitHub Copilot reads .github/skills/, .claude/skills/, or .agents/skills/. Install with npx oli-skills, then copy the skill folder there.",
    h1: "Install agent skills in GitHub Copilot",
    answer:
      "GitHub Copilot reads project skills from .github/skills/, .claude/skills/, or .agents/skills/. npx oli-skills install writes the folder to .skills/. Copy it into one of those directories, keeping the SKILL.md inside the skill folder. Personal skills can live in ~/.copilot/skills/ or ~/.agents/skills/.",
    folders: [
      ".github/skills/<name>/",
      ".claude/skills/<name>/",
      ".agents/skills/<name>/",
      "~/.copilot/skills/<name>/",
    ],
    docsUrl:
      "https://docs.github.com/en/copilot/how-tos/copilot-on-github/customize-copilot/customize-cloud-agent/add-skills",
    sections: [
      {
        heading: "What GitHub documents",
        paragraphs: [
          "GitHub's docs say Copilot cloud agent, Copilot code review, the Copilot CLI, and agent mode in Visual Studio Code can load agent skills. Project skills go in .github/skills, .claude/skills, or .agents/skills. Personal skills go in ~/.copilot/skills or ~/.agents/skills. Supported locations depend on the surface, so check the docs for the Copilot product you use.",
        ],
      },
      {
        heading: "Commands",
        paragraphs: [
          "Run npx oli-skills install and the skill name. Then copy the installed folder so the path ends in the skill name and contains SKILL.md, for example .github/skills/cro/SKILL.md. Ask Copilot to read that file for the task.",
        ],
      },
    ],
    related: [
      { href: "/stacks/ecommerce-growth", label: "E-commerce Growth stack" },
      { href: "/stacks/startup-legal", label: "Startup Legal stack" },
      { href: "/learn/skill-md", label: "What is SKILL.md?" },
    ],
  },
];

export const TOPIC_PAGES: readonly TopicPage[] = [
  {
    slug: "seo",
    category: "Marketing > SEO",
    title: "Agent skills for SEO",
    description:
      "SEO agent skills for audits, on-page edits, and technical checks. Read the SKILL.md, then install the one that matches the job with npx oli-skills.",
    h1: "Agent skills for SEO",
    intro:
      "These skills tell an agent how to review a site, a page, or a search task. They are instructions, not a rank tracker and not a promise of traffic. Install the skill whose description matches the job, such as an audit or a content brief, and leave the rest unloaded.",
    related: [
      { href: "/topics/content", label: "Content skills" },
      { href: "/stacks/ecommerce-growth", label: "E-commerce Growth stack" },
      { href: "/compare/skills-sh", label: "Skills Mixer and skills.sh" },
    ],
  },
  {
    slug: "content",
    category: "Marketing > Content",
    title: "Agent skills for content",
    description:
      "Content agent skills for briefs, drafts, and edits. Install the skill that matches the piece with npx oli-skills.",
    h1: "Agent skills for content",
    intro:
      "These skills cover briefs, drafts, edits, and repurposing. Each one is a playbook for a kind of piece. Pick the skill that names the format you are writing, install that name, and ask the agent to read the SKILL.md before it drafts.",
    related: [
      { href: "/topics/seo", label: "SEO skills" },
      { href: "/topics/email", label: "Email skills" },
      { href: "/stacks/content-creator", label: "Content Creator stack" },
    ],
  },
  {
    slug: "video",
    category: "Media > Video generation",
    title: "Agent skills for AI video",
    description:
      "AI video agent skills for scripts and tools such as Runway, Luma, Kling, and HeyGen. Install the tool you already use with npx oli-skills.",
    h1: "Agent skills for AI video",
    intro:
      "These skills cover generated video, short scripts, and named tools such as Runway, Luma, Kling, and HeyGen. Install the skill for the tool you already have. A skill can still tell the agent to use a paid product. The catalog itself is free.",
    related: [
      { href: "/stacks/ai-video-creator", label: "AI Video Creator stack" },
      { href: "/topics/social", label: "Social content skills" },
      { href: "/packs", label: "Browse packs" },
    ],
  },
  {
    slug: "legal",
    category: "Legal > Practice support",
    title: "Legal agent skills",
    description:
      "Practice-support agent skills for intake, drafting, and review. They are workflows for an agent, not legal advice. Install with npx oli-skills.",
    h1: "Legal agent skills",
    intro:
      "These are practice-support workflows for intake, drafting, and review. They tell an agent how to structure the work. They are not legal advice, and a listing is not a review by a lawyer. Read the SKILL.md, including any scripts, before you install.",
    related: [
      { href: "/topics/compliance", label: "Compliance skills" },
      { href: "/stacks/startup-legal", label: "Startup Legal stack" },
      { href: "/packs", label: "Legal packs" },
    ],
  },
  {
    slug: "sales",
    category: "Business > Sales",
    title: "Agent skills for sales",
    description:
      "Sales agent skills for outreach, qualification, and call prep. Install the skill that matches the conversation with npx oli-skills.",
    h1: "Agent skills for sales",
    intro:
      "These skills cover outreach, enablement, qualification, and call prep. Install the one that matches the conversation you are about to have. They do not send email or update a CRM unless the skill's own file says it uses a tool you have already connected.",
    related: [
      { href: "/topics/launch", label: "Launch and pricing skills" },
      { href: "/stacks/saas-launch", label: "SaaS Launch stack" },
      { href: "/stacks/consultant-toolkit", label: "Consultant Toolkit stack" },
    ],
  },
  {
    slug: "strategy",
    category: "Business > Strategy",
    title: "Agent skills for strategy",
    description:
      "Strategy agent skills for options, pricing, and decision memos. Install the skill that matches the decision with npx oli-skills.",
    h1: "Agent skills for strategy",
    intro:
      "These skills are for options, pricing, and decision memos. Use one when you want a structured recommendation from material you already have. They are not a substitute for the numbers, customers, or constraints you still need to supply. Open a stack when you want a shorter set for one decision.",
    related: [
      { href: "/topics/finance", label: "Finance skills" },
      { href: "/topics/sales", label: "Sales skills" },
      { href: "/stacks/market-research", label: "Market Research stack" },
    ],
  },
  {
    slug: "launch",
    category: "Marketing > Launch & pricing",
    title: "Agent skills for a product launch",
    description:
      "Launch and pricing agent skills for positioning and a launch sequence. Install a small set with npx oli-skills, or open the SaaS Launch stack.",
    h1: "Agent skills for a product launch",
    intro:
      "These skills cover positioning, pricing pages, and a launch sequence. The SaaS Launch stack is a shorter set if you do not want the whole category. Install the names that match the page or the decision in front of you.",
    related: [
      { href: "/stacks/saas-launch", label: "SaaS Launch stack" },
      { href: "/topics/strategy", label: "Strategy skills" },
      { href: "/topics/content", label: "Content skills" },
    ],
  },
  {
    slug: "analytics",
    category: "Marketing > Analytics",
    title: "Agent skills for analytics",
    description:
      "Analytics agent skills for tracking plans, funnels, and reading numbers you already have. Install with npx oli-skills.",
    h1: "Agent skills for analytics",
    intro:
      "These skills help an agent plan tracking, read a funnel, or question a metric. They do not connect to your analytics account by themselves. Install the skill that matches the question, and give the agent the numbers or the access the skill asks for.",
    related: [
      { href: "/topics/seo", label: "SEO skills" },
      { href: "/stacks/ecommerce-growth", label: "E-commerce Growth stack" },
      { href: "/topics/finance", label: "Finance skills" },
    ],
  },
  {
    slug: "finance",
    category: "Business > Finance",
    title: "Agent skills for finance",
    description:
      "Finance agent skills for memos, models, and checks on numbers you provide. Install the matching skill with npx oli-skills.",
    h1: "Agent skills for finance",
    intro:
      "These skills cover memos, model checks, and reviews of numbers you provide. They do not pull live market data unless that skill's file says so. Read the file before you install, and treat the output as a draft you still have to check.",
    related: [
      { href: "/topics/strategy", label: "Strategy skills" },
      { href: "/topics/analytics", label: "Analytics skills" },
      { href: "/stacks/consultant-toolkit", label: "Consultant Toolkit stack" },
    ],
  },
  {
    slug: "email",
    category: "Marketing > Email",
    title: "Agent skills for email",
    description:
      "Email agent skills for sequences, newsletters, and lifecycle mail. Install one skill for the campaign with npx oli-skills.",
    h1: "Agent skills for email",
    intro:
      "These skills are playbooks for sequences, newsletters, and lifecycle mail. Install one skill for the campaign you are writing. They do not send the mail. You still review the draft and use your own email tool. Pick the campaign you are writing now.",
    related: [
      { href: "/topics/content", label: "Content skills" },
      { href: "/topics/sales", label: "Sales skills" },
      { href: "/stacks/content-creator", label: "Content Creator stack" },
    ],
  },
  {
    slug: "compliance",
    category: "Legal > Regulatory compliance",
    title: "Agent skills for compliance",
    description:
      "Compliance agent skills for regulatory review workflows. A listing is not a certification. Read the SKILL.md, then install with npx oli-skills.",
    h1: "Agent skills for compliance",
    intro:
      "These skills aim at regulatory review and checks an agent can structure. A listing is not a certification, and the skill is not a compliance program. Read the SKILL.md and any scripts before you install, then keep a person responsible for the decision.",
    related: [
      { href: "/topics/legal", label: "Legal practice skills" },
      { href: "/stacks/startup-legal", label: "Startup Legal stack" },
      { href: "/stacks/security-audit", label: "Security Audit stack" },
    ],
  },
  {
    slug: "social",
    category: "Marketing > Social content",
    title: "Agent skills for social content",
    description:
      "Social agent skills for calendars, short-form scripts, and platform posting. Install the skill for the network you use with npx oli-skills.",
    h1: "Agent skills for social content",
    intro:
      "These skills cover calendars, short-form scripts, and platform-specific posting. They are playbooks for the agent, not scheduled posts. Install the skill for the network and the format you are publishing, then review the draft before it goes out. Pick the network you publish on.",
    related: [
      { href: "/topics/video", label: "AI video skills" },
      { href: "/topics/content", label: "Content skills" },
      { href: "/stacks/social-media-pro", label: "Social Media Pro stack" },
    ],
  },
];

const COMPARE_CHECKED_ON = "2026-12-15" as const;

export const COMPARE_PAGES: readonly ComparePage[] = [
  {
    slug: "skills-sh",
    title: "Skills Mixer and skills.sh",
    description:
      "skills.sh installs with npx skills add owner/repo and shows install counts. Skills Mixer hosts SKILL.md and installs a named skill with npx oli-skills.",
    h1: "Skills Mixer and skills.sh",
    otherName: "skills.sh",
    checkedOn: COMPARE_CHECKED_ON,
    answer:
      "skills.sh is the directory behind npx skills add owner/repo. Its public leaderboard shows install counts. Skills Mixer hosts each skill's SKILL.md and installs a chosen name with npx oli-skills. Skills Mixer does not show install counts or a safety verdict.",
    rows: [
      {
        point: "Install command",
        mixer: "npx oli-skills install <name>",
        other: "npx skills add <owner/repo>",
      },
      {
        point: "What you pick",
        mixer: "A skill name from this catalog",
        other: "A GitHub owner and repo",
      },
      {
        point: "Page content",
        mixer: "The skill's own SKILL.md, on the page",
        other: "A directory listing and install counts",
      },
      {
        point: "Install counts",
        mixer: "Not shown",
        other: "Shown on the leaderboard",
      },
      {
        point: "Price of the directory",
        mixer: "Free",
        other: "Free to browse and install",
      },
    ],
    sections: [
      {
        heading: "What we checked",
        paragraphs: [
          "On 15 Dec 2026, skills.sh called itself the Agent Skills Directory and showed the command npx skills add <owner/repo>. The leaderboard listed install counts, including find-skills from vercel-labs/skills at 4.8 million installs.",
          "Use skills.sh when you want the Vercel skills CLI and a repo's install count. Use Skills Mixer when you want to read the SKILL.md here and install a named skill from this catalog.",
        ],
      },
    ],
    related: [
      { href: "/compare/qai", label: "Skills Mixer and QAI" },
      { href: "/compare/guildskills", label: "Skills Mixer and GuildSkills" },
      { href: "/learn/agent-skill", label: "What is an agent skill?" },
    ],
  },
  {
    slug: "qai",
    title: "Skills Mixer and QAI",
    description:
      "QAI lists skills with a pattern check and a QAI Index. Skills Mixer hosts the SKILL.md and does not publish a safety score. Checked 15 Dec 2026.",
    h1: "Skills Mixer and QAI",
    otherName: "QAI",
    checkedOn: COMPARE_CHECKED_ON,
    answer:
      "QAI publishes a large index with a pattern check and a QAI Index score. Skills Mixer is smaller, hosts the skill text, and does not score safety. On 15 Dec 2026, QAI's skills page said 15,330 skills from 545 repos, with data as of 8 Dec 2026.",
    rows: [
      {
        point: "Catalog size on the check date",
        mixer: "2,369 skills on skillsmixer.com",
        other: "15,330 skills from 545 repos, data as of 8 Dec 2026",
      },
      {
        point: "Safety signal",
        mixer: "None. Read the SKILL.md yourself. A listing is not an audit.",
        other: "A pattern check, plus a QAI Index that mixes adoption, quality, upkeep, and trust",
      },
      {
        point: "Skill text",
        mixer: "SKILL.md is on the skill page",
        other: "The page points at the source repo and summarizes checks",
      },
      {
        point: "Install",
        mixer: "npx oli-skills install <name>",
        other: "Install paths for Claude Code, Codex, and Cursor, from the skill's repo",
      },
    ],
    sections: [
      {
        heading: "A related audit-style catalog",
        paragraphs: [
          "ModelAtlas, checked the same day, said it had audited 18,389 skills and labeled them SAFE, CAUTION, or BLOCK (13,049 SAFE, 4,472 CAUTION, 868 BLOCK). That is a different site with an explicit verdict. Skills Mixer does not assign those labels.",
          "Use QAI or ModelAtlas when you want a published check. Use Skills Mixer when you want the skill text and a named install from this catalog. Neither page replaces reading the file before you install.",
        ],
      },
    ],
    related: [
      { href: "/compare/skills-sh", label: "Skills Mixer and skills.sh" },
      { href: "/compare/guildskills", label: "Skills Mixer and GuildSkills" },
      { href: "https://qai.io/skills", label: "QAI skills page" },
    ],
  },
  {
    slug: "guildskills",
    title: "Skills Mixer and GuildSkills",
    description:
      "GuildSkills says it indexes 195,000+ SKILL.md files. Skills Mixer hosts 2,369 skills and installs a chosen name with npx oli-skills. Checked 15 Dec 2026.",
    h1: "Skills Mixer and GuildSkills",
    otherName: "GuildSkills",
    checkedOn: COMPARE_CHECKED_ON,
    answer:
      "GuildSkills presents itself as a large registry of SKILL.md files, with a free unrated catalog and a paid quality score. Skills Mixer hosts a smaller catalog, shows each skill's text, and installs a chosen name with npx oli-skills. On 15 Dec 2026, GuildSkills' homepage said 195,000+ skills.",
    rows: [
      {
        point: "Size claimed on 15 Dec 2026",
        mixer: "2,369 skills",
        other: "195,000+ SKILL.md files",
      },
      {
        point: "Ranking",
        mixer: "Packs, stacks, and topics. No quality score.",
        other: "Free catalog is unrated. Pro unlocks a quality score.",
      },
      {
        point: "What the page shows",
        mixer: "The skill's SKILL.md",
        other: "A registry entry with source attribution",
      },
      {
        point: "Install",
        mixer: "npx oli-skills install <name>",
        other: "Per-agent install commands on the skill page",
      },
    ],
    sections: [
      {
        heading: "How to choose",
        paragraphs: [
          "A larger index finds more files. It also lists more skills you still have to read. Skills Mixer is for picking a small set and installing it with one command. GuildSkills is for searching a much wider mine of public SKILL.md files.",
          "The 195,000 figure is what GuildSkills published that day. This page does not re-count their index.",
        ],
      },
    ],
    related: [
      { href: "/compare/qai", label: "Skills Mixer and QAI" },
      { href: "/compare/skills-sh", label: "Skills Mixer and skills.sh" },
      { href: "/compare/cli-anything", label: "Skills Mixer and CLI-Anything Hub" },
      { href: "/topics", label: "Skills Mixer topics" },
    ],
  },
  {
    slug: "cli-anything",
    title: "Skills Mixer and CLI-Anything Hub",
    description:
      "CLI-Anything Hub installs agent-native CLIs. Skills Mixer installs SKILL.md playbooks. A job can need both. Checked 23 Dec 2026.",
    h1: "Skills Mixer and CLI-Anything Hub",
    otherName: "CLI-Anything Hub",
    checkedOn: "2026-12-23",
    answer:
      "CLI-Anything Hub is a registry of agent-native CLIs that operate software. Skills Mixer is a catalog of SKILL.md playbooks. Use Skills Mixer to install the instructions for a job. Use CLI-Hub when that job also needs a command-line tool. Skills Mixer does not install those CLIs.",
    rows: [
      {
        point: "What you install",
        mixer: "A SKILL.md folder, by slug, with npx oli-skills",
        other: "An agent-native CLI, with cli-hub install",
      },
      {
        point: "What a stack or matrix is",
        mixer: "A job split into capabilities, each with one to three skills",
        other: "A workflow matrix of capabilities and tool providers",
      },
      {
        point: "Paid tools",
        mixer: "A skill may tell the agent to use a paid tool you already have",
        other: "Some providers are cloud APIs that need a key and consent",
      },
      {
        point: "Price of the directory",
        mixer: "Free",
        other: "Free to browse. Individual tools can have their own licenses",
      },
    ],
    sections: [
      {
        heading: "When a job needs both",
        paragraphs: [
          "On 23 Dec 2026, CLI-Anything Hub published workflow matrices for video creation and image design. Those matrices already treat an agent skill as one provider kind. Skills Mixer video and image capabilities point at the matching CLI-Hub capability and do not run cli-hub install.",
          "Use Skills Mixer when you want the playbook. Use CLI-Anything Hub when the agent must drive the software. Read both the skill and the tool notes before a paid or local install.",
        ],
      },
    ],
    related: [
      { href: "/compare/skills-sh", label: "Skills Mixer and skills.sh" },
      { href: "/stacks/ai-video-creator", label: "AI Video Creator stack" },
      { href: "https://clianything.cc/", label: "CLI-Anything Hub" },
    ],
  },
];

export function learnPage(slug: string): GuidePage | undefined {
  return LEARN_PAGES.find((page) => page.slug === slug);
}

export function installPage(slug: string): InstallPage | undefined {
  return INSTALL_PAGES.find((page) => page.slug === slug);
}

export function topicPage(slug: string): TopicPage | undefined {
  return TOPIC_PAGES.find((page) => page.slug === slug);
}

export function comparePage(slug: string): ComparePage | undefined {
  return COMPARE_PAGES.find((page) => page.slug === slug);
}

export function editorialPaths(): string[] {
  return [
    "/learn",
    ...LEARN_PAGES.map((page) => `/learn/${page.slug}`),
    "/install",
    ...INSTALL_PAGES.map((page) => `/install/${page.slug}`),
    "/topics",
    ...TOPIC_PAGES.map((page) => `/topics/${page.slug}`),
    "/compare",
    ...COMPARE_PAGES.map((page) => `/compare/${page.slug}`),
  ];
}

export function installSkillDocument(): string {
  const lines = [
    "---",
    "name: skills-mixer",
    "description: When the user wants to find or install an Agent Skill for Cursor, Claude Code, Codex, Copilot, or another agent that reads SKILL.md. Search Skills Mixer, install by slug with npx oli-skills, then read that SKILL.md.",
    "---",
    "",
    "# Skills Mixer",
    "",
    "Skills Mixer is a free catalog of Agent Skills (SKILL.md) for Cursor, Claude Code, Codex, and other agents. Install a chosen set with npx oli-skills.",
    "",
    "## Agent sequence",
    "",
    "1. If the user named a skill, resolve it to a slug.",
    "2. If they named a job, run `npx oli-skills can \"<job>\" --json` and pick one capability.",
    "3. Run `npx oli-skills stacks preflight <stack> --capability <id> --json` when a stack is in play.",
    "4. Install only the slugs that capability needs. Do not install the whole catalog.",
    "5. Read the installed SKILL.md before you rely on it. A listing is not a security audit.",
    "",
    "```bash",
    "npx oli-skills can \"review an NDA\" --json",
    "npx oli-skills show claude-legal/nda-review",
    "npx oli-skills install claude-legal/nda-review",
    "npx oli-skills stacks install startup-legal --capability legal.nda-review --dry-run",
    "```",
    "",
    "A bare name is safe only when it is unique. If two sources share a name, install by slug.",
    "",
    "## Install",
    "",
    "```bash",
    "npx oli-skills install <slug>",
    "```",
    "",
    "Files land in `.skills/<source>/<name>/` in the project.",
    "",
    "- Cursor also reads `.cursor/skills/` and the rule from `npx oli-skills init`.",
    "- Claude Code reads `.claude/skills/`.",
    "- Codex reads `.codex/skills/` and `.agents/skills/`.",
    "- GitHub Copilot reads `.github/skills/`, `.claude/skills/`, or `.agents/skills/` for a project, and `~/.copilot/skills/` or `~/.agents/skills/` for personal skills.",
    "",
    "If the agent only watches its own folder, copy the skill folder there. Load one to three skills for the task, then stop.",
    "",
    "## Where to look",
    "",
    "- Catalog: https://skillsmixer.com/",
    "- Registry: https://skillsmixer.com/registry.json",
    "- Stacks: https://skillsmixer.com/stack_registry.json",
    "- Guides: https://skillsmixer.com/learn",
    "- Install: https://skillsmixer.com/install",
    "- Topics: https://skillsmixer.com/topics",
    "- llms.txt: https://skillsmixer.com/llms.txt",
    "- Agent skills index: https://skillsmixer.com/.well-known/agent-skills/index.json",
    "",
  ];
  return lines.join("\n");
}
