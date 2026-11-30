export interface SkillRef {
  slug: string;
  name: string;
  description: string;
  source: string;
  category: string;
}

export interface SkillStack {
  id: string;
  name: string;
  emoji: string;
  description: string;
  tags: string[];
  skillSlugs: string[];
}

export const SKILL_STACKS: SkillStack[] = [
  {
    id: "saas-launch",
    name: "SaaS Launch",
    emoji: "🚀",
    description: "Everything you need to launch a SaaS product: positioning, pricing, landing pages, and go-to-market strategy.",
    tags: ["startup", "product", "b2b"],
    skillSlugs: [
      "consulting/go-to-market",
      "strategy/pricing-strategy",
      "gtm/landing-page-copy",
      "gtm/copywriting",
      "business-skills/competitor-analysis",
      "gtm/customer-research",
      "gtm/sales-enablement",
      "marketing/email-marketing",
      "gtm/lead-magnets",
      "gtm/objection-handling",
      "marketing/ab-testing",
      "gtm/product-launch",
    ],
  },
  {
    id: "ai-video-creator",
    name: "AI Video Creator",
    emoji: "🎬",
    description: "Create stunning AI-generated videos with Runway, Luma, Kling, HeyGen, and more.",
    tags: ["video", "ai", "creative"],
    skillSlugs: [
      "social-media/ai-video",
      "social-media/runway",
      "social-media/luma",
      "social-media/kling",
      "social-media/heygen",
      "social-media/veo-3",
      "social-media/synthesia",
      "social-media/capcut",
      "social-media/short-form-video-script",
      "pexo/ai-video-generation",
      "pexo/text-to-video",
      "gen-media/explainer-video-production",
    ],
  },
  {
    id: "image-generation",
    name: "AI Image Studio",
    emoji: "🖼️",
    description: "Master AI image generation with Midjourney, DALL-E, Flux, Stable Diffusion, and ComfyUI workflows.",
    tags: ["image", "ai", "creative", "design"],
    skillSlugs: [
      "marketing/image",
      "social-media/flux",
      "social-media/ai-image-editing",
      "social-media/canva",
      "agency/Image Prompt Engineer",
      "comfiest/prompt-writing",
      "gen-media/ecommerce-product-imagery",
      "gen-media/fashion-campaign-production",
      "media-skills/image-studio",
    ],
  },
  {
    id: "startup-legal",
    name: "Startup Legal",
    emoji: "⚖️",
    description: "Essential legal skills for startups: NDAs, contracts, compliance, terms of service, and privacy policies.",
    tags: ["legal", "startup", "compliance"],
    skillSlugs: [
      "claude-legal/nda-review",
      "lq-skills/nda-review",
      "uk-legal/legal-agreement",
      "uk-legal/legal-terms",
      "uk-legal/legal-privacy",
      "uk-legal/legal-compliance",
      "uk-legal/legal-risks",
      "claude-legal/contract-review",
      "ukummar-legal/client-intake",
      "claude-legal/aia-generation",
    ],
  },
  {
    id: "social-media-pro",
    name: "Social Media Pro",
    emoji: "📱",
    description: "Dominate social media with content calendars, platform-specific strategies, and community building.",
    tags: ["social", "marketing", "content"],
    skillSlugs: [
      "social-media/instagram",
      "social-media/tiktok",
      "social-media/linkedin",
      "social-media/youtube",
      "social-media/content-calendar",
      "social-media/community-management",
      "social-media/competitor-analysis",
      "social-media/short-form-video-script",
      "business-skills/social-media-strategy",
      "aaron-marketing/social-content-planner",
      "content-creation/content-ideas",
      "social-media/hooks",
    ],
  },
  {
    id: "ecommerce-growth",
    name: "E-commerce Growth",
    emoji: "🛒",
    description: "Scale your online store with SEO, paid ads, email marketing, and conversion optimization.",
    tags: ["ecommerce", "marketing", "growth"],
    skillSlugs: [
      "seo/seo-ecommerce",
      "seo/seo-shopify",
      "business-skills/keyword-research",
      "business-skills/google-ads",
      "business-skills/meta-ads",
      "marketing/conversion",
      "business-skills/ab-testing",
      "business-skills/reviews-and-testimonials",
      "fivetran/store-performance-analysis",
      "hasdata/hasdata-ecommerce",
      "growth-marketing/conversion-copywriter",
      "gen-media/ecommerce-product-imagery",
    ],
  },
  {
    id: "amazon-seller",
    name: "Amazon Seller",
    emoji: "📦",
    description: "Master Amazon selling: listing optimization, compliance, FBA management, ads, and analytics.",
    tags: ["amazon", "ecommerce", "fba", "marketplace"],
    skillSlugs: [
      "amazon-sp/listing-troubleshooter",
      "amazon-sp/listing-compliance",
      "amazon-sp/listing-searchability",
      "amazon-sp/listing-buyability",
      "amazon-sp/fba-inbound-management",
      "amazon-sp/stockout-prevention",
      "amazon-sp/seller-analytics",
      "amazon-sp/sp-api-knowledge",
      "vibe-seller/amazon-listing",
      "vibe-seller/amazon-ads",
      "hasdata/hasdata-ecommerce",
      "apify/apify-ecommerce",
    ],
  },
  {
    id: "consultant-toolkit",
    name: "Consultant Toolkit",
    emoji: "💼",
    description: "Professional consulting skills: proposals, client management, strategy frameworks, and deliverables.",
    tags: ["consulting", "strategy", "business"],
    skillSlugs: [
      "consulting/proposal-writing",
      "consulting/client-intake",
      "consulting/go-to-market",
      "consulting/negotiation-prep",
      "consulting/lead-qualification",
      "strategy/decision-memo",
      "strategy/competitive-intel",
      "strategy/pricing-strategy",
      "consulting/operating-model-design",
      "consulting/data-quality-audit",
      "strategy/scenario-planning",
    ],
  },
  {
    id: "affiliate-marketing",
    name: "Affiliate Marketing",
    emoji: "🔗",
    description: "Build profitable affiliate sites with landing pages, compliance, SEO, and conversion optimization.",
    tags: ["affiliate", "marketing", "monetization"],
    skillSlugs: [
      "affitor/landing-page-optimizer",
      "affitor/compliance-checker",
      "affitor/affiliate-program-search",
      "affitor/bonus-stack-builder",
      "affitor/seo-audit",
      "affitor/comparison-post-writer",
      "copywriting/landing-page-copy",
      "copywriting/ad-copy",
      "fyp/affiliate-product-match",
      "business-skills/link-building",
    ],
  },
  {
    id: "content-creator",
    name: "Content Creator",
    emoji: "✍️",
    description: "Create compelling content: blog posts, newsletters, scripts, and multimedia production.",
    tags: ["content", "writing", "creator"],
    skillSlugs: [
      "business-skills/blog-writing",
      "business-skills/email-newsletters",
      "content-creation/short-form-video-script",
      "social-media/hooks",
      "marketing/content-strategy",
      "business-skills/podcast-production",
      "business-skills/youtube-scripts",
      "content-creation/content-ideas",
      "social-media/content-calendar",
      "copywriting/angle-finder",
    ],
  },
  {
    id: "market-research",
    name: "Market Research",
    emoji: "🔍",
    description: "Comprehensive market intelligence: competitor analysis, customer research, and strategic insights.",
    tags: ["research", "strategy", "analysis"],
    skillSlugs: [
      "cursor/market-research",
      "business-skills/market-research",
      "business-skills/competitor-analysis",
      "productside/mi-collect",
      "productside/mi-analyze",
      "productside/mi-size",
      "strategy/competitive-intel",
      "gtm/customer-research",
      "marketing/customer-research",
      "analytics/funnel-analysis",
    ],
  },
  {
    id: "devops-cloud",
    name: "DevOps & Cloud",
    emoji: "☁️",
    description: "Cloud infrastructure and DevOps: AWS services, CI/CD, containers, and infrastructure as code.",
    tags: ["devops", "cloud", "aws", "infrastructure"],
    skillSlugs: [
      "aws/amazon-ec2",
      "aws/amazon-s3",
      "aws/amazon-lambda",
      "aws/amazon-dynamodb",
      "aws/amazon-cloudformation",
      "aws/amazon-ecs",
      "aws/amazon-api-gateway",
      "aws/amazon-cloudwatch",
      "vercel/vercel-functions",
      "vercel/deployments-cicd",
    ],
  },
  {
    id: "security-audit",
    name: "Security Audit",
    emoji: "🔒",
    description: "Comprehensive security review: threat modeling, vulnerability scanning, and compliance checks.",
    tags: ["security", "audit", "compliance"],
    skillSlugs: [
      "owasp/threat-modeling",
      "owasp/secrets-scan",
      "phaedra/secrets-scan",
      "owasp/dependency-check",
      "phaedra/security-review",
      "owasp/api-security",
      "jmanico/secure-coding",
      "owasp/penetration-testing",
      "phaedra/incident-response",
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

export function resolveStackSkills<T extends SkillRef>(stack: SkillStack, skills: T[]): T[] {
  const bySlug = new Map(skills.map((skill) => [skill.slug, skill]));
  const byName = new Map<string, T[]>();
  for (const skill of skills) {
    const key = skill.name.toLowerCase();
    const group = byName.get(key) ?? [];
    group.push(skill);
    byName.set(key, group);
  }
  const seen = new Set<string>();
  const matches: T[] = [];
  for (const slug of stack.skillSlugs) {
    const direct = bySlug.get(slug);
    const name = slug.split("/").pop()?.toLowerCase() ?? "";
    const named = byName.get(name);
    const found = direct ? [direct] : named && named.length === 1 ? named : [];
    for (const skill of found) {
      if (seen.has(skill.slug)) continue;
      seen.add(skill.slug);
      matches.push(skill);
    }
  }
  return matches;
}
