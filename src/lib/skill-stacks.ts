export interface SkillRef {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

export interface StackToolLink {
  matrix: string;
  capability: string;
  href: string;
  note: string;
  needsKey: boolean;
}

export interface StackCapability {
  id: string;
  intent: string;
  skillSlugs: string[];
  tool?: StackToolLink;
}

export interface StackRecipe {
  id: string;
  name: string;
  description: string;
  capabilityIds: string[];
}

export interface SkillStack {
  id: string;
  name: string;
  emoji: string;
  description: string;
  tags: string[];
  capabilities: StackCapability[];
  recipes: StackRecipe[];
}

const CLI_HUB = "https://clianything.cc/";

export const SKILL_STACKS: SkillStack[] = [
  {
    id: "saas-launch",
    name: "SaaS Launch",
    emoji: "🚀",
    description: "Positioning, pricing, landing-page copy, and GTM skills for a SaaS launch.",
    tags: ["startup", "product", "b2b"],
    capabilities: [
      {
        id: "launch.position",
        intent: "Set the offer, price, and go-to-market story before the launch page is written.",
        skillSlugs: ["consulting/go-to-market", "strategy/pricing-strategy"],
      },
      {
        id: "launch.landing",
        intent: "Write the launch landing page and the copy that supports it.",
        skillSlugs: ["gtm/landing-page-copy", "gtm/copywriting"],
      },
      {
        id: "launch.research",
        intent: "Check competitors and talk to customers before the launch claims are locked.",
        skillSlugs: ["business-skills/competitor-analysis", "gtm/customer-research"],
      },
      {
        id: "launch.sales",
        intent: "Prepare sales material and answers for the objections a launch will meet.",
        skillSlugs: ["gtm/sales-enablement", "gtm/objection-handling"],
      },
      {
        id: "launch.demand",
        intent: "Plan the email and lead magnet that bring people to the launch.",
        skillSlugs: ["marketing/emails", "gtm/lead-magnets"],
      },
      {
        id: "launch.measure",
        intent: "Plan the test that tells you whether the launch page is working.",
        skillSlugs: ["marketing/ab-testing"],
      },
      {
        id: "launch.ship",
        intent: "Run the product launch itself, after the page and offer are ready.",
        skillSlugs: ["gtm/product-launch-play"],
      },
    ],
    recipes: [
      {
        id: "launch-page",
        name: "Write a launch landing page",
        description: "Position the offer, then write the page.",
        capabilityIds: ["launch.position", "launch.landing"],
      },
      {
        id: "full-launch",
        name: "Run a SaaS launch",
        description: "Cover positioning, the page, research, sales, demand, and the launch.",
        capabilityIds: [
          "launch.position",
          "launch.landing",
          "launch.research",
          "launch.sales",
          "launch.demand",
          "launch.measure",
          "launch.ship",
        ],
      },
    ],
  },
  {
    id: "ai-video-creator",
    name: "AI Video Creator",
    emoji: "🎬",
    description: "Skills for AI video tools and short-form scripts across Runway, Luma, Kling, HeyGen, and related workflows.",
    tags: ["video", "ai", "creative"],
    capabilities: [
      {
        id: "video.script",
        intent: "Turn a brief into a short-form or explainer script before any clip is generated.",
        skillSlugs: [
          "social-media/short-form-video-script",
          "gen-media/explainer-video-production",
        ],
      },
      {
        id: "video.generate",
        intent: "Generate a video clip from a prompt with a named video model.",
        skillSlugs: ["social-media/runway", "social-media/kling", "pexo/text-to-video"],
        tool: {
          matrix: "video-creation",
          capability: "visual.generate",
          href: CLI_HUB,
          note: "CLI-Hub maps visual.generate to video CLIs and paid APIs. Skills Mixer installs the playbook only.",
          needsKey: true,
        },
      },
      {
        id: "video.avatar",
        intent: "Make a talking-head or avatar video when a person needs to appear on screen.",
        skillSlugs: ["social-media/heygen", "social-media/synthesia"],
        tool: {
          matrix: "video-creation",
          capability: "visual.generate",
          href: CLI_HUB,
          note: "Avatar tools usually need an account. Read the skill before you spend credits.",
          needsKey: true,
        },
      },
      {
        id: "video.edit",
        intent: "Cut and finish a generated clip for a short-form channel.",
        skillSlugs: ["social-media/capcut", "social-media/ai-video", "social-media/veo-3"],
        tool: {
          matrix: "video-creation",
          capability: "composite.assemble",
          href: CLI_HUB,
          note: "Assembly often needs a local editor or ffmpeg. This catalog does not install those tools.",
          needsKey: false,
        },
      },
    ],
    recipes: [
      {
        id: "short-form-clip",
        name: "Make a short-form clip",
        description: "Write the script, generate the clip, then edit it.",
        capabilityIds: ["video.script", "video.generate", "video.edit"],
      },
      {
        id: "talking-head",
        name: "Make a talking-head video",
        description: "Script the piece, then produce it with an avatar tool.",
        capabilityIds: ["video.script", "video.avatar"],
      },
    ],
  },
  {
    id: "image-generation",
    name: "AI Image Studio",
    emoji: "🖼️",
    description: "Skills for AI image generation and editing across common image models and ComfyUI-style workflows.",
    tags: ["image", "ai", "creative", "design"],
    capabilities: [
      {
        id: "image.prompt",
        intent: "Write the image prompt before a model is asked to generate.",
        skillSlugs: [
          "social-media/image-prompt",
          "agency/design-image-prompt-engineer",
          "marketing/image",
        ],
      },
      {
        id: "image.generate",
        intent: "Generate or edit an image with a named model or studio workflow.",
        skillSlugs: ["social-media/flux", "social-media/ai-image-editing", "media-skills/image-studio"],
        tool: {
          matrix: "image-design",
          capability: "visual.generate",
          href: CLI_HUB,
          note: "CLI-Hub maps image generation to design CLIs and paid APIs. Install the skill here; install the tool there if the job needs it.",
          needsKey: true,
        },
      },
      {
        id: "image.campaign",
        intent: "Produce product or fashion images for a campaign, not a one-off prompt.",
        skillSlugs: [
          "gen-media/ecommerce-product-imagery",
          "gen-media/fashion-campaign-production",
          "social-media/canva",
        ],
      },
    ],
    recipes: [
      {
        id: "prompt-then-image",
        name: "Write a prompt and generate an image",
        description: "Draft the prompt, then generate or edit the image.",
        capabilityIds: ["image.prompt", "image.generate"],
      },
      {
        id: "product-images",
        name: "Make product images",
        description: "Use the campaign image skills for a store or lookbook.",
        capabilityIds: ["image.prompt", "image.campaign"],
      },
    ],
  },
  {
    id: "startup-legal",
    name: "Startup Legal",
    emoji: "⚖️",
    description: "NDA, contract, privacy, and compliance skills for early-stage legal work.",
    tags: ["legal", "startup", "compliance"],
    capabilities: [
      {
        id: "legal.nda-review",
        intent: "Review a non-disclosure agreement before it is signed.",
        skillSlugs: ["claude-legal/nda-review", "lq-skills/nda-review"],
      },
      {
        id: "legal.contract",
        intent: "Review or draft a commercial agreement, including terms of service.",
        skillSlugs: ["ukummar-legal/contract-reviewer", "uk-legal/legal-agreement", "uk-legal/legal-terms"],
      },
      {
        id: "legal.privacy",
        intent: "Check privacy and compliance obligations for an early-stage product.",
        skillSlugs: ["uk-legal/legal-privacy", "uk-legal/legal-compliance", "uk-legal/legal-risks"],
      },
      {
        id: "legal.intake",
        intent: "Take in a new legal matter and record the facts before drafting starts.",
        skillSlugs: ["ukummar-legal/client-intake", "claude-legal/aia-generation"],
      },
    ],
    recipes: [
      {
        id: "review-nda",
        name: "Review an NDA",
        description: "Install an NDA review skill and read that file.",
        capabilityIds: ["legal.nda-review"],
      },
      {
        id: "startup-paperwork",
        name: "Handle startup legal paperwork",
        description: "Cover NDAs, contracts, privacy, and intake.",
        capabilityIds: ["legal.nda-review", "legal.contract", "legal.privacy", "legal.intake"],
      },
    ],
  },
  {
    id: "social-media-pro",
    name: "Social Media Pro",
    emoji: "📱",
    description: "Content calendar, hooks, and platform skills for Instagram, TikTok, LinkedIn, and YouTube.",
    tags: ["social", "marketing", "content"],
    capabilities: [
      {
        id: "social.calendar",
        intent: "Plan the calendar and the ideas that fill it.",
        skillSlugs: [
          "social-media/content-calendar",
          "aaron-marketing/social-calendar-builder",
          "content-creation/content-ideas",
        ],
      },
      {
        id: "social.hooks",
        intent: "Write the hook and the short-form script that opens the post.",
        skillSlugs: ["social-media/hook-writer", "social-media/short-form-video-script"],
      },
      {
        id: "social.platforms",
        intent: "Adapt the post for Instagram, TikTok, LinkedIn, or YouTube.",
        skillSlugs: [
          "social-media/instagram-growth",
          "social-media/tiktok-growth",
          "social-media/linkedin-growth",
        ],
      },
      {
        id: "social.youtube",
        intent: "Plan a longer YouTube piece when the job is not a short.",
        skillSlugs: ["social-media/youtube-long-form"],
      },
      {
        id: "social.community",
        intent: "Manage replies and the community around the posts.",
        skillSlugs: [
          "social-media/community-management",
          "social-media/competitor-analysis",
          "business-skills/social-media-strategy",
        ],
      },
    ],
    recipes: [
      {
        id: "week-of-posts",
        name: "Plan a week of posts",
        description: "Build the calendar, write hooks, and pick the platform.",
        capabilityIds: ["social.calendar", "social.hooks", "social.platforms"],
      },
    ],
  },
  {
    id: "ecommerce-growth",
    name: "E-commerce Growth",
    emoji: "🛒",
    description: "SEO, paid ads, email, and conversion skills for growing an online store.",
    tags: ["ecommerce", "marketing", "growth"],
    capabilities: [
      {
        id: "store.seo",
        intent: "Improve store and Shopify search visibility, starting from keyword research.",
        skillSlugs: ["seo/seo-ecommerce", "seo/seo-shopify", "business-skills/keyword-research"],
      },
      {
        id: "store.ads",
        intent: "Plan Google and Meta ads for the store.",
        skillSlugs: ["business-skills/google-ads", "business-skills/meta-ads"],
      },
      {
        id: "store.convert",
        intent: "Raise conversion on the store pages and test the change.",
        skillSlugs: ["marketing/cro", "business-skills/ab-testing", "growth-marketing/conversion-copywriter"],
      },
      {
        id: "store.proof",
        intent: "Use reviews, store performance, and product images as proof.",
        skillSlugs: [
          "business-skills/reviews-and-testimonials",
          "fivetran/store-performance-analysis",
          "gen-media/ecommerce-product-imagery",
        ],
      },
      {
        id: "store.data",
        intent: "Pull ecommerce data when the growth decision needs a dataset.",
        skillSlugs: ["hasdata/hasdata-ecommerce"],
      },
    ],
    recipes: [
      {
        id: "store-seo-pass",
        name: "Run a store SEO pass",
        description: "Research keywords, then apply ecommerce and Shopify SEO.",
        capabilityIds: ["store.seo"],
      },
      {
        id: "store-conversion",
        name: "Improve store conversion",
        description: "Rewrite the offer and test the page.",
        capabilityIds: ["store.convert", "store.proof"],
      },
    ],
  },
  {
    id: "amazon-seller",
    name: "Amazon Seller",
    emoji: "📦",
    description: "Listing, compliance, FBA, ads, and analytics skills for Amazon sellers.",
    tags: ["amazon", "ecommerce", "fba", "marketplace"],
    capabilities: [
      {
        id: "amazon.listing",
        intent: "Fix a listing so it can be found, bought, and kept in compliance.",
        skillSlugs: [
          "amazon-sp/listing-troubleshooter",
          "amazon-sp/listing-searchability",
          "amazon-sp/listing-buyability",
        ],
      },
      {
        id: "amazon.compliance",
        intent: "Check listing compliance before the listing is published or appealed.",
        skillSlugs: ["amazon-sp/listing-compliance", "vibe-seller/amazon-listing"],
      },
      {
        id: "amazon.inventory",
        intent: "Plan FBA inbound and prevent a stockout.",
        skillSlugs: ["amazon-sp/fba-inbound-management", "amazon-sp/stockout-prevention"],
      },
      {
        id: "amazon.measure",
        intent: "Read seller analytics and the Selling Partner API when a decision needs the data.",
        skillSlugs: ["amazon-sp/seller-analytics", "amazon-sp/sp-api-knowledge", "vibe-seller/amazon-ads"],
      },
      {
        id: "amazon.research",
        intent: "Pull marketplace data from an ecommerce dataset or scraper.",
        skillSlugs: ["hasdata/hasdata-ecommerce", "apify/apify-ecommerce"],
      },
    ],
    recipes: [
      {
        id: "fix-listing",
        name: "Fix an Amazon listing",
        description: "Troubleshoot the listing, then check search, buyability, and compliance.",
        capabilityIds: ["amazon.listing", "amazon.compliance"],
      },
    ],
  },
  {
    id: "consultant-toolkit",
    name: "Consultant Toolkit",
    emoji: "💼",
    description: "Proposal, intake, strategy, and deliverable skills for consulting engagements.",
    tags: ["consulting", "strategy", "business"],
    capabilities: [
      {
        id: "consult.sell",
        intent: "Qualify the lead and write the proposal for a new engagement.",
        skillSlugs: ["consulting/lead-qualification", "consulting/proposal-writer"],
      },
      {
        id: "consult.start",
        intent: "Kick off the client work and prepare the negotiation.",
        skillSlugs: ["consulting/client-kickoff", "consulting/negotiation-prep", "consulting/go-to-market"],
      },
      {
        id: "consult.decide",
        intent: "Write the decision memo and the competitive read the client will use.",
        skillSlugs: ["strategy/decision-memo", "strategy/competitive-intel", "strategy/pricing-strategy"],
      },
      {
        id: "consult.operate",
        intent: "Design the operating model and check the data the recommendation depends on.",
        skillSlugs: ["consulting/operating-model-design", "consulting/data-quality-audit"],
      },
      {
        id: "consult.scenarios",
        intent: "Lay out scenarios when the client has to choose among futures.",
        skillSlugs: ["consulting/scenario-planner"],
      },
    ],
    recipes: [
      {
        id: "write-proposal",
        name: "Write a consulting proposal",
        description: "Qualify the lead, then write the proposal.",
        capabilityIds: ["consult.sell"],
      },
    ],
  },
  {
    id: "affiliate-marketing",
    name: "Affiliate Marketing",
    emoji: "🔗",
    description: "Landing-page, compliance, SEO, and conversion skills for affiliate sites.",
    tags: ["affiliate", "marketing", "monetization"],
    capabilities: [
      {
        id: "affiliate.page",
        intent: "Build or rewrite the affiliate landing page and the ad that sends people there.",
        skillSlugs: ["affitor/landing-page-creator", "copywriting/landing-page-copy", "copywriting/ad-copy"],
      },
      {
        id: "affiliate.comply",
        intent: "Check affiliate claims and disclosures before the page goes live.",
        skillSlugs: ["affitor/compliance-checker"],
      },
      {
        id: "affiliate.offer",
        intent: "Find a program, match a product, and decide which bonus stack to show.",
        skillSlugs: [
          "affitor/affiliate-program-search",
          "affitor/bonus-stack-builder",
          "fyp/affiliate-product-match",
        ],
      },
      {
        id: "affiliate.seo",
        intent: "Audit the site and write the comparison post that can rank.",
        skillSlugs: ["affitor/seo-audit", "affitor/comparison-post-writer", "business-skills/link-building"],
      },
    ],
    recipes: [
      {
        id: "affiliate-landing",
        name: "Ship an affiliate landing page",
        description: "Write the page, check compliance, and match the offer.",
        capabilityIds: ["affiliate.page", "affiliate.comply", "affiliate.offer"],
      },
    ],
  },
  {
    id: "content-creator",
    name: "Content Creator",
    emoji: "✍️",
    description: "Blog, newsletter, script, and multimedia skills for content production.",
    tags: ["content", "writing", "creator"],
    capabilities: [
      {
        id: "content.plan",
        intent: "Choose the angle, the ideas, and the calendar before drafting.",
        skillSlugs: [
          "copywriting/angle-finder",
          "content-creation/content-ideas",
          "social-media/content-calendar",
        ],
      },
      {
        id: "content.write",
        intent: "Write the blog post, newsletter, or content strategy piece.",
        skillSlugs: [
          "business-skills/blog-writing",
          "business-skills/email-newsletters",
          "marketing/content-strategy",
        ],
      },
      {
        id: "content.video",
        intent: "Script a short, a YouTube video, or a podcast episode.",
        skillSlugs: [
          "content-creation/short-form-video-script",
          "social-media/hook-writer",
          "business-skills/youtube-scripts",
        ],
      },
      {
        id: "content.audio",
        intent: "Produce the podcast when the job is audio rather than a page.",
        skillSlugs: ["business-skills/podcast-production"],
      },
    ],
    recipes: [
      {
        id: "blog-post",
        name: "Write a blog post",
        description: "Pick the angle, then write the post.",
        capabilityIds: ["content.plan", "content.write"],
      },
    ],
  },
  {
    id: "market-research",
    name: "Market Research",
    emoji: "🔍",
    description: "Competitor analysis, customer research, and market-intelligence skills.",
    tags: ["research", "strategy", "analysis"],
    capabilities: [
      {
        id: "research.market",
        intent: "Frame the market question and collect open-source intelligence.",
        skillSlugs: [
          "cursor/market-research",
          "business-skills/market-research",
          "productside/mi-collect-osint",
        ],
      },
      {
        id: "research.compete",
        intent: "Analyze competitors and turn that into competitive intelligence.",
        skillSlugs: [
          "business-skills/competitor-analysis",
          "strategy/competitive-intel",
          "productside/mi-analyze-swot",
        ],
      },
      {
        id: "research.customer",
        intent: "Research customers from more than one source before a positioning claim.",
        skillSlugs: ["gtm/customer-research", "marketing/customer-research"],
      },
      {
        id: "research.size",
        intent: "Size the market and read the funnel when the decision needs a number.",
        skillSlugs: ["productside/mi-size-tam-sam-som", "analytics/funnel-analysis"],
      },
    ],
    recipes: [
      {
        id: "competitor-brief",
        name: "Write a competitor brief",
        description: "Collect the market picture, then analyze competitors.",
        capabilityIds: ["research.market", "research.compete"],
      },
    ],
  },
  {
    id: "devops-cloud",
    name: "DevOps & Cloud",
    emoji: "☁️",
    description: "AWS, CI/CD, containers, and infrastructure skills for cloud and DevOps work.",
    tags: ["devops", "cloud", "aws", "infrastructure"],
    capabilities: [
      {
        id: "cloud.compute",
        intent: "Work with AWS compute, serverless, and containers.",
        skillSlugs: ["aws/aws-compute", "aws/aws-serverless", "aws/aws-containers"],
      },
      {
        id: "cloud.data",
        intent: "Store objects and use DynamoDB when the job is AWS data.",
        skillSlugs: ["aws/aws-storage", "aws/amazon-dynamodb"],
      },
      {
        id: "cloud.infra",
        intent: "Define infrastructure and expose an API on AWS.",
        skillSlugs: ["aws/aws-cloudformation", "aws/creating-api-gateway-stage", "aws/aws-observability"],
      },
      {
        id: "cloud.ship",
        intent: "Deploy the app and tighten the deployment when the host is Vercel.",
        skillSlugs: ["vercel/deploy-to-vercel", "vercel/vercel-optimize", "aws/aws-deployment"],
      },
    ],
    recipes: [
      {
        id: "aws-service-pass",
        name: "Work an AWS service task",
        description: "Pick compute, data, or infrastructure skills for the service in front of you.",
        capabilityIds: ["cloud.compute", "cloud.data", "cloud.infra"],
      },
    ],
  },
  {
    id: "security-audit",
    name: "Security Audit",
    emoji: "🔒",
    description: "Threat modeling, review, and compliance skills for a security pass.",
    tags: ["security", "audit", "compliance"],
    capabilities: [
      {
        id: "security.threats",
        intent: "Model threats before the review starts.",
        skillSlugs: ["owasp/multi-agentic-threat-model", "phaedra/threat-model-lite"],
      },
      {
        id: "security.secrets",
        intent: "Scan for secrets from more than one source.",
        skillSlugs: ["owasp/secrets-scan", "phaedra/secrets-scan"],
      },
      {
        id: "security.deps",
        intent: "Check dependencies and the supply chain.",
        skillSlugs: ["owasp/sca-audit", "phaedra/dependency-vet"],
      },
      {
        id: "security.review",
        intent: "Review the code, the API, and the web surface.",
        skillSlugs: ["phaedra/security-audit", "owasp/api-security-review", "owasp/code-review-security"],
      },
      {
        id: "security.respond",
        intent: "Handle an incident after the review finds one.",
        skillSlugs: ["agency/engineering-incident-response-commander", "owasp/web-security-review"],
      },
    ],
    recipes: [
      {
        id: "security-pass",
        name: "Run a security pass",
        description: "Model threats, scan secrets, check dependencies, then review the code.",
        capabilityIds: ["security.threats", "security.secrets", "security.deps", "security.review"],
      },
    ],
  },
];

export const STACK_PREVIEW_COUNT = 8;

const CHIP_ACRONYMS = new Set(["ai", "api", "ci", "csv", "gtm", "llm", "mcp", "nda", "pdf", "qa", "seo", "sql", "ui", "ux"]);

export function skillChipLabel(name: string): string {
  const trimmed = name.trim();
  if (!trimmed) return name;
  if (trimmed.includes(" ") || /[A-Z]/.test(trimmed)) return trimmed;
  const words = trimmed.split("-").filter(Boolean);
  if (words.length === 0) return trimmed;
  return words
    .map((word, index) => {
      if (CHIP_ACRONYMS.has(word)) return word.toUpperCase();
      if (index === 0) return word.charAt(0).toUpperCase() + word.slice(1);
      return word;
    })
    .join(" ");
}

export function stackSkillSlugs(stack: SkillStack): string[] {
  const seen = new Set<string>();
  const slugs: string[] = [];
  for (const capability of stack.capabilities) {
    for (const slug of capability.skillSlugs) {
      if (seen.has(slug)) continue;
      seen.add(slug);
      slugs.push(slug);
    }
  }
  return slugs;
}

export function resolveStackSkills<T extends SkillRef>(stack: SkillStack, skills: T[]): T[] {
  const bySlug = new Map(skills.map((skill) => [skill.slug, skill]));
  const matches: T[] = [];
  for (const slug of stackSkillSlugs(stack)) {
    const skill = bySlug.get(slug);
    if (skill) matches.push(skill);
  }
  return matches;
}

export function capabilitySkills<T extends SkillRef>(
  capability: StackCapability,
  skills: T[]
): T[] {
  const bySlug = new Map(skills.map((skill) => [skill.slug, skill]));
  return capability.skillSlugs.flatMap((slug) => {
    const skill = bySlug.get(slug);
    return skill ? [skill] : [];
  });
}

export function recipeSkills<T extends SkillRef>(
  stack: SkillStack,
  recipe: StackRecipe,
  skills: T[]
): T[] {
  const wanted = new Set(recipe.capabilityIds);
  const fake: SkillStack = {
    ...stack,
    capabilities: stack.capabilities.filter((capability) => wanted.has(capability.id)),
  };
  return resolveStackSkills(fake, skills);
}
