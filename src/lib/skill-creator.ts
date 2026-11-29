export type JobTemplate = {
  id: string;
  title: string;
  category: string;
  nameHint: string;
  summary: string;
  steps: string[];
  triggers: string[];
  outputs: string[];
  guardrails: string[];
};

export type Industry = {
  id: string;
  label: string;
  detail: string;
  stacks: string[];
  jobIds: string[];
};

export type InstallTarget = "cursor" | "claude" | "codex" | "agents";

export const INSTALL_TARGETS: { id: InstallTarget; label: string; detail: string }[] = [
  {
    id: "cursor",
    label: "Cursor",
    detail: "Writes .cursor/skills. Cursor loads that folder from this repo.",
  },
  {
    id: "claude",
    label: "Claude Code",
    detail: "Writes .claude/skills. Claude Code loads that folder from this repo.",
  },
  {
    id: "codex",
    label: "Codex",
    detail: "Writes .codex/skills. Codex loads that folder from this repo.",
  },
  {
    id: "agents",
    label: "Shared folder",
    detail: "Writes .agents/skills. Several agents already look in that folder.",
  },
];

export const JOBS: JobTemplate[] = [
  {
    id: "debug",
    title: "Find the cause of a failure",
    category: "Development > Debugging",
    nameHint: "trace-failures",
    summary: "Reproduce a bug once, name one cause, and prove the fix with the same steps.",
    steps: [
      "Write the failure in one sentence: what you expected, what happened, and the last change that could explain it.",
      "Reproduce it once. Keep the exact command, request, or click path.",
      "Read the error from the failure back to the first frame that belongs to this project.",
      "State one hypothesis. Test it with the smallest check that can falsify it.",
      "Apply one fix. Run the original reproduction again, then one neighboring case.",
    ],
    triggers: [
      "a bug report with no clear cause",
      "a test that failed after a recent change",
      "a production error you can reproduce",
    ],
    outputs: ["A one-line cause", "The reproduction steps", "The check that shows the fix holds"],
    guardrails: [
      "Do not stack multiple fixes before the first hypothesis is tested.",
      "Do not claim it is fixed without rerunning the original reproduction.",
    ],
  },
  {
    id: "test-first",
    title: "Write the test before the change",
    category: "Development > Testing",
    nameHint: "test-first",
    summary: "Start from a failing test, then change only enough code to make that test pass.",
    steps: [
      "Name the behavior in one sentence a user or caller could observe.",
      "Write the test that fails because that behavior is missing or wrong.",
      "Run it and confirm the failure reason matches the missing behavior.",
      "Change the smallest amount of production code that turns that test green.",
      "Add the edge case the first test did not cover: empty input, a denied permission, or a bad id.",
    ],
    triggers: [
      "a new feature",
      "a bug fix",
      "a refactor of working behavior",
    ],
    outputs: ["A failing test checked in with the change", "The command that runs it"],
    guardrails: [
      "Do not write the production change first and the test second.",
      "Do not weaken an assertion to make a red test pass.",
    ],
  },
  {
    id: "review",
    title: "Review a change before it merges",
    category: "Development > Code review",
    nameHint: "review-changes",
    summary: "Review the diff for behavior, risk, and missing proof, not for taste.",
    steps: [
      "Read the stated purpose of the change before reading the diff.",
      "List the user-visible or caller-visible behaviors the diff claims to change.",
      "Check each behavior against a test, a fixture, or a manual step in the pull request.",
      "Look for auth, data-loss, and migration risks in the touched files.",
      "Leave comments that name the file, the risk, and the change you want. Skip style nits the formatter owns.",
    ],
    triggers: [
      "a pull request is ready for review",
      "you are about to merge your own change",
    ],
    outputs: ["A short review: approve, or the blocking notes", "The missing test, if there is one"],
    guardrails: [
      "Do not approve a change whose tests were not run.",
      "Do not request a rewrite when a smaller correction answers the risk.",
    ],
  },
  {
    id: "api",
    title: "Design an API a caller can rely on",
    category: "Development > API design",
    nameHint: "shape-the-api",
    summary: "Name the resource, the errors, and one example before writing the handler.",
    steps: [
      "Name the resource and the one action this endpoint performs.",
      "Write a request and a success response with real field names.",
      "List the error cases: not found, forbidden, invalid input, conflict.",
      "Decide pagination, filtering, or idempotency only if a caller needs them now.",
      "Implement the handler to match the example. Do not add fields the example does not show.",
    ],
    triggers: [
      "a new endpoint",
      "a change to a public request or response",
    ],
    outputs: ["One example request and response", "The error cases"],
    guardrails: [
      "Do not return a different shape for the same error across endpoints.",
      "Do not add a version prefix unless an existing caller would break.",
    ],
  },
  {
    id: "schema",
    title: "Change the database without losing data",
    category: "Development > Databases",
    nameHint: "change-the-schema",
    summary: "Plan the migration, the backfill, and the rollback before editing queries.",
    steps: [
      "Write the current shape and the shape you need in one sentence each.",
      "Make the migration additive first: new column or table, with a default the old code can ignore.",
      "Backfill existing rows in a step you can rerun.",
      "Switch reads and writes only after the backfill has run.",
      "Drop the old shape in a later change, after the new path has been used.",
    ],
    triggers: [
      "a schema change",
      "a query that is wrong or too slow on real data",
    ],
    outputs: ["The migration", "How to tell the backfill finished", "What to run if it must be undone"],
    guardrails: [
      "Do not drop or rename a column in the same change that starts reading the new one.",
      "Do not invent production row counts. Say when a number is unknown.",
    ],
  },
  {
    id: "ui",
    title: "Build a screen people can finish",
    category: "Development > Frontend UI",
    nameHint: "build-the-screen",
    summary: "Ship the empty, loading, error, and success states of one task.",
    steps: [
      "Name the task the person is trying to finish on this screen.",
      "Lay out the success state with the real labels, not placeholder words.",
      "Add the empty state, the loading state, and the error state before polishing spacing.",
      "Make the primary action keyboard-reachable and named as a verb.",
      "Check the layout at a phone width and a desktop width.",
    ],
    triggers: [
      "a new screen",
      "a form or flow that is hard to finish",
    ],
    outputs: ["The four states", "The primary action label"],
    guardrails: [
      "Do not ship a screen whose only state is the happy path.",
      "Do not use placeholder copy in the labels a person reads.",
    ],
  },
  {
    id: "secure",
    title: "Check a change for security risk",
    category: "Development > Security engineering",
    nameHint: "check-the-risk",
    summary: "Look for auth gaps, injection, and secret leaks in the change you are about to ship.",
    steps: [
      "List the data the change reads or writes, and who is allowed to see it.",
      "Confirm every query or fetch is scoped to that caller.",
      "Check inputs that reach a query, a shell, HTML, or a file path.",
      "Search the diff for keys, tokens, and copied secrets.",
      "Name the residual risk in one sentence if you still ship.",
    ],
    triggers: [
      "auth, payments, uploads, or admin actions",
      "a change that handles customer data",
    ],
    outputs: ["Who can call it", "The checks you ran", "Any risk you are leaving in"],
    guardrails: [
      "Do not put a real secret in the skill, the diff, or the chat.",
      "Do not treat a hidden UI button as access control.",
    ],
  },
  {
    id: "migrate",
    title: "Upgrade or migrate a dependency",
    category: "Development > Upgrades & migrations",
    nameHint: "upgrade-safely",
    summary: "Move one dependency forward with a failing test as the guard.",
    steps: [
      "Pin the current version and the version you are moving to.",
      "Read the breaking changes that touch code this project imports.",
      "Write or pick a test that fails on the new version for the behavior you care about.",
      "Upgrade and fix only the breakages that test or the compiler names.",
      "Run the project's existing test command and record what you did not run.",
    ],
    triggers: [
      "a framework or library upgrade",
      "a migration off a deprecated API",
    ],
    outputs: ["From version and to version", "The test that covers the upgrade"],
    guardrails: [
      "Do not upgrade unrelated dependencies in the same change.",
      "Do not silence a type error with a blanket escape.",
    ],
  },
  {
    id: "observe",
    title: "Make a failure visible in production",
    category: "Development > Observability",
    nameHint: "see-failures",
    summary: "Add the log or metric that tells you this path failed, without logging secrets.",
    steps: [
      "Name the failure you want to notice next time.",
      "Choose one signal: a structured log line, a metric, or a trace span.",
      "Include an id you can search, the operation, and the outcome. Leave out secrets and raw personal data.",
      "Trigger the failure in a safe environment and find that signal.",
      "Write the search or dashboard filter another person can reuse.",
    ],
    triggers: [
      "a production incident with no useful log",
      "a new path that can fail quietly",
    ],
    outputs: ["The signal name", "The search that finds it"],
    guardrails: [
      "Do not log tokens, passwords, or full payment data.",
      "Do not add a second logging style beside the one the project already uses.",
    ],
  },
  {
    id: "spec",
    title: "Write the spec before building",
    category: "Product > Specs & planning",
    nameHint: "write-the-spec",
    summary: "Turn a request into scope, out-of-scope, and the check that says it is done.",
    steps: [
      "Restate the request as the outcome a person gets.",
      "List what is in this version and what is explicitly out.",
      "Name the decisions that are still open. Do not bury them as assumptions.",
      "Write the acceptance checks in observable terms.",
      "Stop at one page. Link the longer notes instead of pasting them.",
    ],
    triggers: [
      "a feature request that is still vague",
      "work that will touch more than one person",
    ],
    outputs: ["In scope and out of scope", "The acceptance checks"],
    guardrails: [
      "Do not start implementation while an open decision would change the design.",
      "Do not pad the spec with background the team already knows.",
    ],
  },
  {
    id: "discover",
    title: "Learn the problem from users",
    category: "Product > Discovery",
    nameHint: "learn-the-problem",
    summary: "Collect evidence from users before proposing a solution.",
    steps: [
      "Write the decision this research is meant to inform.",
      "Draft questions about past behavior, not about whether they like an idea.",
      "Talk to people who recently hit the problem. Note quotes and the context.",
      "Group what you heard into pains, workarounds, and constraints.",
      "Recommend one next step, and say what would change your mind.",
    ],
    triggers: [
      "you are about to build something nobody has asked to see",
      "a stakeholder wants a feature and the user pain is unclear",
    ],
    outputs: ["The decision the research informs", "Quotes tied to a next step"],
    guardrails: [
      "Do not treat a single interview as proof.",
      "Do not ask people to design the solution for you.",
    ],
  },
  {
    id: "landing",
    title: "Improve a page that should convert",
    category: "Marketing > Landing pages & CRO",
    nameHint: "tighten-the-page",
    summary: "Make one page say who it is for, what they get, and what to do next.",
    steps: [
      "Name the reader and the one action you want from them.",
      "Rewrite the headline so it states the outcome, not the product category.",
      "Put proof next to the claim it supports: a number, a customer, or a concrete detail.",
      "Cut sections that do not help that reader take the action.",
      "Check the page on a phone. The action must be visible without hunting.",
    ],
    triggers: [
      "a landing page, pricing page, or signup flow",
      "a page that gets traffic and few completions",
    ],
    outputs: ["The revised headline", "The single action", "The proof you used"],
    guardrails: [
      "Do not invent testimonials, customer counts, or performance numbers.",
      "Do not add a second competing action above the fold.",
    ],
  },
  {
    id: "seo",
    title: "Make a page answer a search",
    category: "Marketing > SEO",
    nameHint: "answer-the-search",
    summary: "Match one page to the query a person actually types, then make the page answer it.",
    steps: [
      "Write the query in the words a searcher would use.",
      "Open the page and say whether the title and first screen answer that query.",
      "Add the missing answer in the body. Do not stuff the query into every heading.",
      "Set the title and meta description from the answer, not from a slogan.",
      "Link to the one next page that searcher needs. Remove links that wander off.",
    ],
    triggers: [
      "a page that should rank for a known query",
      "a content brief for search",
    ],
    outputs: ["The query", "The title", "The paragraph that answers it"],
    guardrails: [
      "Do not invent search volume.",
      "Do not hide text for crawlers that a person does not see.",
    ],
  },
  {
    id: "launch",
    title: "Prepare a launch and a price",
    category: "Marketing > Launch & pricing",
    nameHint: "plan-the-launch",
    summary: "Decide who the launch is for, what is for sale, and what you will say on day one.",
    steps: [
      "Name the buyer and the job they hire this for.",
      "Write the offer in one sentence: what they get, at what price, starting when.",
      "List the assets for day one: page, email or post, and the in-product moment.",
      "Write the price and what is not included.",
      "Define the number you will look at after a week, and where it comes from.",
    ],
    triggers: [
      "a launch date is set",
      "pricing is still a guess",
    ],
    outputs: ["The offer sentence", "The day-one asset list", "The number you will check"],
    guardrails: [
      "Do not publish a price you cannot bill.",
      "Do not promise a feature that is not in this release.",
    ],
  },
  {
    id: "analyze",
    title: "Answer a question with data",
    category: "Data > Analysis",
    nameHint: "answer-with-data",
    summary: "Define the question, the population, and the cut before writing the query.",
    steps: [
      "Write the decision the number will change.",
      "Define who is in the population and the time window.",
      "Write the metric in words, including what you exclude.",
      "Run the query and show the result with the grain: per user, per order, per day.",
      "State the caveat that would most change the conclusion.",
    ],
    triggers: [
      "someone asks for a number to make a decision",
      "a dashboard figure is being questioned",
    ],
    outputs: ["The metric definition", "The result and its grain", "The main caveat"],
    guardrails: [
      "Do not average away the group the decision is about.",
      "Do not present a sample as the full population.",
    ],
  },
  {
    id: "dashboard",
    title: "Specify a dashboard someone will use",
    category: "Data > Dashboards & metrics",
    nameHint: "specify-the-dashboard",
    summary: "Pick the few numbers a person acts on, and say how fresh they must be.",
    steps: [
      "Name the person who opens this and the decision they make from it.",
      "Keep the first screen to the numbers that change that decision.",
      "Define each metric the same way the analysis skill would.",
      "Say how fresh the data must be, and what to show when it is late.",
      "Write the empty state for a new account with no rows yet.",
    ],
    triggers: [
      "a request for a new dashboard",
      "a report nobody trusts",
    ],
    outputs: ["The audience", "The metric list", "The freshness rule"],
    guardrails: [
      "Do not add a chart that does not change a decision.",
      "Do not mix two definitions of the same metric on one screen.",
    ],
  },
  {
    id: "listing",
    title: "Write a product listing",
    category: "E-commerce > Amazon listings",
    nameHint: "write-the-listing",
    summary: "Describe the product a shopper can verify, in the words they search.",
    steps: [
      "List the facts you can verify: materials, size, what is in the box, who it is for.",
      "Write the title from those facts and the search phrase, inside the marketplace limit.",
      "Write bullets that each remove one buying doubt.",
      "Remove claims you cannot support: medical, ranking, or superlatives.",
      "Check the images against the same facts. Do not show a variant the listing does not sell.",
    ],
    triggers: [
      "a new product listing",
      "a listing that is suppressed or converting poorly",
    ],
    outputs: ["Title", "Bullets", "The claims you refused to make"],
    guardrails: [
      "Do not invent reviews, rank, or certifications.",
      "Do not keyword-stuff the title past the point a shopper can read it.",
    ],
  },
  {
    id: "store-ops",
    title: "Run a store exception",
    category: "E-commerce > Amazon operations",
    nameHint: "handle-the-order",
    summary: "Resolve one order, stock, or account exception with the next action named.",
    steps: [
      "Identify the order, listing, or shipment and the exact state it is stuck in.",
      "Read the marketplace message or error before changing anything.",
      "Pick the one allowed next action: refund, replace, update stock, or reply.",
      "Do that action and record the id and the time.",
      "Tell the buyer or the operator what happened and what they should expect next.",
    ],
    triggers: [
      "a stuck order, a stock mismatch, or a buyer message",
    ],
    outputs: ["The state it was in", "The action taken", "What the buyer was told"],
    guardrails: [
      "Do not refund and replace the same unit unless the policy says so.",
      "Do not change a live price while handling a support exception.",
    ],
  },
  {
    id: "contract",
    title: "Review a contract for the business risk",
    category: "Legal > Contract review",
    nameHint: "review-the-contract",
    summary: "Mark the clauses that change money, liability, or the right to walk away.",
    steps: [
      "Say which party you are reading for, and what they are buying or selling.",
      "Find term, fees, liability cap, indemnity, termination, and data use.",
      "Mark each clause that is missing or that shifts risk onto your side.",
      "Propose replacement wording only for the clauses you marked.",
      "List questions a lawyer still needs to answer. Do not present the review as legal advice.",
    ],
    triggers: [
      "a contract, order form, or terms draft",
    ],
    outputs: ["The marked clauses", "Proposed wording", "Open legal questions"],
    guardrails: [
      "Do not tell the user the contract is safe to sign.",
      "Do not invent a governing law or a cap that is not in the draft.",
    ],
  },
  {
    id: "privacy",
    title: "Check how personal data is used",
    category: "Legal > Privacy",
    nameHint: "check-personal-data",
    summary: "Map what personal data a feature collects, why, and who else receives it.",
    steps: [
      "List the data fields the feature collects or reads.",
      "Write the purpose for each field. Drop fields with no purpose.",
      "Name every other system or vendor that receives the data.",
      "Say how long it is kept, or that retention is unknown.",
      "Note the notice or consent the person should see before collection.",
    ],
    triggers: [
      "a feature that collects account, payment, health, or tracking data",
    ],
    outputs: ["The field list", "The purpose", "Who else receives it"],
    guardrails: [
      "Do not claim compliance with a named law from this checklist alone.",
      "Do not copy real customer records into the skill or the chat.",
    ],
  },
  {
    id: "video",
    title: "Brief a video before generating it",
    category: "Media > Video generation",
    nameHint: "brief-the-video",
    summary: "Lock the audience, the shot, and the line before spending a generation.",
    steps: [
      "Name the viewer and the one thing they should understand or do.",
      "Write the spoken line or on-screen text at the length the format allows.",
      "Describe the shot: subject, setting, and what must not appear.",
      "Pick the duration and the aspect ratio for the place it will be posted.",
      "Generate once from that brief. Change the brief before generating a pile of variants.",
    ],
    triggers: [
      "a product video, ad, or explainer",
    ],
    outputs: ["The line", "The shot description", "Duration and aspect ratio"],
    guardrails: [
      "Do not generate a person who is meant to be a real customer.",
      "Do not put an unapproved claim in the spoken line.",
    ],
  },
  {
    id: "image",
    title: "Brief an image before generating it",
    category: "Media > Image generation",
    nameHint: "brief-the-image",
    summary: "Specify subject, crop, and text so the image matches the page it sits on.",
    steps: [
      "Say where the image will be used and the crop that place requires.",
      "Describe the subject and the setting in concrete nouns.",
      "List what must not appear.",
      "If the image contains words, write those words exactly.",
      "Generate, then check the words, the crop, and the forbidden list before using it.",
    ],
    triggers: [
      "a hero image, ad image, or product visual",
    ],
    outputs: ["The prompt", "The exact words in the image", "The crop"],
    guardrails: [
      "Do not depict a real person without a reason that is already approved.",
      "Do not hide a required disclosure outside the crop.",
    ],
  },
  {
    id: "strategy",
    title: "Frame a business decision",
    category: "Business > Strategy",
    nameHint: "frame-the-decision",
    summary: "Put the choice, the alternatives, and the recommendation on one page.",
    steps: [
      "Write the decision and the date it has to be made.",
      "List two or three real alternatives, including doing nothing.",
      "Compare them on the constraint that actually binds: money, time, or risk.",
      "Recommend one, and name what evidence would overturn it.",
      "Stop at one page.",
    ],
    triggers: [
      "a leadership choice with more than one real option",
    ],
    outputs: ["The decision", "The alternatives", "The recommendation"],
    guardrails: [
      "Do not present a single option as a choice.",
      "Do not invent market size or competitor numbers.",
    ],
  },
  {
    id: "sales",
    title: "Prepare a sales conversation",
    category: "Business > Sales",
    nameHint: "prep-the-call",
    summary: "Walk into the conversation knowing the buyer's job, the offer, and the next step.",
    steps: [
      "Write who you are talking to and the job they are trying to get done.",
      "State the offer in one sentence, including what it does not include.",
      "List the two objections you should be ready for, with a factual reply.",
      "Choose the next step you will ask for at the end.",
      "After the conversation, note what they said in their words.",
    ],
    triggers: [
      "a sales call, demo, or follow-up",
    ],
    outputs: ["The offer sentence", "Two objections", "The next step you asked for"],
    guardrails: [
      "Do not invent a discount or a feature to get the meeting.",
      "Do not log personal data you do not need for the follow-up.",
    ],
  },
];

const INDUSTRY_STEPS: Record<string, Record<string, string>> = {
  saas: {
    debug: "Include the tenant, the plan, and the request id in the reproduction when the bug depends on them.",
    "test-first": "Cover a second tenant or a user without permission, not only the happy path of the signed-in owner.",
    review: "Check that a query or cache key is scoped to the account that owns the data.",
    api: "If the endpoint changes billing or seats, show the before and after on the customer record.",
    schema: "Plan how existing tenants move. A new column needs a backfill, not only a default for new rows.",
    ui: "Show the signed-out, trial, and no-permission states if this screen depends on the account.",
    secure: "Treat another tenant's id in the request as a test. The response must not include their data.",
    observe: "Log the tenant id and the operation. Do not log the session token.",
    spec: "Say which plan or role is included in this version.",
    landing: "The page should say which kind of team it is for and what they do in the first session.",
  },
  marketplace: {
    listing: "Match the title and bullets to the variant that is actually for sale.",
    "store-ops": "Name the marketplace order id and do not change a live price as part of the exception.",
    debug: "Reproduce with the listing id or order id. A local guess is not a reproduction.",
    "test-first": "Cover an out-of-stock variant and a refunded order, not only a clean checkout.",
    secure: "Check that one seller cannot read another seller's orders.",
    landing: "Show the product, the price, and the delivery or return fact a shopper uses to decide.",
    schema: "Do not rewrite historical orders in place. Add the new field and backfill.",
  },
  mobile: {
    ui: "Check the task with a thumb on a narrow phone, including the keyboard open.",
    "test-first": "Cover offline or a failed request, not only the simulator's happy path.",
    debug: "Record the device, OS version, and the build number with the reproduction.",
    review: "Look for a permission prompt that fires before the person understands why.",
    secure: "Keep tokens out of logs and out of screenshots attached to the bug.",
    spec: "Name the platforms in this version. Do not imply desktop if you are not shipping it.",
  },
  data: {
    analyze: "State the grain and the warehouse table or event you used.",
    dashboard: "Say how late the pipeline may be before the number is misleading.",
    schema: "A model change needs the downstream dashboard or job called out.",
    debug: "Compare the row count of the source and the model before rewriting logic.",
    "test-first": "Fix a tiny fixture that fails for the wrong grain or a null key.",
    observe: "Alert on a stale load or a zero-row run, not only on an exception.",
  },
  agency: {
    spec: "Name the client, the deliverable, and what they will do with it.",
    review: "Check the change against the agreed scope before commenting on technique.",
    discover: "Separate what the client asked for from what their users did.",
    strategy: "The recommendation has to fit the engagement they already bought.",
    landing: "Use the client's proof. Do not borrow another brand's numbers.",
    debug: "Reproduce in the client's environment notes, not only on a local sample.",
  },
  media: {
    video: "Name the channel and the length before writing the line.",
    image: "Match the crop to the placement: feed, hero, or thumbnail.",
    landing: "The page and the video must make the same claim.",
    spec: "List the assets in this round and the round they are not in.",
  },
  regulated: {
    contract: "Say you are flagging risk, not clearing the document for signature.",
    privacy: "If the data is health, finance, or about a child, say so at the top.",
    secure: "Access to production records needs a reason and a trail.",
    review: "A change to consent, retention, or export needs an explicit note in the review.",
    spec: "Write the data you will collect and the data you will not.",
  },
  internal: {
    ui: "Assume the person is in a hurry between other tasks. Make the next action obvious.",
    api: "Prefer the internal auth the company already uses.",
    schema: "Name the system of record. Do not create a second copy of the same employee or customer table.",
    debug: "Include the internal account or ticket id in the reproduction.",
    spec: "Name the team that will operate this after launch.",
    secure: "SSO group membership is not a substitute for a check on the record itself.",
  },
  devtools: {
    "test-first": "Cover a caller who uses the public API, not only an internal helper.",
    api: "Write the example a stranger can paste. Note anything that breaks existing callers.",
    review: "A public API change needs a migration note in the review.",
    debug: "Reproduce with the published interface, not a private function.",
    migrate: "Ship a migration note with the version bump.",
    spec: "Say what is public and what is internal in this release.",
  },
};

export const INDUSTRIES: Industry[] = [
  {
    id: "saas",
    label: "SaaS product",
    detail: "A signed-in product with accounts, plans, and a team behind it.",
    stacks: ["TypeScript", "Next.js", "React", "Postgres", "Stripe", "Auth"],
    jobIds: ["debug", "test-first", "review", "api", "schema", "ui", "secure", "observe", "spec", "landing"],
  },
  {
    id: "marketplace",
    label: "Store or marketplace",
    detail: "Listings, orders, payouts, and shoppers who do not have an account yet.",
    stacks: ["Shopify", "Stripe", "Postgres", "Next.js", "Amazon"],
    jobIds: ["listing", "store-ops", "debug", "test-first", "secure", "landing", "schema"],
  },
  {
    id: "mobile",
    label: "Mobile app",
    detail: "A phone app people use in short sessions, often offline.",
    stacks: ["React Native", "Swift", "Kotlin", "TypeScript"],
    jobIds: ["ui", "test-first", "debug", "review", "secure", "spec"],
  },
  {
    id: "data",
    label: "Data or ML product",
    detail: "Pipelines, metrics, and models people use to make a call.",
    stacks: ["SQL", "Python", "dbt", "warehouse"],
    jobIds: ["analyze", "dashboard", "schema", "debug", "test-first", "observe"],
  },
  {
    id: "agency",
    label: "Client work",
    detail: "Work delivered to a client against a scope and a date.",
    stacks: ["Docs", "Figma", "Next.js", "Webflow"],
    jobIds: ["spec", "review", "discover", "strategy", "landing", "debug"],
  },
  {
    id: "media",
    label: "Content or media",
    detail: "Video, images, and pages that have to agree with each other.",
    stacks: ["Video", "Image generation", "Next.js", "Copy"],
    jobIds: ["video", "image", "landing", "spec"],
  },
  {
    id: "regulated",
    label: "Legal, finance, or health",
    detail: "Work where a wrong sentence or a loose permission has a real cost.",
    stacks: ["Docs", "Postgres", "Auth", "Audit log"],
    jobIds: ["contract", "privacy", "secure", "review", "spec"],
  },
  {
    id: "internal",
    label: "Internal tool",
    detail: "Software for your own team, usually behind SSO.",
    stacks: ["Next.js", "Postgres", "SSO", "TypeScript"],
    jobIds: ["ui", "api", "schema", "debug", "spec", "secure"],
  },
  {
    id: "devtools",
    label: "Library or developer tool",
    detail: "Something other developers install, call, or upgrade.",
    stacks: ["TypeScript", "Node", "CLI", "Tests"],
    jobIds: ["test-first", "api", "review", "debug", "migrate", "spec"],
  },
  {
    id: "custom",
    label: "Something else",
    detail: "Describe the project. The jobs below stay, worded for that description.",
    stacks: ["TypeScript", "Python", "Docs"],
    jobIds: ["debug", "test-first", "review", "spec", "ui", "secure", "api"],
  },
];

export function jobById(id: string): JobTemplate | undefined {
  return JOBS.find((job) => job.id === id);
}

export function industryById(id: string): Industry | undefined {
  return INDUSTRIES.find((industry) => industry.id === id);
}

export function jobsForIndustry(industryId: string): JobTemplate[] {
  const industry = industryById(industryId);
  if (!industry) return [];
  return industry.jobIds
    .map((id) => jobById(id))
    .filter((job): job is JobTemplate => Boolean(job));
}

export function toSkillSlug(value: string): string {
  const slug = value
    .toLowerCase()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 48)
    .replace(/-$/g, "");
  return slug || "project-skill";
}

export function suggestSkillName(nameHint: string, project: string): string {
  const projectSlug = toSkillSlug(project);
  if (!projectSlug || projectSlug === "project-skill") return nameHint;
  const head = projectSlug.split("-")[0];
  if (!head || nameHint.includes(head)) return nameHint;
  return toSkillSlug(`${nameHint}-${head}`);
}

export function installPath(target: InstallTarget, slug: string): string {
  if (target === "claude") return `.claude/skills/${slug}/SKILL.md`;
  if (target === "codex") return `.codex/skills/${slug}/SKILL.md`;
  if (target === "agents") return `.agents/skills/${slug}/SKILL.md`;
  return `.cursor/skills/${slug}/SKILL.md`;
}

function yamlQuote(value: string): string {
  return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"').replace(/\n/g, " ")}"`;
}

export type SkillBuildInput = {
  industryId: string;
  project: string;
  job: JobTemplate;
  stacks: string[];
  triggers: string[];
  outputs: string[];
  guardrails: string[];
  notes: string;
  name: string;
};

export function buildDescription(input: SkillBuildInput): string {
  const industry = industryById(input.industryId);
  const project = input.project.trim();
  const where = project || industry?.label || "this project";
  const stack = input.stacks.slice(0, 3).join(", ");
  const trigger = input.triggers[0] || input.job.triggers[0] || "the task matches this skill";
  const stackSentence = stack ? ` on ${stack}` : "";
  const sentence = `${input.job.summary.replace(/\.$/, "")} for ${where}${stackSentence}. Use this when the task involves ${trigger}.`;
  return sentence.replace(/\s+/g, " ").trim();
}

export function buildSkillMarkdown(input: SkillBuildInput): string {
  const industry = industryById(input.industryId);
  const slug = toSkillSlug(input.name);
  const description = buildDescription(input);
  const project = input.project.trim();
  const extra = industry ? INDUSTRY_STEPS[industry.id]?.[input.job.id] : undefined;
  const steps = extra ? [...input.job.steps, extra] : input.job.steps;
  const stack = input.stacks.length > 0 ? input.stacks.join(", ") : "the stack already in the repo";
  const triggers = input.triggers.length > 0 ? input.triggers : input.job.triggers;
  const outputs = input.outputs.length > 0 ? input.outputs : input.job.outputs;
  const guardrails = input.guardrails.length > 0 ? input.guardrails : input.job.guardrails;
  const title = input.job.title;
  const lines = [
    "---",
    `name: ${slug}`,
    `description: ${yamlQuote(description)}`,
    "---",
    "",
    `# ${title}`,
    "",
    description,
    "",
    "## This project",
    "",
    `- Kind of work: ${industry?.label || "Project"}`,
    `- Project: ${project || "Use the name of the repo you are in."}`,
    `- Stack to respect: ${stack}`,
    "",
    "## When to use",
    "",
    ...triggers.map((trigger) => `- ${trigger}`),
    "",
    "## Steps",
    "",
    ...steps.map((step, index) => `${index + 1}. ${step}`),
    "",
    "## Done when",
    "",
    ...outputs.map((output) => `- ${output}`),
    "",
    "## Do not",
    "",
    ...guardrails.map((rule) => `- ${rule}`),
  ];
  const notes = input.notes.trim();
  if (notes) {
    lines.push("", "## Notes from the author", "", notes);
  }
  lines.push("");
  return lines.join("\n");
}

export function buildInstallCommand(target: InstallTarget, slug: string, markdown: string): string {
  const filePath = installPath(target, slug);
  const directory = filePath.slice(0, filePath.lastIndexOf("/"));
  const body = markdown.replaceAll("OLI_SKILL", "OLI_SKILL_").replace(/\n?$/, "\n");
  return `mkdir -p ${directory}\ncat > ${filePath} << 'OLI_SKILL'\n${body}OLI_SKILL\necho "Added ${filePath}"`;
}

export function buildAgentPrompt(target: InstallTarget, slug: string, markdown: string): string {
  const filePath = installPath(target, slug);
  return `Create \`${filePath}\` in this repo with exactly the content below. Do not change the wording. Afterward, tell me the path you wrote.\n\n${markdown}`;
}

export function relatedCatalogSkills<T extends { category: string; name: string }>(
  skills: T[],
  category: string,
  limit = 3
): T[] {
  const parent = category.split(" > ")[0];
  const exact = skills.filter((skill) => skill.category === category);
  const close = skills.filter(
    (skill) => skill.category.startsWith(`${parent} > `) && skill.category !== category
  );
  const picked: T[] = [];
  const seen = new Set<string>();
  for (const skill of [...exact, ...close]) {
    const key = skill.name.toLowerCase();
    if (seen.has(key)) continue;
    seen.add(key);
    picked.push(skill);
    if (picked.length >= limit) break;
  }
  return picked;
}
