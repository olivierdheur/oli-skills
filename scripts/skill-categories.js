// Problem-based categories. A skill is filed by the job it does, not by a
// loose word in its write-up. The name counts more than the description.

const RULES = [
  // Development — the problem a builder is trying to solve.
  ["Development > Debugging", ["debug(?:ging)?", "diagnosing", "troubleshoot(?:ing)?", "bug fix", "stack trace", "click path"]],
  ["Development > Testing", ["\\btdd\\b", "test driven", "unit test", "integration test", "regression testing", "react testing", "python testing", "golang testing", "rust testing", "kotlin testing", "cpp testing", "csharp testing", "fsharp testing", "perl testing", "e2e testing", "testing and qa", "test automation", "\\be2e\\b", "playwright", "cypress", "vitest", "jest", "browser qa", "verification loop", "verification before"]],
  ["Development > Code review", ["code review", "receiving code review", "requesting code review", "pull request", "peer review", "code quality", "repo scan"]],
  ["Development > Upgrades & migrations", ["\\bmigrat(?:e|ion|ing)", "\\bupgrade(?:s|ing)?", "\\brefactor(?:ing)?", "class to hooks", "cordova", "angularjs"]],
  ["Development > API design", ["api design", "contract first", "graphql", "openapi", "api gateway", "rest api"]],
  ["Development > Databases", ["postgres", "mysql", "sqlite", "mongo(?:db)?", "redis", "dynamodb", "database", "\\bsql\\b", "prisma", "clickhouse", "aurora", "documentdb", "neptune", "keyspaces", "elasticache", "\\brds\\b", "data lake", "\\bjpa\\b"]],
  ["Development > Accessibility", ["accessibility", "frontend a11y", "\\ba11y\\b", "wcag", "screen reader"]],
  ["Design > Motion", ["\\banimat(?:e|ion|ing|ions)\\b", "motion", "easing", "keyframe"]],
  ["Development > Frontend UI", ["react native", "\\breact\\b", "next(?:js)?", "\\bvue\\b", "nuxt", "svelte", "angular", "\\bflutter\\b", "\\bvite\\b", "\\bui\\b", "design system", "tailwind", "\\bcss\\b", "frontend", "swiftui", "jetpack compose", "compose multiplatform", "\\bsonner\\b", "toast", "\\bi18n\\b", "internationali[sz]", "mobile app", "mobile native"]],
  ["Development > Backend services", ["django", "fastapi", "nestjs", "\\brails\\b", "laravel", "spring ?boot", "express", "quarkus", "backend", "serverless", "lambda", "celery"]],
  ["Development > Auth & identity", ["\\boauth\\b", "\\bjwt\\b", "\\biam\\b", "sign in", "authentication", "\\bauth\\b"]],
  ["Development > Git & pull requests", ["\\bgit\\b", "worktree", "\\bcommit(?:s|ting)?\\b", "\\bbranch\\b", "pre commit"]],
  ["Development > CI & deployment", ["\\bci\\b", "\\bcd\\b", "github action", "\\bdeploy(?:ment|ing|er)?", "vercel"]],
  ["Development > Architecture", ["architecture", "software architect", "\\badr\\b", "decision record", "hexagonal", "domain model", "codebase design", "system design", "clean architecture"]],
  ["Development > Performance", ["react performance", "web performance", "wordpress performance", "drupal performance", "caching", "turbopack", "latency", "core web vitals"]],
  ["Development > Observability", ["observability", "\\blogging\\b", "\\btracing\\b", "opentelemetry"]],
  ["Development > Cloud infrastructure", ["\\baws\\b", "cloudformation", "\\bcdk\\b", "terraform", "kubernetes", "\\bdocker\\b", "\\bvpc\\b", "\\biam\\b", "cloudfront", "route53", "s3 bucket", "networking", "serverless"]],
  ["Development > AI agents", ["ai agent", "coding agent", "subagent", "langchain", "\\bmcp\\b", "orchestrat(?:e|or)\\b", "agentic", "parallel agents", "hookify", "eval harness"]],
  ["Development > AI applications", ["\\bllm\\b", "prompt injection", "prompt engineering", "ai sdk", "context window", "guardrail", "\\brag\\b"]],
  ["Development > Security engineering", ["threat model", "appsec", "owasp", "secrets scan", "dependency vet", "\\bcve\\b", "security review", "security audit", "securability", "\\bwaf\\b", "penetration", "access control", "cyber risk", "vendor risk", "security architect"]],
  ["Development > Scraping & extraction", ["\\bscrap(?:e|er|ing)", "\\bcrawl(?:er|ing)?", "actor development"]],
  ["Development > Language craft", ["typescript", "\\bpython\\b", "\\brust\\b", "golang", "\\bswift\\b", "kotlin", "\\bjava\\b", "\\bcpp\\b", "csharp", "\\bperl\\b", "\\bdotnet\\b", "coding standard", "\\bruntime\\b"]],
  ["Development > Documentation", ["readme", "api doc", "technical writ", "documentation", "docs governance", "code tour", "walkthrough", "writing skills", "writing guidelines"]],
  ["Writing > Articles", ["\\barticle\\b", "\\bblog\\b", "newsletter", "long form", "case study"]],
  ["Development > Error handling", ["error handling"]],

  // Media generation.
  ["Media > Video generation", ["text to video", "image to video", "video gen", "\\bvideo\\b", "\\bheygen\\b", "\\brunway\\b", "\\bluma\\b", "\\bkling\\b", "\\bsora\\b", "\\bveo\\b", "seedance", "talking head", "video studio", "explainer video", "video ad", "avatar", "lipsync", "lip sync", "trailer", "color grading", "\\bvfx\\b", "product demo", "slideshow", "comfyui", "comfiest", "\\bffmpeg\\b", "\\bcapcut\\b", "hyperframes", "make a video"]],
  ["Media > Image generation", ["text to image", "image gen", "\\bimage\\b", "midjourney", "dall e", "stable diffusion", "\\bflux\\b", "image studio", "ideogram", "firefly", "seedream", "image edit", "still image", "grok imagine"]],
  ["Media > Audio", ["\\baudio\\b", "voiceover", "\\bmusic\\b", "music generation", "text to music", "sound design", "\\bfoley\\b", "dubbing", "\\bdialogue\\b", "\\bspeech\\b", "speech to text", "transcription", "text to speech", "audiobook", "\\bvoice\\b", "elevenlabs", "\\blyria\\b", "stem separation", "sound effect"]],
  ["Media > 3D & scenes", ["\\b3d\\b", "spatial", "virtual production", "\\bterrain\\b", "scene developer"]],
  ["Media > Creative direction", ["storyboard", "shot direction", "character design", "creative direction", "previsuali[sz]"]],

  // Marketing — the growth job, not an incidental word.
  ["Marketing > SEO", ["\\bseo\\b", "search engine", "\\bserp\\b", "backlink", "sitemap", "schema markup", "keyword", "domain authority", "search optimization", "\\baeo\\b"]],
  ["Marketing > Ads", ["\\bads\\b", "\\bppc\\b", "meta ads", "google ads", "paid media", "retarget", "bid strategy", "ad creative", "ad account"]],
  ["Marketing > Email", ["\\bemail\\b", "newsletter", "cold email", "drip", "deliverability", "subject line"]],
  ["Marketing > Brand", ["\\bbrand\\b", "brand kit", "positioning"]],
  ["Marketing > Content", ["\\bcontent\\b", "caption", "carousel", "content strategist"]],
  ["Marketing > Social content", ["instagram", "tiktok", "linkedin", "\\btwitter\\b", "\\byoutube\\b", "\\breels\\b", "\\bshorts\\b", "social calendar", "social content", "\\bsocial\\b", "community", "\\bpodcast\\b", "\\bwebinar\\b"]],
  ["Marketing > Landing pages & CRO", ["\\bcro\\b", "conversion rate", "landing page", "\\blander\\b", "\\bsignup\\b", "paywall", "\\bonboarding\\b"]],
  ["Marketing > Copy", ["copywriting", "\\bcopy\\b", "headline", "sales page", "\\bvsl\\b", "direct response"]],
  ["Marketing > Audience research", ["audience", "customer research", "focus group", "voice of customer", "competitor", "\\babm\\b"]],
  ["Marketing > Launch & pricing", ["\\blaunch\\b", "\\bpricing\\b", "go to market", "\\bgtm\\b"]],
  ["Marketing > Affiliate", ["affiliate"]],
  ["Marketing > Influencer & PR", ["influencer", "\\bugc\\b", "public relation", "\\bpress\\b", "ambassador"]],
  ["Marketing > Analytics", ["attribution", "\\broi\\b", "share of voice", "marketing analytics", "ab test", "a b test", "ad performance", "performance media", "performance report", "performance monitor", "performance analy", "campaign analytics", "conversion tracking", "\\bpixel\\b", "\\butm\\b", "\\btracking\\b"]],

  // Commerce.
  ["E-commerce > Amazon listings", ["amazon listing", "\\basin\\b", "buybox", "listing trouble", "listing compliance", "listing search", "listing buy"]],
  ["E-commerce > Amazon operations", ["\\bfba\\b", "seller central", "amazon ads", "sp api", "\\bamazon\\b"]],
  ["E-commerce > Marketplaces", ["\\bshopify\\b", "\\bnoon\\b", "walmart", "\\bebay\\b", "\\betsy\\b"]],
  ["E-commerce > Payments", ["\\bstripe\\b", "\\bcheckout\\b", "\\brefund\\b", "payment"]],
  ["E-commerce > Store analytics", ["\\bgmv\\b", "\\baov\\b", "store performance", "repeat customer"]],

  // Legal work.
  ["Legal > Contract review", ["\\bnda\\b", "\\bmsa\\b", "\\bcontract\\b", "redline", "\\bclause\\b", "agreement review"]],
  ["Legal > Privacy", ["\\bgdpr\\b", "\\bccpa\\b", "privacy", "\\bdpa\\b", "data protection"]],
  ["Legal > Corporate governance", ["\\bboard\\b", "shareholder", "\\bgovernance\\b", "incorporation"]],
  ["Legal > Employment", ["employment", "\\bir35\\b", "freelancer", "\\bhiring\\b"]],
  ["Legal > Disputes", ["litigation", "\\bdispute\\b", "witness statement", "particulars of claim", "\\bcourt\\b", "\\bbail\\b", "\\bappeal\\b", "arbitration", "deposition", "cross examination", "\\bbrief\\b", "cease desist", "pleading"]],
  ["Legal > Drafting", ["\\bdraft(?:er|ing)?\\b"]],
  ["Legal > Research", ["case law", "citation", "chronolog", "case brief", "case file"]],
  ["Legal > Intellectual property", ["\\bpatent\\b", "trademark", "\\bcopyright\\b", "\\blicen[sc]"]],
  ["Legal > Regulatory compliance", ["\\bcompliance\\b", "ai act", "\\bregulatory\\b", "\\baml\\b", "\\bnis2\\b"]],
  ["Legal > Due diligence", ["due diligence", "\\bvdr\\b", "merger", "acquisition"]],

  // Business decisions.
  ["Business > Strategy", ["\\bstrategy\\b", "strategist", "\\bswot\\b", "five forces", "\\bansoff\\b", "100 day", "war gam", "market map", "decision memo", "\\bokr\\b", "business plan"]],
  ["Business > Finance", ["valuation", "\\bdcf\\b", "\\bnpv\\b", "\\birr\\b", "cash flow", "unit economics", "\\brevenue\\b", "\\bmargin\\b", "\\bbudget\\b", "break even", "profitab", "business case", "investment case", "fundrais", "investor", "invoice", "payable", "bookkeep"]],
  ["Business > Sales", ["\\bsales\\b", "\\bprospect(?:ing)?", "battle ?card", "\\bpitch\\b", "\\bdeal\\b", "cold call", "outbound", "lead qualif", "\\bicp\\b", "\\bchurn\\b", "\\bcrm\\b", "\\bsdr\\b", "\\bleads\\b", "\\bqbr\\b", "retention"]],
  ["Business > People", ["recruit", "\\bhiring\\b", "compensation", "onboarding plan"]],
  ["Business > Market intelligence", ["market intel", "\\bosint\\b", "competitive intel", "\\bswot\\b", "five forces", "market research"]],
  ["Business > Operations", ["\\boperation(?:s)?\\b", "\\bsop\\b", "supply chain", "org design", "change manage", "stakeholder", "handover", "workplan", "operating procedure", "capacity plan", "vendor"]],
  ["Business > Consulting method", ["\\bmece\\b", "issue tree", "hypothesis", "executive summ", "steering"]],

  // Data work.
  ["Data > Analysis", ["cohort", "segmentation", "time series", "\\beda\\b", "data analy", "root cause investigation", "\\banalysis\\b", "\\bnumpy\\b", "\\bpandas\\b", "scikit", "machine learning"]],
  ["Data > Dashboards & metrics", ["dashboard", "\\bkpi\\b", "\\bmetric(?:s)?\\b", "visuali[sz]"]],
  ["Data > Data quality", ["data quality", "data catalog", "schema mapper"]],
  ["Data > Pipelines", ["\\betl\\b", "fivetran", "lakehouse", "\\bpipeline\\b", "data pipeline"]],

  // Product work.
  ["Product > Specs & planning", ["\\bspec\\b", "requirement", "\\broadmap\\b", "\\bprd\\b", "writing plans", "executing plans", "brainstorm", "to tickets", "\\btriage\\b", "\\bprototype\\b", "intent driven"]],
  ["Product > Discovery", ["discovery", "user research", "\\binterview\\b", "\\bgrill"]],
];

const LEGAL_SOURCES = new Set([
  "claude-legal",
  "uk-legal",
  "ukummar-legal",
  "lq-skills",
  "kevin",
]);

const SOURCE_FALLBACK = {
  "claude-legal": "Legal > Practice support",
  "uk-legal": "Legal > Practice support",
  "ukummar-legal": "Legal > Practice support",
  "lq-skills": "Legal > Practice support",
  kevin: "Legal > Practice support",
  aws: "Development > Cloud infrastructure",
  owasp: "Development > Security engineering",
  phaedra: "Development > Security engineering",
  jmanico: "Development > Security engineering",
};

const DESCRIPTION_DENY = new Set([
  "architecture",
  "performance",
  "verification",
  "generation",
  "automation",
  "optimization",
  "management",
  "development",
  "experience",
  "production",
  "integration",
  "monitoring",
  "analytics",
  "strategy",
  "research",
  "content",
  "design",
  "process",
  "quality",
  "security",
  "platform",
  "workflow",
  "analysis",
  "planning",
  "review",
  "training",
  "support",
  "service",
  "business",
  "marketing",
  "customer",
  "product",
  "project",
  "solution",
  "framework",
  "model",
  "digital",
  "social",
  "growth",
  "market",
  "agent",
  "software",
  "application",
  "technical",
  "operational",
  "strategic",
  "system",
  "program",
  "enterprise",
  "professional",
  "infrastructure",
  "specialist",
  "engineer",
  "pipeline",
  "documentation",
  "community",
  "tracking",
  "retention",
  "troubleshoot",
  "troubleshooting",
  "guardrail",
  "authentication",
  "networking",
  "onboarding",
  "affiliate",
  "orchestrat",
  "orchestrate",
  "orchestrator",
  "walkthrough",
  "upgrade",
  "upgrades",
  "upgrading",
  "migration",
  "migrate",
  "refactor",
  "refactoring",
  "playwright",
  "exception",
  "systemdesign",
  "pullrequest",
  "errorhandling",
  "codereview",
  "peerreview",
  "interview",
  "prototype",
  "triage",
  "image",
  "video",
  "voice",
  "music",
  "brand",
  "launch",
  "pricing",
  "keyword",
  "audience",
  "competitor",
  "invoice",
  "investor",
  "database",
  "frontend",
  "backend",
  "testing",
  "deploy",
  "runtime",
  "pattern",
  "patterns",
]);

const compiled = RULES.map(([category, patterns]) => ({
  category,
  patterns: patterns.map((source) => new RegExp(source, "i")),
}));

function normalize(value) {
  return String(value || "")
    .toLowerCase()
    .replace(/[-_/.]+/g, " ")
    .replace(/[^a-z0-9+& ]+/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

function patternWeight(pattern) {
  const source = pattern.source.replace(/\(\?<[^)]*\)/g, "");
  const compact = source.replace(/\\b|\\s|\s|\(\?:.*?\)/g, "").replace(/[\\?+*()|[\]{}]/g, "");
  const phrase = source.includes(" ");
  const denied = DESCRIPTION_DENY.has(compact);
  const description = !denied && ((phrase && compact.length >= 10) || (!phrase && compact.length >= 8)) ? 8 : 0;
  if (phrase && compact.length >= 10) return { name: 14, description };
  if (compact.length >= 7) return { name: 11, description };
  return { name: 8, description };
}

function firstSentence(description) {
  const text = String(description || "").slice(0, 400);
  const end = text.search(/[.!?](\s|$)/);
  return text.slice(0, end === -1 ? 180 : Math.min(end, 180));
}

export function detectCategory(name, description, source) {
  const nameText = normalize(name);
  const descriptionText = normalize(firstSentence(description));
  if (/^(migrat|upgrade|refactor)/.test(nameText)) {
    return "Development > Upgrades & migrations";
  }
  let bestNameCategory = "Other";
  let bestNameScore = 0;
  let bestDescriptionCategory = "Other";
  let bestDescriptionScore = 0;

  for (const rule of compiled) {
    if (rule.category.startsWith("Legal >") && !LEGAL_SOURCES.has(source)) continue;
    let nameScore = 0;
    let descriptionScore = 0;
    for (const pattern of rule.patterns) {
      const weight = patternWeight(pattern);
      if (pattern.test(nameText)) nameScore = Math.max(nameScore, weight.name);
      else if (weight.description && pattern.test(descriptionText)) {
        descriptionScore = Math.max(descriptionScore, weight.description);
      }
    }
    if (nameScore > bestNameScore) {
      bestNameScore = nameScore;
      bestNameCategory = rule.category;
    }
    if (descriptionScore > bestDescriptionScore) {
      bestDescriptionScore = descriptionScore;
      bestDescriptionCategory = rule.category;
    }
  }

  if (bestNameScore >= 8) return bestNameCategory;
  if (bestDescriptionScore >= 8) return bestDescriptionCategory;
  return SOURCE_FALLBACK[source] || "Other";
}
