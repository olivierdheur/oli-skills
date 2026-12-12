/** One-line purpose for each skill pack source. Used on pack cards and hub pages. */
export const PACK_BLURBS: Record<string, string> = {
  agency: "Role and workflow skills for product, engineering, and ops agents.",
  gtm: "Go-to-market skills for positioning, pages, outreach, and launches.",
  "ukummar-legal": "Practice-oriented legal workflows for intake, drafting, and review.",
  "gen-media": "Prompt and production skills for generated video, image, and audio.",
  consulting: "Engagement skills for problem framing, options, and client deliverables.",
  cursor: "Engineering and agent-workflow skills from the ECC catalog.",
  "aaron-marketing": "Campaign and content skills for social, email, and growth loops.",
  "claude-legal": "Legal drafting and review skills tuned for clinic-style workflows.",
  "social-media": "Platform and calendar skills for short-form and social ops.",
  pawbytes: "Marketing ops skills for email, ads, and campaign plumbing.",
  aws: "AWS service and cloud-workflow skills for infrastructure tasks.",
  "business-skills": "Practical business writing and growth skills for everyday GTM work.",
  affitor: "Affiliate site skills for landing pages, compliance, and SEO.",
  marketing: "Core marketing skills for content, CRO, and campaigns.",
  "lq-skills": "Legal Quants skills for chronologies, review, and practice support.",
  discovered: "Newly discovered public skills added by the Monday refresh.",
  apify: "Scraping and Actor skills for data extraction and automation.",
  "uk-legal": "UK-focused legal drafting and compliance skills.",
  mattpocock: "TypeScript and agent-planning skills from Matt Pocock.",
  phaedra: "Security and upgrade skills for safer code changes.",
  analytics: "Analytics and funnel skills for measurement and diagnosis.",
  seo: "Technical and on-page SEO skills from the Claude SEO set.",
  hasdata: "Web lookup skills for structured public data retrieval.",
  strategy: "Strategy skills for options, pricing, and decision memos.",
  "vibe-seller": "Amazon listing and ads skills for marketplace sellers.",
  comfiest: "ComfyUI and generative-image workflow skills.",
  productside: "Product and market-intelligence skills for discovery work.",
  pexo: "AI video generation skills for text-to-video workflows.",
  agents: "Design and animation skills from the Emil catalog.",
  "growth-marketing": "Growth and conversion-copy skills for acquisition loops.",
  owasp: "Application security skills for threat modeling and review.",
  "content-creation": "Content ideation and short-form script skills.",
  superpowers: "Planning, TDD, and debugging skills from Superpowers.",
  "comfyui-dev": "ComfyUI development and node-workflow skills.",
  "amazon-sp": "Amazon Selling Partner skills for listings, FBA, and compliance.",
  heygen: "HeyGen avatar and video production skills.",
  higgsfield: "Higgsfield image, video, brand, and website generation skills.",
  taste: "Frontend taste skills that fight generic AI landing pages.",
  bradautomates: "Automation skills for repetitive operator workflows.",
  vercel: "Vercel platform skills for deploy, functions, and related workflows.",
  copywriting: "Copy skills for ads, landing pages, and angles.",
  "21st": "UI component and design-system skills from 21st.dev.",
  fivetran: "Data pipeline and store-performance analysis skills.",
  "media-skills": "Media production skills for image and video work.",
  finance: "Finance skills for modeling and analysis tasks.",
  fyp: "Affiliate product-matching and monetization skills.",
  langchain: "LangChain skills for agent and RAG application work.",
  deallens: "Company research skills for deal and market briefs.",
  jmanico: "Secure coding skills from Jim Manico.",
  kevin: "Specialized agent skills from the Kevin AI pack.",
};

export function packBlurb(source: string, fallbackCount?: number): string {
  const blurb = PACK_BLURBS[source];
  if (blurb) return blurb;
  if (typeof fallbackCount === "number") {
    return `${fallbackCount} skill${fallbackCount === 1 ? "" : "s"} for AI agents.`;
  }
  return "Agent Skills for Cursor, Claude Code, Codex, and other agents.";
}
