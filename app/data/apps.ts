import type { Locale, TranslationKey } from "../i18n/translations";

export type AppFeature = {
  name: string;
  free: boolean;
  pro: boolean;
  enterprise: boolean;
};

export type RoadmapItem = {
  title: string;
  status: "shipped" | "built" | "in-progress" | "planned";
};

export type AppLaunchStatus = "live" | "demo" | "coming-soon";

export type AppData = {
  slug: string;
  name: string;
  tagline: string;
  description: string;
  category: string;
  canDo: string;
  bestFor: string;
  clickTarget: string;
  launchStatus: AppLaunchStatus;
  icon: string;
  iconDark: string;
  favicon: string;
  screenshots: {
    src: string;
    srcDark?: string;
    alt: string;
    caption: string;
    /** Zoom crop for captures where UI overlaps the hero circle. */
    framing?: "hero-focus";
  }[];
  features: AppFeature[];
  roadmap: RoadmapItem[];
  demoUrl?: string;
  sourceUrl?: string;
  /** `gumroad` = paid template CTA; `github` = public repo CTA (default gumroad when sourceUrl set). */
  sourceKind?: "gumroad" | "github";
  /**
   * SPDX id when the GitHub repo is actually open-source licensed (e.g. "MIT").
   * Without it the repo is public to read only — the page must not invite forking or redeploying.
   */
  sourceLicense?: string;
  /** Hide the Pro pricing column while Pro offers nothing beyond Free (no empty "Upgrade"). */
  hidePro?: boolean;
  comingSoon?: boolean;
  /** Invite-only product: free to request access via contact. */
  earlyAccess?: boolean;
  /** Hide from the homepage shelf (still listed in /apps catalog). */
  hideFromHome?: boolean;
  /** Watch It Decide film featuring this product, embedded on its detail page (ADR-0024). */
  watchVideo?: { id: string; title: string; captionKey: TranslationKey };
};

type LocalizedAppCopy = Partial<
  Pick<AppData, "tagline" | "description" | "category" | "canDo" | "bestFor" | "clickTarget">
> & {
  features?: string[];
  roadmap?: string[];
  screenshots?: string[];
};

export const apps: AppData[] = [
  {
    slug: "meal-coach",
    name: "XingAI Eating Decision",
    tagline: "Eat Better",
    icon: "/meal-coach-icon.png",
    iconDark: "/meal-coach-icon-dark.png",
    favicon: "/favicon-meal-coach.png",
    demoUrl: "https://meal.xingai.app/",
    sourceUrl: "https://uwspstar.gumroad.com/l/ai-meal-planner-nextjs-fastapi",
    sourceKind: "gumroad",
    description:
      "Next-meal Eating Decision — type or scan what you are about to eat, get a fiber-first order and optional health-aware meal repair. Not a calorie tracker.",
    category: "Health AI",
    canDo: "Decide what to eat now, how to eat it, and what to skip — with time, place, and budget constraints.",
    bestFor: "People who want a calm next-meal answer without weekly meal-plan overhead.",
    clickTarget: "Product details, free demo, and source-code option.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/food-demo-light.jpg",
        srcDark: "/food-demo-dark.jpg",
        alt: "XingAI Eating Decision",
        caption: "Eating Decision flow",
      },
    ],
    features: [
      { name: "Quick Decide + Ask Meal AI", free: true, pro: true, enterprise: true },
      { name: "Scan Plate photo attach (describe foods; vision not live)", free: true, pro: true, enterprise: true },
      { name: "Time / place / budget constraints", free: true, pro: true, enterprise: true },
      { name: "Health Mode meal repair", free: true, pro: true, enterprise: true },
      { name: "Why-not-others explanations", free: true, pro: true, enterprise: true },
      { name: "Weekly meal plan", free: false, pro: true, enterprise: true },
      { name: "Grocery list export", free: false, pro: true, enterprise: true },
      { name: "API access", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Core next-meal decision engine", status: "shipped" },
      { title: "Light & dark theme UI", status: "shipped" },
      { title: "Scan Plate photo attach (manual describe)", status: "shipped" },
      { title: "Plate vision / OCR auto-fill", status: "planned" },
      { title: "Dietary preference filters", status: "in-progress" },
      { title: "Weekly meal planner", status: "planned" },
      { title: "Grocery list generation", status: "planned" },
    ],
  },
  {
    slug: "cook-ai",
    name: "XingAI Cook AI",
    tagline: "Cook Smarter",
    icon: "/cook-ai-icon.png",
    iconDark: "/cook-ai-icon-dark.png",
    favicon: "/favicon-cook-ai.png",
    demoUrl: "https://cook.xingai.app/",
    description:
      "Tell us what you have — scan the fridge or type ingredients, then Decide for me: one meal, what you may still need to buy, and steps. Live at cook.xingai.app.",
    category: "Cooking AI",
    canDo: "Turn what you already have into one practical cooking decision\u2014not a recipe browse.",
    bestFor: "Busy home cooks who need tonight\u2019s dish, not a feed of options.",
    clickTarget: "Product details and live demo.",
    launchStatus: "live",
    screenshots: [
      {
        src: "/cook-demo-light.jpg",
        srcDark: "/cook-demo-dark.jpg",
        alt: "XingAI Cook AI",
        caption: "What I have \u2192 confirm \u2192 one meal decision \u2192 cook",
      },
    ],
    features: [
      { name: "Fridge scan \u2192 confirm inventory", free: true, pro: true, enterprise: true },
      { name: "Type ingredients + Decide for me", free: true, pro: true, enterprise: true },
      { name: "One meal + optional buy list", free: true, pro: true, enterprise: true },
      { name: "Step-by-step cooking", free: true, pro: true, enterprise: true },
      { name: "Speed / servings / meal slot", free: true, pro: true, enterprise: true },
      { name: "Ingredient idea pages", free: true, pro: true, enterprise: true },
      { name: "en / \u4e2d\u6587 / \ud55c\uad6d\uc5b4 UI", free: true, pro: true, enterprise: true },
      { name: "Light & dark theme", free: true, pro: true, enterprise: true },
      { name: "Pantry & My Meals (local memory)", free: false, pro: true, enterprise: true },
      { name: "API access", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Decide-first inventory \u2192 one meal \u2192 cook", status: "shipped" },
      { title: "Scan confirm chips + rate limits", status: "shipped" },
      { title: "Ingredient idea pages (en/zh)", status: "shipped" },
      { title: "Live demo at cook.xingai.app", status: "shipped" },
      { title: "Pantry / My Meals after completion proven", status: "planned" },
      { title: "Real step timers", status: "planned" },
      { title: "Weekly meal planning", status: "planned" },
    ],
  },
  {
    slug: "outfit-ai",
    name: "XingAI Wear AI",
    tagline: "Dress Smarter",
    icon: "/outfit-ai-icon.png",
    iconDark: "/outfit-ai-icon-dark.png",
    favicon: "/favicon-outfit-ai.png",
    demoUrl: "https://wear.xingai.app/",
    description:
      "Style and outfit decisions with structured AI guidance\u2014fewer tabs, clearer choices, and confidence before you walk out the door.",
    category: "Wear AI",
    canDo: "Recommend an outfit using occasion, weather, and style context.",
    bestFor: "People who want faster, more confident daily outfit choices.",
    clickTarget: "Product details and live demo.",
    launchStatus: "live",
    screenshots: [
      {
        src: "/outfit-demo-light.jpg",
        srcDark: "/outfit-demo-dark.jpg",
        alt: "XingAI Wear AI",
        caption: "Occasion \u2192 outfit recommendation \u2192 decide",
      },
    ],
    features: [
      { name: "AI outfit recommendation", free: true, pro: true, enterprise: true },
      { name: "Weather and occasion context", free: true, pro: true, enterprise: true },
      { name: "Demo model look preview", free: true, pro: true, enterprise: true },
      { name: "Local profile and saved looks", free: true, pro: true, enterprise: true },
    ],
    roadmap: [
      { title: "AI outfit recommendation", status: "shipped" },
      { title: "Confidence-first decision flow", status: "shipped" },
      { title: "Wardrobe-aware outfit suggestions", status: "planned" },
    ],
  },
  {
    slug: "routine-ai",
    watchVideo: {
      id: "Z6UyXsnom3A",
      title: "I Gave One Homepage Three Jobs — One Failed Live, One Banned My Mornings",
      captionKey: "appsWatchLead2",
    },
    name: "XingAI Routine AI",
    tagline: "Live Better",
    icon: "/routine-ai-icon.png",
    iconDark: "/routine-ai-icon-dark.png",
    favicon: "/favicon-routine-ai.png",
    demoUrl: "https://routine.xingai.app/",
    description:
      "Decide a weekly rhythm that sticks — describe your habit context, pick focus and cadence, get one realistic plan with next actions and a gentle nudge.",
    category: "Routine AI",
    canDo: "Create a realistic habit rhythm with next actions and gentle nudges.",
    bestFor: "People rebuilding routines without rigid productivity systems.",
    clickTarget: "Product details and free demo.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/routine-demo-light.jpg",
        srcDark: "/routine-demo-dark.jpg",
        alt: "XingAI Routine AI",
        caption: "Context \u2192 rhythm \u2192 live it",
      },
    ],
    features: [
      { name: "Habit context input", free: true, pro: true, enterprise: true },
      { name: "Focus & cadence presets", free: true, pro: true, enterprise: true },
      { name: "Rhythm recommendation (demo + optional OpenAI)", free: true, pro: true, enterprise: true },
      { name: "Next actions & gentle nudge", free: true, pro: true, enterprise: true },
      { name: "Profile & light check-in (device-local)", free: true, pro: true, enterprise: true },
      { name: "Light & dark theme", free: true, pro: true, enterprise: true },
      { name: "Saved routines & history", free: false, pro: true, enterprise: true },
      { name: "API access", free: false, pro: false, enterprise: true },
      { name: "Custom branding", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Context \u2192 rhythm \u2192 live it flow", status: "shipped" },
      { title: "Light & dark theme UI", status: "shipped" },
      { title: "Demo rhythm engine (offline fallback)", status: "shipped" },
      { title: "Live demo on routine.xingai.app", status: "shipped" },
      { title: "OpenAI routine recommendations", status: "planned" },
      { title: "Habit design templates", status: "planned" },
      { title: "Accountability without guilt", status: "planned" },
    ],
  },
  {
    slug: "sat-ai",
    name: "XingAI SAT AI",
    tagline: "Prep Smarter",
    icon: "/sat-ai-icon.svg",
    iconDark: "/sat-ai-icon.svg",
    favicon: "/sat-ai-icon.svg",
    demoUrl: "https://sat.xingai.app/",
    description:
      "SAT mistake review for students — photo, screenshot, or a missed question in, and structured AI feedback explains the error and turns it into a study plan.",
    category: "Education AI",
    canDo: "Analyze SAT Math and Reading & Writing mistakes with OCR, explanations, and next steps.",
    bestFor: "Students who want to stop repeating missed SAT question patterns.",
    clickTarget: "Product details and free demo at sat.xingai.app.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/sat-demo-light.png",
        srcDark: "/sat-demo-dark.png",
        alt: "XingAI SAT AI",
        caption: "Photo OCR \u2192 mistake analysis \u2192 study plan",
      },
    ],
    features: [
      { name: "Photo OCR mistake capture", free: true, pro: true, enterprise: true },
      { name: "Upload screenshot OCR", free: true, pro: true, enterprise: true },
      { name: "Manual question input", free: true, pro: true, enterprise: true },
      { name: "SAT Math analysis", free: true, pro: true, enterprise: true },
      { name: "Reading & Writing review", free: true, pro: true, enterprise: true },
      { name: "Explain / improve / concept / plan flow", free: true, pro: true, enterprise: true },
      { name: "Local mistake history", free: true, pro: true, enterprise: true },
      { name: "Progress and weak-area tracking", free: false, pro: true, enterprise: true },
      { name: "Higher weekly analysis limit", free: false, pro: true, enterprise: true },
      { name: "Custom school or tutoring setup", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Photo, upload, and text mistake flow", status: "shipped" },
      { title: "OpenAI-powered SAT mistake analysis", status: "shipped" },
      { title: "Dark and Apple-like light themes", status: "shipped" },
      { title: "Mobile web camera and upload QA", status: "in-progress" },
      { title: "Account sync for cross-device study history", status: "planned" },
      { title: "Tutor and classroom dashboards", status: "planned" },
    ],
  },
  {
    slug: "research-ai",
    name: "XingAI Research AI",
    tagline: "Decide What to Learn",
    icon: "/research-ai-icon.svg",
    iconDark: "/research-ai-icon.svg",
    favicon: "/research-ai-icon.svg",
    demoUrl: "https://research.xingai.app/",
    description:
      "Learning Decision System — enter a topic and background, get a verdict (Learn Now / Later / Skip / Delegate), a 30-minute route, takeaways, and ranked sources.",
    category: "Learning AI",
    canDo: "Score learning ROI for your background and return a clear next-step route.",
    bestFor: "Engineers, PMs, and learners who need a go/no-go call before diving into a new topic.",
    clickTarget: "Product details and live demo.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/research-demo-light.jpg",
        srcDark: "/research-demo-dark.jpg",
        alt: "XingAI Research AI",
        caption: "Hero visual — learning decision system",
      },
    ],
    features: [
      { name: "Topic + background context input", free: true, pro: true, enterprise: true },
      { name: "Decision card with verdict & scores", free: true, pro: true, enterprise: true },
      { name: "One-sentence topic orientation", free: true, pro: true, enterprise: true },
      { name: "30-minute learning route", free: true, pro: true, enterprise: true },
      { name: "Top 5 takeaways", free: true, pro: true, enterprise: true },
      { name: "Ranked authoritative sources", free: true, pro: true, enterprise: true },
      { name: "Anonymous usage (no account)", free: true, pro: true, enterprise: true },
      { name: "Saved library & history", free: false, pro: true, enterprise: true },
      { name: "Hot discussions layer", free: false, pro: true, enterprise: true },
      { name: "Team shared research", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Decision-first result page", status: "shipped" },
      { title: "OpenAI synthesis + demo fallback", status: "shipped" },
      { title: "Mobile chrome + en/zh/ko", status: "shipped" },
      { title: "research.xingai.app deploy", status: "shipped" },
      { title: "Worker cache + Brave search pipeline", status: "planned" },
      { title: "Hot discussions (HN / Reddit / X)", status: "planned" },
      { title: "Personal library & accounts", status: "planned" },
    ],
  },
  {
    slug: "learn-ai",
    name: "XingAI Learn AI",
    tagline: "Learn With Structure",
    icon: "/learn-ai-icon.svg",
    iconDark: "/learn-ai-icon.svg",
    favicon: "/learn-ai-icon.svg",
    demoUrl: "https://learn.xingai.app/",
    description:
      "Guided AI learning for one topic at a time—turn a goal, question, or weak spot into a short lesson path with checks, practice prompts, and next steps.",
    category: "Learning AI",
    canDo: "Build a focused learning session with explanations, practice, and review checkpoints.",
    bestFor: "Learners who already know what they want to study and need a structured path to make progress.",
    clickTarget: "Product details and demo at learn.xingai.app.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/learn-ai-demo-light.jpg",
        srcDark: "/learn-ai-demo-dark.jpg",
        alt: "XingAI Learn AI",
        caption: "Today decision — what to practice next",
      },
    ],
    features: [
      { name: "Topic or goal input", free: true, pro: true, enterprise: true },
      { name: "Structured lesson path", free: true, pro: true, enterprise: true },
      { name: "Concept explanation", free: true, pro: true, enterprise: true },
      { name: "Practice prompts", free: true, pro: true, enterprise: true },
      { name: "Checkpoint questions", free: true, pro: true, enterprise: true },
      { name: "Next-step study plan", free: true, pro: true, enterprise: true },
      { name: "Saved progress", free: false, pro: true, enterprise: true },
      { name: "Personal learning history", free: false, pro: true, enterprise: true },
      { name: "Classroom or team setup", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Guided learning session demo", status: "shipped" },
      { title: "Mobile-first learning flow", status: "shipped" },
      { title: "learn.xingai.app demo", status: "shipped" },
      { title: "Saved progress and review history", status: "planned" },
      { title: "Personalized spaced review", status: "planned" },
    ],
  },
  {
    slug: "growth-monitor",
    name: "XingAI Growth Monitor",
    hideFromHome: true,
    tagline: "Fix Pages First",
    icon: "/growth-monitor-icon.svg",
    iconDark: "/growth-monitor-icon.svg",
    favicon: "/growth-monitor-icon.svg",
    demoUrl: "https://growth.xingai.app/",
    description:
      "Growth Monitor turns Search Console data and page crawls into a ranked daily fix list — which page to fix first, and why. Built by XingAI to run SEO/AEO across its own product family.",
    category: "Operations AI",
    canDo: "Rank which XingAI pages to fix first from GSC, crawl signals, and AI issue summaries.",
    bestFor: "XingAI operators managing portfolio SEO/AEO across *.xingai.app properties.",
    clickTarget: "Internal dashboard (early access).",
    launchStatus: "demo",
    earlyAccess: true,
    comingSoon: false,
    screenshots: [
      {
        src: "/og-image-growth-monitor.png",
        alt: "XingAI Growth Monitor",
        caption: "Daily growth decision overview",
      },
    ],
    features: [
      { name: "Site manager + GSC OAuth", free: true, pro: true, enterprise: true },
      { name: "Daily scan worker on Fly.io", free: true, pro: true, enterprise: true },
      { name: "Overview ranked fix list", free: true, pro: true, enterprise: true },
      { name: "Fix Center Cursor prompts", free: true, pro: true, enterprise: true },
      { name: "en / zh / ko UI", free: true, pro: true, enterprise: true },
      { name: "Multi-tenant SaaS", free: false, pro: false, enterprise: false },
    ],
    roadmap: [
      { title: "Fly API + Vercel dashboard split", status: "shipped" },
      { title: "GSC OAuth per site", status: "shipped" },
      { title: "Daily supercronic scan", status: "shipped" },
      { title: "Mobile + i18n compliance pass", status: "shipped" },
      { title: "Automated sitemap submit", status: "planned" },
    ],
  },
  {
    slug: "ops-status",
    name: "XingAI Ops Status",
    hideFromHome: true,
    tagline: "Uptime at a Glance",
    icon: "/ops-status-icon.svg",
    iconDark: "/ops-status-icon.svg",
    favicon: "/ops-status-icon.svg",
    demoUrl: "https://xingai-ops-status.vercel.app/",
    description:
      "Lightweight HTTP uptime board for XingAI deployments\u2014probe product fronts and APIs from one status page. Not an APM.",
    category: "Operations AI",
    canDo: "Watch which *.xingai.app fronts and APIs respond healthy, with timeouts and expected status codes per monitor.",
    bestFor: "Operators who need a fast public probe board before digging into logs or APM.",
    clickTarget: "Live status board and setup guide.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/ops-status-demo-light.jpg",
        srcDark: "/ops-status-demo-dark.jpg",
        alt: "XingAI Ops Status",
        caption: "Multi-product uptime probes",
      },
    ],
    features: [
      { name: "JSON or env monitor list", free: true, pro: true, enterprise: true },
      { name: "GET/HEAD probes with expected status", free: true, pro: true, enterprise: true },
      { name: "Per-monitor timeout notes", free: true, pro: true, enterprise: true },
      { name: "In-app setup guide", free: true, pro: true, enterprise: true },
      { name: "Vercel Cron revalidation", free: true, pro: true, enterprise: true },
      { name: "Pre-deploy smoke probes", free: true, pro: true, enterprise: true },
    ],
    roadmap: [
      { title: "Public Vercel status board", status: "shipped" },
      { title: "monitors.json + MONITORS_JSON override", status: "shipped" },
      { title: "Setup guide at /setup", status: "shipped" },
      { title: "status.xingai.app alias", status: "planned" },
      { title: "Alert webhooks", status: "planned" },
    ],
  },
  {
    slug: "evidence-engine",
    name: "XingAI Evidence Engine",
    tagline: "Verify Every Statement",
    icon: "/evidence-engine-icon.svg",
    iconDark: "/evidence-engine-icon.svg",
    favicon: "/evidence-engine-icon.svg",
    description:
      "Statement → evidence → citation check. Research docs become checked statements with per-source verdicts — supported, partial, blocked-by-paywall, or uncited.",
    category: "Research AI",
    canDo: "Pull every statement that needs backing out of a document, tie each to its cited source, check reachability, and grade support with coverage metrics.",
    bestFor: "Researchers and analysts who need to know which statements in a document actually hold up against their citations.",
    clickTarget: "Product details and verification dashboard demo.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/evidence-engine-demo-light.jpg",
        srcDark: "/evidence-engine-demo-dark.jpg",
        alt: "XingAI Evidence Engine",
        caption: "Citation verification dashboard",
      },
    ],
    features: [
      { name: "Statement extraction (deterministic + LLM)", free: true, pro: true, enterprise: true },
      { name: "Source reachability & paywall detection", free: true, pro: true, enterprise: true },
      { name: "Per-statement support verdicts with quotes", free: true, pro: true, enterprise: true },
      { name: "Citation coverage & unsupported-rate metrics", free: true, pro: true, enterprise: true },
      { name: "Every-Eval-Ever record export", free: true, pro: true, enterprise: true },
      { name: "Markdown verification report", free: true, pro: true, enterprise: true },
    ],
    roadmap: [
      { title: "Statement → evidence → citation pipeline", status: "shipped" },
      { title: "Local verification dashboard (EN/中文/한국어)", status: "shipped" },
      { title: "Atomic statement splitting", status: "shipped" },
      { title: "Counter-evidence retrieval", status: "planned" },
      { title: "PDF ingest", status: "planned" },
      { title: "Research AI Evidence Workspace (public UI)", status: "planned" },
    ],
  },
  {
    slug: "eval-registry",
    name: "XingAI Eval Registry",
    hideFromHome: true,
    tagline: "Diff Your Evals",
    icon: "/eval-registry-icon.svg",
    iconDark: "/eval-registry-icon.svg",
    favicon: "/eval-registry-icon.svg",
    sourceUrl: "https://github.com/xingaiapp/xingai-eval-registry",
    sourceLicense: "MIT",
    sourceKind: "github",
    description:
      "An Every-Eval-Ever-compatible evaluation registry—store, validate, and diff AI eval results with a fail-on-regression CI gate. Code open source; your evaluation data stays private.",
    category: "Operations AI",
    canDo: "Register eval runs as EEE-shaped JSON records, compare any two runs metric-by-metric, and fail CI when a metric regresses.",
    bestFor: "Teams shipping AI features who want regressions caught by a gate, not by users.",
    clickTarget: "Product details and open-source repo.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/eval-registry-demo-light.jpg",
        srcDark: "/eval-registry-demo-dark.jpg",
        alt: "XingAI Eval Registry",
        caption: "Regression gate diff between two eval runs",
      },
    ],
    features: [
      { name: "Every Eval Ever record schema", free: true, pro: true, enterprise: true },
      { name: "One JSON file per record, git-diffable", free: true, pro: true, enterprise: true },
      { name: "Metric direction semantics (higher/lower is better)", free: true, pro: true, enterprise: true },
      { name: "diff --fail-on-regression CI gate", free: true, pro: true, enterprise: true },
      { name: "Private data directory override", free: true, pro: true, enterprise: true },
      { name: "MIT licensed", free: true, pro: true, enterprise: true },
    ],
    roadmap: [
      { title: "EEE-shaped records + CLI (add/list/show/diff)", status: "shipped" },
      { title: "First consumer: Evidence Engine", status: "shipped" },
      { title: "CI regression gate in consumer repos", status: "in-progress" },
      { title: "Evaluation card export", status: "planned" },
      { title: "Second consumer: SAT AI / statement verification", status: "planned" },
    ],
  },
  {
    slug: "daily-assistant",
    name: "XingAI Daily Assistant",
    tagline: "Finish Yesterday First",
    icon: "/daily-assistant-icon.svg",
    iconDark: "/daily-assistant-icon.svg",
    favicon: "/daily-assistant-icon.svg",
    demoUrl: "https://daily.xingai.app/",
    description:
      "Personal daily ops agent\u2014carry-over todos, inbox triage, and one short focus plan. Human approves anything that leaves the machine.",
    category: "Productivity AI",
    canDo: "Surface leftover work and mail that needs you, then suggest a short daily focus order.",
    bestFor: "People drowning in unfinished tasks and email who want a morning brief, not another habit app.",
    clickTarget: "Product details and free demo at daily.xingai.app.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/daily-assistant-demo-light.svg",
        srcDark: "/daily-assistant-demo-dark.svg",
        alt: "XingAI Daily Assistant",
        caption: "Daily brief with carry-over todos and inbox triage",
      },
    ],
    features: [
      { name: "Daily brief (leftovers + hot mail)", free: true, pro: true, enterprise: true },
      { name: "App-owned todos with carry-over", free: true, pro: true, enterprise: true },
      { name: "EN / 中文 / 한국어 + light/dark", free: true, pro: true, enterprise: true },
      { name: "Gmail read + draft (Approve to send)", free: false, pro: true, enterprise: true },
      { name: "Calendar write / Notion sync", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Product scaffold + chrome + legal/SEO", status: "shipped" },
      { title: "Mock inbox + local todos + brief", status: "shipped" },
      { title: "Persisted todo store (device-local)", status: "shipped" },
      { title: "Gmail OAuth read + draft (no auto-send)", status: "planned" },
      { title: "daily.xingai.app deploy", status: "shipped" },
    ],
  },
  {
    slug: "passive-income",
    name: "XingAI Passive Income Idea",
    tagline: "One Idea Worth Doing Today",
    icon: "/passive-income-icon.svg",
    iconDark: "/passive-income-icon.svg",
    favicon: "/passive-income-icon.svg",
    demoUrl: "https://passive.xingai.app/",
    sourceUrl: "https://github.com/xingaiapp/xingai-passive-income-ideas",
    sourceKind: "github",
    description:
      "One-Idea passive income research for an operator profile — web board, email Summary, and A4 PDF when research runs. Informational only; not financial advice.",
    category: "Wealth AI",
    canDo: "Review the latest fit Idea with capital, time, income band, risks, and a 30-minute next step.",
    bestFor: "Experienced builders seeking long-term passive or cash-flow income without tip spam.",
    clickTarget: "Open the live product at passive.xingai.app.",
    launchStatus: "live",
    comingSoon: false,
    screenshots: [
      {
        src: "/passive-income-demo-light.svg",
        srcDark: "/passive-income-demo-dark.svg",
        alt: "XingAI Passive Income Idea",
        caption: "Today Idea board with fit, income band, and 30-minute action",
      },
    ],
    features: [
      { name: "Today Idea board + fit scores", free: true, pro: true, enterprise: true },
      { name: "Archive + PDF / JSON snapshots", free: true, pro: true, enterprise: true },
      { name: "EN / 中文 / 한국어 + light/dark", free: true, pro: true, enterprise: true },
      { name: "Scheduled research worker + email", free: false, pro: true, enterprise: true },
      { name: "Custom operator profile pack", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "project-init shell + legal/SEO/AEO", status: "shipped" },
      { title: "Today Idea UI + archive + PDF publish", status: "shipped" },
      { title: "passive.xingai.app deploy", status: "shipped" },
      { title: "Report worker PDF + Resend (daily cadence)", status: "planned" },
      { title: "Live Idea feed continuity", status: "in-progress" },
    ],
  },
  {
    slug: "founder-ai",
    name: "XingAI Founder AI",
    tagline: "From Signal to Startup Decision",
    icon: "/founder-icon.svg",
    iconDark: "/founder-icon.svg",
    favicon: "/founder-icon.svg",
    description:
      "AI co-founder for solo founders—turns real signals from GitHub, Product Hunt, and research blogs into scored opportunities, a product plan, and a daily founder brief.",
    category: "Founder AI",
    canDo: "Extract trends from primary sources, score them as opportunities, and draft a PRD you can act on.",
    bestFor: "Solo founders who want a decision each morning instead of another feed to read.",
    clickTarget: "Roadmap details and early-access contact. Target: founder.xingai.app (not live yet).",
    launchStatus: "coming-soon",
    comingSoon: true,
    screenshots: [
      {
        src: "/founder-og.svg",
        alt: "XingAI Founder AI",
        caption: "Signal → scored opportunity → PRD brief (concept)",
      },
    ],
    features: [
      { name: "Signal ingestion (GitHub / Product Hunt / blogs)", free: true, pro: true, enterprise: true },
      { name: "Opportunity scoring + PRD draft", free: true, pro: true, enterprise: true },
      { name: "Daily founder brief", free: true, pro: true, enterprise: true },
      { name: "Idea tracker + entity graph", free: false, pro: true, enterprise: true },
      { name: "Team workspace", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Signal ingestion + trend extraction", status: "built" },
      { title: "Opportunity scoring + PRD generation", status: "built" },
      { title: "Idea tracker + entity graph + daily brief", status: "built" },
      { title: "founder.xingai.app deploy", status: "planned" },
      { title: "Public preview", status: "planned" },
    ],
  },
  {
    slug: "home-ai",
    name: "XingAI Home",
    tagline: "See it. Know it. Fix it.",
    icon: "/home-ai-icon.png",
    iconDark: "/home-ai-icon-dark.png",
    favicon: "/home-ai-icon.png",
    sourceUrl: "https://github.com/xingaiapp/xingai-home-ai",
    sourceKind: "github",
    description:
      "Preview for a home-repair decision: a sample photo leads to DIY steps or the trade to call. Safety answers can replace repair steps. Photos are not uploaded.",
    category: "Home AI",
    canDo: "Walk a sample leak to one next step, with tools, a sample budget, or a plumber path.",
    bestFor: "People who want a clear DIY-or-pro answer before they buy parts or book someone.",
    clickTarget: "Open the live preview at home.xingai.app.",
    launchStatus: "demo",
    comingSoon: false,
    demoUrl: "https://home.xingai.app/",
    screenshots: [
      {
        src: "/home-demo-light.jpg",
        srcDark: "/home-demo-dark.jpg",
        alt: "XingAI Home sample decision",
        caption: "Photo step to a DIY or pro decision",
      },
    ],
    features: [
      { name: "Sample photo to DIY or pro path", free: true, pro: true, enterprise: true },
      { name: "Safety screen before repair steps", free: true, pro: true, enterprise: true },
      { name: "EN / 中文 / 한국어 + light/dark", free: true, pro: true, enterprise: true },
      { name: "Live photo diagnosis", free: false, pro: true, enterprise: true },
    ],
    roadmap: [
      { title: "project-init shell + legal/SEO/AEO", status: "shipped" },
      { title: "Sample sink-leak flow", status: "shipped" },
      { title: "home.xingai.app preview", status: "shipped" },
      { title: "Real photo diagnosis", status: "planned" },
    ],
  },
  {
    slug: "parent-ai",
    name: "XingAI Parent AI",
    tagline: "Family Support",
    icon: "/parent-ai-icon.png",
    iconDark: "/parent-ai-icon-dark.png",
    favicon: "/favicon-parent-ai.png",
    description:
      "Parenting decision support\u2014schedules, milestones, and gentle guidance so you feel prepared instead of overwhelmed.",
    category: "Parenting AI",
    canDo: "Organize parenting decisions around routines, milestones, and next steps.",
    bestFor: "Parents who want calm guidance without information overload.",
    clickTarget: "Roadmap details and early-access contact.",
    launchStatus: "coming-soon",
    screenshots: [
      { src: "/parent-demo-light.jpg", srcDark: "/parent-demo-dark.jpg", alt: "XingAI Parent AI", caption: "Parenting guidance flow" },
    ],
    features: [
      { name: "Age-aware milestone tracking", free: true, pro: true, enterprise: true },
      { name: "Schedule & routine suggestions", free: true, pro: true, enterprise: true },
      { name: "Gentle next-step guidance", free: true, pro: true, enterprise: true },
    ],
    comingSoon: true,
    roadmap: [
      { title: "Age-aware milestone tracking", status: "planned" },
      { title: "Schedule & routine suggestions", status: "planned" },
      { title: "Public preview", status: "planned" },
    ],
  },
  {
    slug: "engineering-coach",
    name: "XingAI Engineering Communication Coach",
    tagline: "Speak Like a Senior",
    icon: "/engineering-coach-icon.svg",
    iconDark: "/engineering-coach-icon.svg",
    favicon: "/engineering-coach-icon.svg",
    sourceUrl: "https://github.com/xingaiapp/xingai-engineering-coach-ai",
    sourceKind: "github",
    description:
      "14-day communication & charisma training for non-native engineers\u2014trust, conflict, feedback, and leadership English in real Azure/.NET scenarios\u2014not just grammar.",
    category: "Learning AI",
    canDo: "Follow a 14-day curriculum, practice real engineering scenarios, get Level 1/2/3 rewrites, and save reusable senior phrases.",
    bestFor: "Engineers who need clearer workplace English for PRs, incidents, design reviews, and stakeholder updates.",
    clickTarget: "Product details and GitHub source.",
    launchStatus: "coming-soon",
    comingSoon: true,
    screenshots: [
      {
        src: "/engineering-coach-demo-light.jpg",
        srcDark: "/engineering-coach-demo-dark.jpg",
        alt: "XingAI Engineering Communication Coach",
        caption: "Daily skill + line-by-line communication review",
      },
    ],
    features: [
      { name: "14-day communication curriculum", free: true, pro: true, enterprise: true },
      { name: "Line-by-line + Level 1/2/3 review", free: true, pro: true, enterprise: true },
      { name: "Reusable senior phrases", free: true, pro: true, enterprise: true },
      { name: "EN / 中文 / 한국어 UI", free: true, pro: true, enterprise: true },
      { name: "Decision ledger memory", free: true, pro: true, enterprise: true },
      { name: "Optional LLM review upgrade", free: false, pro: true, enterprise: true },
      { name: "Email / push delivery", free: false, pro: true, enterprise: true },
      { name: "Team coaching packs", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Mobile chrome + en/zh/ko + SEO/AEO", status: "shipped" },
      { title: "14-day Communication & Charisma curriculum", status: "shipped" },
      { title: "Decision ledger adoption", status: "shipped" },
      { title: "engineering-coach.xingai.app deploy", status: "planned" },
      { title: "Persistent history + weekly report", status: "planned" },
      { title: "Email / push delivery", status: "planned" },
    ],
  },
  {
    slug: "tech-blog",
    name: "XingAI Tech Blog",
    tagline: "How We Ship",
    icon: "/tech-blog-icon.svg",
    iconDark: "/tech-blog-icon.svg",
    favicon: "/tech-blog-icon.svg",
    demoUrl: "https://blog.xingai.app/",
    sourceUrl: "https://github.com/xingaiapp/xingai-tech-blog",
    sourceKind: "github",
    description:
      "Public engineering archive for XingAI decision systems — architecture, cache boundaries, MCP gates, and production notes. English and 中文. Not an investing blog.",
    category: "Engineering",
    canDo: "Read bilingual posts on how XingAI products are built, filter by tag, and open the Markdown source on GitHub.",
    bestFor: "Builders who want the architecture notes behind XingAI products, not a marketing funnel.",
    clickTarget: "Open the live site at blog.xingai.app.",
    launchStatus: "live",
    comingSoon: false,
    screenshots: [
      {
        src: "/tech-blog-demo-light.jpg",
        srcDark: "/tech-blog-demo-dark.jpg",
        alt: "XingAI Tech Blog",
        caption: "Latest posts \u2192 bilingual article",
      },
    ],
    features: [
      { name: "English + 中文 posts", free: true, pro: true, enterprise: true },
      { name: "EN / 中文 / 한국어 UI", free: true, pro: true, enterprise: true },
      { name: "Tag archive + sitemap", free: true, pro: true, enterprise: true },
      { name: "Public Markdown source", free: true, pro: true, enterprise: true },
      { name: "Light / dark theme", free: true, pro: true, enterprise: true },
    ],
    roadmap: [
      { title: "Static site from existing Markdown", status: "shipped" },
      { title: "blog.xingai.app Vercel + DNS", status: "shipped" },
      { title: "Korean article translations", status: "planned" },
    ],
  },
  {
    slug: "travel-ai",
    name: "XingAI Travel AI",
    tagline: "Explore Better",
    icon: "/travel-ai-icon.png",
    iconDark: "/travel-ai-icon-dark.png",
    favicon: "/favicon-travel-ai.png",
    demoUrl: "https://travel.xingai.app/decide",
    sourceUrl: "https://github.com/xingaiapp/xingai-travel-ai",
    // Every Pro feature is also Free today; show Pro again once it has something of its own.
    hidePro: true,
    sourceKind: "github",
    description:
      "AI travel decision system — compare destinations, pick one best-fit trip with honest trade-offs, then open partner search links. Compare first, plan second.",
    category: "Travel AI",
    canDo: "Compare destinations by dates, origin, budget, travelers, style, pace, and constraints. Includes an optional \u201cSurprise me\u201d inspire mode.",
    bestFor: "Travelers who are not sure where to go yet and want one practical recommendation before booking.",
    clickTarget: "Product details and live decision demo.",
    launchStatus: "live",
    screenshots: [
      {
        src: "/travel-demo-light.jpg",
        srcDark: "/travel-demo-dark.jpg",
        alt: "XingAI Travel AI",
        caption: "Decide \u2192 compare \u2192 book-first plan",
      },
    ],
    features: [
      { name: "Region and city comparison", free: true, pro: true, enterprise: true },
      { name: "Honest trade-off notes", free: true, pro: true, enterprise: true },
      { name: "Style and pace matching", free: true, pro: true, enterprise: true },
      { name: "Book-first itinerary checklist", free: true, pro: true, enterprise: true },
      { name: "First-time city guide (Hong Kong): sourced places, 3 routes, map", free: true, pro: true, enterprise: true },
      { name: "Light/dark theme and mobile UI", free: true, pro: true, enterprise: true },
      // Device-local /trips is Free today — do not sell it as Pro until accounts sync.
      { name: "Trip history (this browser only)", free: true, pro: true, enterprise: true },
      { name: "Team or agency configuration", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Destination comparison system", status: "shipped" },
      { title: "Inspire / Surprise me mode", status: "shipped" },
      { title: "Book-first itinerary preview", status: "shipped" },
      { title: "First-time city guide: Hong Kong", status: "shipped" },
      { title: "Local trip history (this browser)", status: "shipped" },
      { title: "Synced trip history (account)", status: "planned" },
      { title: "Deeper weather, entry-rule, and safety context", status: "planned" },
    ],
  },
  {
    slug: "shop-radar",
    name: "ShopRadar",
    tagline: "Stop Guessing What To Sell",
    icon: "/shop-radar-icon.svg",
    iconDark: "/shop-radar-icon.svg",
    favicon: "/shop-radar-icon.svg",
    demoUrl: "https://shopradar.xingai.app/",
    description:
      "AI product radar — scores ideas and aims to return a daily Top 3. Public site is a waitlist plus a labeled sample; live scoring is not running yet.",
    category: "Commerce AI",
    canDo: "Read the scoring model, inspect a sample Top 3, and join the waitlist at shopradar.xingai.app.",
    bestFor: "Dropshippers who want a weighted product score instead of guessing the next SKU.",
    clickTarget: "Open the waitlist at shopradar.xingai.app.",
    launchStatus: "demo",
    comingSoon: false,
    screenshots: [
      {
        src: "/shop-radar-demo-light.svg",
        srcDark: "/shop-radar-demo-dark.svg",
        alt: "ShopRadar five-dimension score radar",
        caption: "Five scores on one radar, then a daily Top 3",
      },
    ],
    features: [
      { name: "Waitlist site at shopradar.xingai.app", free: true, pro: true, enterprise: true },
      { name: "EN / 中文 / 한국어 and light/dark themes", free: true, pro: true, enterprise: true },
      { name: "Trend / competition / margin / video / risk rubric", free: true, pro: true, enterprise: true },
      { name: "Labeled sample report", free: true, pro: true, enterprise: true },
      { name: "Legal pages and informational disclaimer", free: true, pro: true, enterprise: true },
      { name: "Live daily radar scoring", free: false, pro: false, enterprise: false },
    ],
    roadmap: [
      { title: "Product landing with XingAI chrome", status: "shipped" },
      { title: "EN / 中文 / 한국어, copper chrome, green radar", status: "shipped" },
      { title: "Waitlist via email", status: "shipped" },
      { title: "Live daily Top 3 scoring", status: "planned" },
      { title: "Email delivery of the daily report", status: "planned" },
    ],
  },
  {
    slug: "decision-agent",
    watchVideo: {
      id: "NuxLP51Vr-8",
      title: "I Gave One Decision Agent Three Goals — It Handed One Answer Back Twice",
      captionKey: "appsWatchLead3",
    },
    name: "XingAI Decision Agent",
    tagline: "Outcome In. Decision Out.",
    icon: "/decision-agent-icon.svg",
    iconDark: "/decision-agent-icon.svg",
    favicon: "/decision-agent-icon.svg",
    demoUrl: "https://decision.xingai.app/",
    description:
      "State an investment outcome, then review a structured brief projected from Invest AI’s public AI-map cache. It does not invent allocations or place trades.",
    category: "Finance AI",
    canDo: "Turn an investment goal into an inspectable public-research brief from worker cache.",
    bestFor: "People who want a decision-first research workflow without automated trading.",
    clickTarget: "Open the live site at decision.xingai.app.",
    launchStatus: "demo",
    comingSoon: false,
    screenshots: [
      {
        src: "/decision-agent-demo-light.svg",
        srcDark: "/decision-agent-demo-dark.svg",
        alt: "XingAI Decision Agent",
        caption: "Outcome → research → risk → human-reviewed decision brief",
      },
    ],
    features: [
      { name: "Public site at decision.xingai.app", free: true, pro: true, enterprise: true },
      { name: "EN / 中文 / 한국어 and light/dark themes", free: true, pro: true, enterprise: true },
      { name: "Demo reads Invest AI worker cache", free: true, pro: true, enterprise: true },
      { name: "Legal pages and human confirmation gate", free: true, pro: true, enterprise: true },
      { name: "Empty state instead of an invented brief", free: true, pro: true, enterprise: true },
      { name: "No broker connection or autonomous trades", free: true, pro: true, enterprise: true },
    ],
    roadmap: [
      { title: "Next.js product shell with mobile navigation", status: "shipped" },
      { title: "EN / 中文 / 한국어 and light/dark themes", status: "shipped" },
      { title: "Live at decision.xingai.app", status: "shipped" },
      { title: "Worker-cache projection from Invest AI", status: "in-progress" },
      { title: "Holdings-aware personal brief", status: "planned" },
    ],
  },
  {
    slug: "investment-assistant",
    name: "XingAI Invest AI",
    tagline: "AI supply-chain research map",
    icon: "/investment-ai-icon.png",
    iconDark: "/investment-ai-icon-dark.png",
    favicon: "/favicon-investment-ai.png",
    demoUrl: "https://invest.xingai.app/ai-map",
    description:
      "AI supply-chain research: public map, cited 13F rows, and alerts you define. Educational only — not a buy list.",
    category: "Finance AI",
    canDo: "Read AI supply-chain layers, cited public filings, and set your own research thresholds.",
    bestFor: "Self-directed investors who want structure and sources before they argue about a ticker.",
    clickTarget: "Product details and the live AI Industry Map.",
    launchStatus: "live",
    screenshots: [
      { src: "/invest-demo-light.jpg", srcDark: "/invest-demo-dark.jpg", alt: "XingAI Invest AI", caption: "AI Industry Map" },
    ],
    features: [
      { name: "AI Industry Map", free: true, pro: true, enterprise: true },
      { name: "Ticker research pages", free: true, pro: true, enterprise: true },
      { name: "Method notes (cache, 13F lag)", free: true, pro: true, enterprise: true },
      { name: "Legal disclaimers & terms", free: true, pro: true, enterprise: true },
      { name: "Alerts you define", free: true, pro: true, enterprise: true },
      { name: "Research console (free with sign-in)", free: true, pro: true, enterprise: true },
      { name: "More tracked symbols & delivery (Pro, after legal review)", free: false, pro: true, enterprise: true },
      { name: "API access", free: false, pro: false, enterprise: true },
      { name: "Custom branding & white-label", free: false, pro: false, enterprise: true },
      { name: "Dedicated support SLA", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Worker cache dashboard", status: "shipped" },
      { title: "Live at invest.xingai.app", status: "shipped" },
      { title: "Public AI Industry Map", status: "shipped" },
      { title: "Voluntary support (Stripe tips)", status: "shipped" },
      { title: "User-defined research alerts", status: "shipped" },
      { title: "Paid plans after legal review", status: "in-progress" },
    ],
  },
  {
    slug: "performance-sim",
    watchVideo: {
      id: "BqiTQF1k7Zs",
      title: "I Gave One Homepage Three Jobs — Its Paper Account Was Halted at -47%",
      captionKey: "appsWatchLead4",
    },
    name: "Performance Sim",
    tagline: "Simulate Rules",
    icon: "/performance-sim-icon.png",
    iconDark: "/performance-sim-icon-dark.png",
    favicon: "/favicon-performance-sim.png",
    demoUrl: "https://lab.xingai.app/",
    description:
      "Performance simulation lab\u2014compare different trading rules and see paper outcomes without touching a broker.",
    category: "Finance AI",
    canDo: "Run a paper-style performance simulation under different rule sets.",
    bestFor: "People who want to sanity-check a rule before they treat it as real.",
    clickTarget: "Opens the live demo at lab.xingai.app.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/performance-sim-demo-light.jpg",
        srcDark: "/performance-sim-demo-dark.jpg",
        alt: "Performance Sim demo",
        caption: "Performance simulation overview",
      },
    ],
    features: [
      { name: "Rule-based simulation", free: true, pro: true, enterprise: true },
      { name: "Multi-rule comparison", free: true, pro: true, enterprise: true },
      { name: "Paper P&L chart", free: true, pro: true, enterprise: true },
      { name: "Win/loss & drawdown stats", free: false, pro: true, enterprise: true },
      { name: "Custom date-range backtesting", free: false, pro: true, enterprise: true },
      { name: "Export results (CSV)", free: false, pro: true, enterprise: true },
      { name: "API access", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Public demo at lab.xingai.app", status: "shipped" },
      { title: "Win/loss and drawdown analytics", status: "in-progress" },
      { title: "Custom date-range backtesting", status: "planned" },
      { title: "CSV export & report generation", status: "planned" },
    ],
  },
  {
    slug: "t-today",
    name: "T Today",
    tagline: "Plan Today",
    icon: "/t-today-icon.png",
    iconDark: "/t-today-icon-dark.png",
    favicon: "/favicon-t-today.png",
    demoUrl: "https://t.xingai.app/",
    earlyAccess: true,
    description:
      "Trading plan helper — turn your holdings screenshot into rules + an AI plan. The basic view is free with no sign-in; AI analysis is invite-only for now.",
    category: "Finance AI",
    canDo: "Convert a holdings screenshot into a structured plan for the day.",
    bestFor: "Active traders who want a repeatable pre-market checklist and plan.",
    clickTarget: "Basic features are open at t.xingai.app; request free early access for AI analysis.",
    launchStatus: "demo",
    screenshots: [
      {
        src: "/t-today-demo-light.jpg",
        srcDark: "/t-today-demo-dark.jpg",
        alt: "T Today demo",
        caption: "Daily plan flow",
      },
    ],
    features: [
      { name: "Holdings \u2192 plan workflow", free: true, pro: true, enterprise: true },
      { name: "Screenshot-to-rules parsing", free: true, pro: true, enterprise: true },
      { name: "AI daily plan generation", free: true, pro: true, enterprise: true },
      { name: "Pre-market checklist", free: false, pro: true, enterprise: true },
      { name: "Trade journal & review", free: false, pro: true, enterprise: true },
      { name: "Multi-account support", free: false, pro: false, enterprise: true },
      { name: "API access", free: false, pro: false, enterprise: true },
    ],
    roadmap: [
      { title: "Early access at t.xingai.app", status: "shipped" },
      { title: "Pre-market checklist export", status: "planned" },
      { title: "Trade journal & end-of-day review", status: "planned" },
      { title: "Public launch", status: "planned" },
    ],
  },
];

export function getAppBySlug(slug: string): AppData | undefined {
  return apps.find((a) => a.slug === slug);
}

const localizedAppCopy: Partial<
  Record<Locale, Partial<Record<string, LocalizedAppCopy>>>
> = {
  zh: {
    "passive-income": {
      tagline: "今天只做一個 Idea",
      category: "財富 AI",
      description:
        "面向特定畫像的被動收入 Idea 研究——看板、郵件 Summary 與 A4 PDF（研究跑通時更新）。僅供參考，非投資建議。公開演示：passive.xingai.app。",
      canDo: "檢視最新貼合技能與資金階段的 Idea，含適合度、收入區間、風險與 30 分鐘行動。",
      bestFor: "有工程與管理背景、想建立長期被動/現金流收入、討厭點子清單的人。",
      clickTarget: "開啟線上產品：passive.xingai.app。",
      screenshots: ["今日 Idea 看板：適合度、收入區間與 30 分鐘行動"],
      features: [
        "今日 Idea 看板與適合度",
        "歸檔 + PDF / JSON 快照",
        "EN / 中文 / 한국어 + 淺/深色",
        "定時研究 worker + 郵件",
        "定製畫像包",
      ],
      roadmap: [
        "project-init 殼 + 法律/SEO/AEO",
        "今日 Idea UI + 歸檔 + PDF 釋出",
        "passive.xingai.app 部署",
        "報告 worker PDF + Resend（每日節奏）",
        "真實 Idea 流連續性",
      ],
    },
    "meal-coach": {
      tagline: "吃得更清楚",
      category: "健康 AI",
      description:
        "下一餐飲食決策（Eating Decision）：輸入或掃描即將吃的東西，得到 fiber-first 進食順序，可選健康語境下的吃法改造。不是卡路里追蹤器。",
      canDo: "結合時間、地點、預算，決定現在吃什麼、怎麼吃、以及不選什麼。",
      bestFor: "想要冷靜的下一餐答案、不想做一週計劃的人。",
      clickTarget: "產品詳情、免費 Demo 和原始碼選項。",
      screenshots: ["飲食決策流程"],
      features: [
        "Quick Decide + Ask Meal AI",
        "Scan Plate 拍照輸入",
        "時間 / 地點 / 預算約束",
        "Health Mode 吃法改造",
        "拒絕項說明",
        "每週飲食計劃",
        "購物清單匯出",
        "API 訪問",
      ],
      roadmap: [
        "核心下一餐決策引擎",
        "亮色與深色主題 UI",
        "Scan Plate + 約束欄位",
        "飲食偏好篩選",
        "每週飲食計劃",
        "購物清單生成",
      ],
    },
    "cook-ai": {
      tagline: "做飯更聰明",
      category: "烹飪 AI",
      description:
        "告訴我你有什麼——拍冰箱（確認清單）或輸入食材，再點「幫我定一道」：一道菜、可能還缺什麼、怎麼做。線上 cook.xingai.app（en / 中文 / 한국어）。",
      canDo: "把已有食材變成一次做飯決策，而不是刷菜譜。",
      bestFor: "今晚要定一道菜、而不是挑一百道菜的忙碌家庭廚師。",
      clickTarget: "產品詳情與線上 Demo。",
      screenshots: ["有什麼 → 確認 → 定一道菜 → 開做"],
      features: [
        "拍冰箱 → 確認食材清單",
        "輸入食材 + 幫我定一道",
        "一道菜 + 可選購買清單",
        "分步烹飪",
        "速度 / 人數 / 餐次",
        "食材靈感頁",
        "en / 中文 / 한국어 介面",
        "亮色與深色主題",
        "儲藏與我的餐單（本地記憶）",
        "API 訪問",
      ],
      roadmap: [
        "決策優先：已有食材 → 一道菜 → 開做",
        "掃描確認晶片 + 限流",
        "食材靈感頁（en/zh）",
        "上線 cook.xingai.app",
        "完成率驗證後再做儲藏 / 我的餐單",
        "真實步驟計時器",
        "每週備餐計劃",
      ],
    },
    "outfit-ai": {
      tagline: "穿搭更清楚",
      category: "穿搭 AI",
      description:
        "結構化 AI 穿搭決策，減少來回糾結，在出門前獲得更清晰、更有信心的選擇。",
      canDo: "根據場景、天氣和風格語境推薦穿搭。",
      bestFor: "想更快、更有信心完成日常穿搭選擇的人。",
      clickTarget: "產品詳情和線上 Demo。",
      screenshots: ["場合 → 穿搭推薦 → 決定"],
      features: ["AI 穿搭推薦", "天氣與場景語境", "模特效果預覽", "本地檔案與已儲存造型"],
      roadmap: ["AI 穿搭推薦", "信心優先的決策流程", "結合衣櫥的穿搭建議"],
    },
    "routine-ai": {
      tagline: "生活更穩定",
      category: "習慣 AI",
      description:
        "決定一個能堅持的每週節奏：描述習慣語境，選擇重點與頻率，獲得一個現實計劃、下一步行動和溫和提醒。演示可離線執行；配置金鑰後可用 OpenAI。",
      canDo: "生成現實可堅持的習慣節奏、下一步行動和溫和提醒。",
      bestFor: "想重建生活節奏，但不想被複雜效率系統壓住的人。",
      clickTarget: "產品詳情與免費 Demo。",
      screenshots: ["語境 → 節奏 → 執行"],
      features: [
        "習慣語境輸入",
        "重點與頻率預設",
        "節奏推薦（演示 + 可選 OpenAI）",
        "下一步行動與溫和提醒",
        "檔案與輕簽到（本機）",
        "亮色與深色主題",
        "已儲存習慣與歷史",
        "API 訪問",
        "自定義品牌",
      ],
      roadmap: [
        "語境到節奏再到執行流程",
        "亮色與深色主題 UI",
        "演示節奏引擎（離線回退）",
        "routine.xingai.app 線上演示",
        "OpenAI 習慣推薦",
        "習慣設計模板",
        "沒有負擔感的陪伴",
      ],
    },
    "sat-ai": {
      tagline: "備考更聰明",
      category: "教育 AI",
      description:
        "面向 SAT 學生的錯題覆盤系統：拍照、上傳截圖或輸入錯題後，獲得結構化 AI 反饋，解釋錯誤原因，並轉化為學習計劃。",
      canDo: "透過 OCR、解釋和下一步建議分析 SAT 數學與閱讀寫作錯題。",
      bestFor: "想停止重複犯同類 SAT 錯題的學生。",
      clickTarget: "產品詳情和 sat.xingai.app 免費 Demo。",
      screenshots: ["拍照 OCR → 錯題分析 → 學習計劃"],
      features: [
        "拍照 OCR 錄入錯題",
        "上傳截圖 OCR",
        "手動輸入題目",
        "SAT 數學分析",
        "閱讀與寫作覆盤",
        "解釋 / 改進 / 概念 / 計劃流程",
        "本地錯題歷史",
        "進度與薄弱點追蹤",
        "更高每週分析額度",
        "學校或輔導機構定製配置",
      ],
      roadmap: [
        "拍照、上傳和文字錯題流程",
        "OpenAI SAT 錯題分析",
        "深色與 Apple-like 淺色主題",
        "移動端網頁相機與上傳 QA",
        "跨裝置學習歷史同步",
        "導師和課堂儀表盤",
      ],
    },
    "research-ai": {
      tagline: "決定值不值得學",
      category: "學習 AI",
      description:
        "學習決策系統：輸入主題和可選背景，獲得結論（現在學/稍後/跳過/委派）、30 分鐘路線、要點和排序來源。在投入大量時間之前先判斷是否值得。",
      canDo: "結合你的背景評估學習 ROI，並給出清晰的下一步路線。",
      bestFor: "需要在深入新主題前先做出 go/no-go 判斷的工程師、產品經理和學習者。",
      clickTarget: "產品詳情與線上 Demo。",
      screenshots: ["學習決策系統主視覺"],
      features: [
        "主題與背景輸入",
        "結論卡片與評分",
        "一句話主題定位",
        "30 分鐘學習路線",
        "5 條核心要點",
        "排序權威來源",
        "匿名使用（無需賬號）",
        "收藏庫與歷史",
        "熱門討論層",
        "團隊共享研究",
      ],
      roadmap: [
        "決策優先結果頁",
        "OpenAI 合成與演示回退",
        "移動框架 + 三語",
        "research.xingai.app 部署",
        "Worker 快取與搜尋管線",
        "熱門討論（HN/Reddit/X）",
        "個人庫與賬號",
      ],
    },
    "learn-ai": {
      tagline: "有結構地學習",
      category: "學習 AI",
      description:
        "面向單個主題的 AI 引導學習：把目標、問題或薄弱點轉化為短學習路徑，包含講解、練習提示、檢查點和下一步計劃。",
      canDo: "生成聚焦的一次學習 session，包含解釋、練習和覆盤檢查點。",
      bestFor: "已經知道想學什麼、需要一條清晰路徑持續推進的學習者。",
      clickTarget: "產品詳情和 learn.xingai.app Demo。",
      screenshots: ["今日決策 — 下一步該練什麼"],
      features: [
        "主題或目標輸入",
        "結構化學習路徑",
        "概念講解",
        "練習提示",
        "檢查點問題",
        "下一步學習計劃",
        "儲存進度",
        "個人學習歷史",
        "課堂或團隊配置",
      ],
      roadmap: [
        "引導式學習 session Demo",
        "移動優先學習流程",
        "learn.xingai.app Demo",
        "儲存進度與覆盤歷史",
        "個性化間隔複習",
      ],
    },
    "growth-monitor": {
      tagline: "先修頁面",
      category: "運營 AI",
      description:
        "Growth Monitor 把 Search Console 資料與頁面抓取變成一份按優先順序排序的每日修復清單——先修哪一頁、為什麼。由 XingAI 為自家產品矩陣的 SEO/AEO 而建。",
      canDo: "結合 GSC、抓取訊號與 AI 問題摘要，排序 XingAI 站點應先修復的頁面。",
      bestFor: "管理 *.xingai.app  portfolio SEO/AEO 的 XingAI 運營同學。",
      clickTarget: "內部儀表盤（早期訪問）。",
      screenshots: ["每日增長決策總覽"],
      features: [
        "站點管理 + GSC OAuth",
        "Fly.io 每日掃描 worker",
        "總覽排序修復列表",
        "修復中心 Cursor 提示",
        "中/英/韓 UI",
        "多租戶 SaaS",
      ],
      roadmap: [
        "Fly API + Vercel 儀表盤分離",
        "按站點 GSC OAuth",
        "每日 supercronic 掃描",
        "移動端 + 三語合規",
        "自動提交 sitemap",
      ],
    },
    "ops-status": {
      tagline: "一眼看可用性",
      category: "運營 AI",
      description:
        "面向 XingAI 部署的輕量 HTTP 探活看板——在一個狀態頁上檢查產品前端與 API。不是 APM。",
      canDo: "檢視哪些 *.xingai.app 前端與 API 健康響應，併為每個監控項設定超時與期望狀態碼。",
      bestFor: "需要先快速掃一眼公開探活板、再深入日誌或 APM 的運營同學。",
      clickTarget: "線上狀態看板與配置指南。",
      screenshots: ["多產品可用性探活"],
      features: [
        "JSON 或環境變數監控列表",
        "GET/HEAD 探活與期望狀態碼",
        "按監控項超時與備註",
        "應用內配置指南",
        "Vercel Cron 重新整理",
        "上線前冒煙探活",
      ],
      roadmap: [
        "公開 Vercel 狀態看板",
        "monitors.json + MONITORS_JSON 覆蓋",
        "/setup 配置指南",
        "status.xingai.app 別名",
        "告警 webhook",
      ],
    },
    "evidence-engine": {
      tagline: "讓每個結論有據可查",
      category: "研究 AI",
      description:
        "陳述 → 證據 → 引用驗證。把研究檔案拆成可核查的陳述，逐條給出判定——支援、部分支援、付費牆攔截或無引用。Research AI 與陳述核查共用同一引擎。",
      canDo: "從檔案抽取陳述，繫結引用信源，檢查可達性，並給出支援度判定與覆蓋率指標。",
      bestFor: "需要知道檔案裡哪些結論真的站得住的研究者與分析師。",
      clickTarget: "產品詳情與驗證看板演示。",
      screenshots: ["引用驗證看板"],
      features: [
        "陳述抽取（確定性 + LLM）",
        "信源可達性與付費牆識別",
        "逐條支援度判定與引用摘錄",
        "引用覆蓋率與不支援率指標",
        "Every Eval Ever 記錄匯出",
        "Markdown 驗證報告",
      ],
      roadmap: [
        "陳述 → 證據 → 引用驗證管道",
        "本地驗證看板（EN/中文/한국어）",
        "陳述原子化拆分",
        "反方證據檢索",
        "PDF 匯入",
        "Research AI Evidence Workspace（公開 UI）",
      ],
    },
    "eval-registry": {
      tagline: "評估結果可對比",
      category: "運營 AI",
      description:
        "相容 Every Eval Ever 的評估登錄檔——儲存、校驗、對比 AI 評估結果，自帶回歸即失敗的 CI 門禁。程式碼開源，評估資料私有。",
      canDo: "把評估執行註冊為 EEE 格式 JSON 記錄，逐指標對比任意兩次執行，指標退步時讓 CI 失敗。",
      bestFor: "希望迴歸被門禁攔住、而不是被使用者發現的 AI 團隊。",
      clickTarget: "產品詳情與開源倉庫。",
      screenshots: ["兩次評估執行間的迴歸門禁 diff"],
      features: [
        "Every Eval Ever 記錄 schema",
        "每條記錄一個 JSON 檔案，可 git diff",
        "指標方向語義（越高/越低越好）",
        "diff --fail-on-regression CI 門禁",
        "私有資料目錄覆蓋",
        "MIT 開源協議",
      ],
      roadmap: [
        "EEE 記錄 + CLI（add/list/show/diff）",
        "第一個消費方：Evidence Engine",
        "消費方倉庫的 CI 迴歸門禁",
        "Evaluation Card 匯出",
        "第二個消費方：SAT AI / 陳述核查",
      ],
    },
    "daily-assistant": {
      tagline: "先把昨天做完",
      category: "生產力 AI",
      description:
        "個人每日運營助手：結轉待辦、收件箱分揀、一份短焦點計劃。離開機器的動作一律需人工批准。",
      canDo: "把未完成工作與需要你的郵件擺上檯面，並建議今日短焦點順序。",
      bestFor: "被未完成待辦和郵件淹沒、想要晨間簡報而不是又一個習慣 App 的人。",
      clickTarget: "產品詳情與 daily.xingai.app 免費體驗。",
      features: [
        "每日簡報（結轉 + 重點郵件）",
        "應用內待辦與結轉",
        "EN / 中文 / 한국어 + 亮/暗色",
        "Gmail 只讀 + 草稿（Approve 才傳送）",
        "日曆寫入 / Notion 同步",
      ],
      roadmap: [
        "產品腳手架 + chrome + 法律/SEO",
        "模擬收件箱 + 本地待辦 + 簡報",
        "持久化待辦（本機）",
        "Gmail OAuth 只讀 + 草稿（不自動傳送）",
        "部署 daily.xingai.app",
      ],
      screenshots: ["帶結轉待辦與收件箱分揀的每日簡報"],
    },
    "founder-ai": {
      tagline: "從訊號到創業決策",
      category: "創始人 AI",
      description:
        "面向獨立創始人的 AI 合夥人——把 GitHub、Product Hunt 和研究部落格上的真實訊號，變成打過分的機會、一份產品計劃和每日創始人簡報。",
      canDo: "從一手信源提取趨勢，按機會打分，並起草一份可執行的 PRD。",
      bestFor: "希望每天早上拿到一個決策、而不是又一條資訊流的獨立創始人。",
      clickTarget: "路線圖詳情和 Early Access 聯絡入口。目標：founder.xingai.app（尚未上線）。",
      screenshots: ["訊號 → 打分機會 → PRD 簡報（概念圖）"],
      features: [
        "訊號採集（GitHub / Product Hunt / 部落格）",
        "機會打分 + PRD 草稿",
        "每日創始人簡報",
        "想法追蹤 + 實體圖譜",
        "團隊工作區",
      ],
      roadmap: [
        "訊號採集 + 趨勢提取",
        "機會打分 + PRD 生成",
        "想法追蹤 + 實體圖譜 + 每日簡報",
        "部署 founder.xingai.app",
        "公開預覽",
      ],
    },
    "home-ai": {
      tagline: "看見問題。知道下一步。",
      category: "家居 AI",
      description:
        "家居維修決定的預覽：示例照片走到自己修的步驟，或該找的工種。安全回答可以換掉維修步驟。不會上傳照片。線上 home.xingai.app。",
      canDo: "把一次示例漏水走到一個下一步：工具、示例預算，或水管工路徑。",
      bestFor: "想在買零件或預約之前，先得到「自己修還是找師傅」的人。",
      clickTarget: "開啟 home.xingai.app 上的預覽。",
      screenshots: ["從拍照到自己修或找師傅"],
      features: ["示例照片到 DIY 或師傅路徑", "維修步驟前的安全頁", "EN / 中文 / 한국어 + 淺色/深色", "真實照片診斷"],
      roadmap: ["project-init 殼 + 法律/SEO/AEO", "示例水槽漏水流程", "home.xingai.app 預覽", "真實照片診斷"],
    },
    "parent-ai": {
      tagline: "家庭支援",
      category: "育兒 AI",
      description:
        "育兒決策支援，圍繞作息、成長節點和溫和建議，讓你更有準備，而不是更焦慮。",
      canDo: "圍繞作息、成長節點和下一步行動整理育兒決策。",
      bestFor: "想獲得溫和指導、減少資訊過載的父母。",
      clickTarget: "路線圖詳情和 Early Access 聯絡入口。",
      screenshots: ["育兒指導流程"],
      features: ["年齡相關成長節點追蹤", "作息與日程建議", "溫和的下一步指引"],
      roadmap: ["年齡相關成長節點追蹤", "作息與日程建議", "公開預覽"],
    },
    "engineering-coach": {
      tagline: "像資深一樣溝通",
      category: "學習 AI",
      description:
        "面向非母語工程師的 14 天溝通與魅力訓練——信任、衝突、反饋與領導力英語，場景偏 Azure/.NET，而不只是語法。",
      canDo: "按 14 天課程練習真實工程場景，獲得 Level 1/2/3 改寫，並沉澱可複用的資深表達。",
      bestFor: "需要更清楚地寫 PR、事故同步、設計評審與利害關係人更新的工程師。",
      clickTarget: "產品詳情與 GitHub 原始碼。",
      screenshots: ["每日技能與逐句溝通評審"],
      features: [
        "14 天溝通課程",
        "逐句 + Level 1/2/3 評審",
        "可複用資深表達",
        "EN / 中文 / 한국어 UI",
        "決策臺賬記憶",
        "可選 LLM 評審升級",
        "郵件 / 推送投遞",
        "團隊教練包",
      ],
      roadmap: [
        "移動端 chrome + en/zh/ko + SEO/AEO",
        "14 天溝通與魅力課程",
        "決策臺賬接入",
        "上線 engineering-coach.xingai.app",
        "持久歷史與週報",
        "郵件 / 推送投遞",
      ],
    },
    "tech-blog": {
      tagline: "我們怎麼上線",
      category: "工程",
      description:
        "XingAI 決策系統的公開工程歸檔——架構、快取邊界、MCP 閘門與生產筆記。中英雙語。不是投資部落格。",
      canDo: "閱讀產品怎麼建的雙語文章，按標籤過濾，並開啟 GitHub 上的 Markdown 原始檔。",
      bestFor: "想看 XingAI 產品背後架構筆記、而不是營銷漏斗的 builder。",
      clickTarget: "開啟線上站點：blog.xingai.app。",
      screenshots: ["最新文章 → 雙語正文"],
      features: [
        "英文 + 中文文章",
        "EN / 中文 / 한국어 介面",
        "標籤歸檔 + sitemap",
        "公開 Markdown 源",
        "淺色 / 深色主題",
      ],
      roadmap: [
        "用現有 Markdown 生成靜態站",
        "blog.xingai.app 的 Vercel + DNS",
        "韓文正文翻譯",
      ],
    },
    "travel-ai": {
      tagline: "旅行更好選",
      category: "旅行 AI",
      description:
        "AI 旅行決策系統：先比較目的地，給出一個最適合的選擇與誠實取捨，再開啟合作方搜尋連結去訂關鍵項。先比較，再規劃。",
      canDo: "按日期、出發地、預算、同行人、風格、節奏和約束比較目的地，並提供可選的「幫我選 / Surprise me」模式。",
      bestFor: "還不確定去哪、希望先得到一個靠譜推薦再預訂的旅行者。",
      clickTarget: "產品詳情和線上決策 demo。",
      features: [
        "地區與城市比較",
        "誠實取捨說明",
        "風格與節奏匹配",
        "優先預訂行程清單",
        "首次到訪城市指南（香港）：附來源的地點、3 條路線、地圖",
        "淺色/深色主題與移動端 UI",
        "本機旅行歷史（僅此瀏覽器）",
        "團隊或旅行社定製配置",
      ],
      screenshots: ["決定 \u2192 比較 \u2192 先訂計劃"],
      roadmap: [
        "目的地比較系統",
        "Inspire / \u5e6b\u6211\u9078 \u6a21\u5f0f",
        "優先預訂行程預覽",
        "首次到訪城市指南：香港",
        "本機旅行歷史（僅此瀏覽器）",
        "雲端同步旅行歷史（需賬號）",
        "更深入的天氣、入境規則與安全語境",
      ],
    },
    "decision-agent": {
      tagline: "輸入目標，輸出決策",
      category: "金融 AI",
      description:
        "輸入投資目標，然後檢視從 Invest AI 公開 AI 地圖快取投影出的結構化簡報。網站只渲染 worker 已寫入的欄位，不編配置，也不下單。",
      canDo: "把投資目標轉化成可檢查的公開研究簡報，資料來自 worker 快取。",
      bestFor: "想要決策優先的研究流程、但不需要自動交易的人。",
      clickTarget: "開啟線上站點 decision.xingai.app。",
      screenshots: ["目標 → 研究 → 風險 → 人工稽核的決策簡報"],
      features: [
        "正式站點 decision.xingai.app",
        "EN / 中文 / 한국어 與亮暗主題",
        "演示讀取 Invest AI worker 快取",
        "法律頁面與人工確認門",
        "快取為空時顯示空狀態，不編造簡報",
        "不連線券商、不自動交易",
      ],
      roadmap: [
        "帶移動導航的 Next.js 產品框架",
        "EN / 中文 / 한국어 與亮暗主題",
        "上線 decision.xingai.app",
        "接入 Invest AI 的 worker 快取投影",
        "基於持倉的個人簡報",
      ],
    },
    "shop-radar": {
      tagline: "別再猜該賣什麼",
      category: "電商 AI",
      description:
        "給獨立站賣家的 AI 選品雷達。按趨勢、競爭、毛利、影片潛力、風險打分，目標是每天給出前三。公開站是等候名單和帶標註的樣例，每日打分還沒跑。",
      canDo: "看打分模型、檢視樣例 Top 3，並在 shopradar.xingai.app 加入等候名單。",
      bestFor: "不想靠感覺選 SKU、想看加權分數的獨立站賣家。",
      clickTarget: "開啟 shopradar.xingai.app 等候名單。",
      screenshots: ["五個分數在一張雷達上，再給出每日前三"],
      features: [
        "等候名單站點 shopradar.xingai.app",
        "EN / 中文 / 한국어 與亮暗主題",
        "趨勢 / 競爭 / 毛利 / 影片 / 風險尺",
        "帶標註的樣例報告",
        "法律頁面與資訊免責",
        "每日雷達實時打分",
      ],
      roadmap: [
        "帶 XingAI 導航的產品落地頁",
        "EN / 中文 / 한국어、銅色導航、綠色雷達",
        "郵件等候名單",
        "每日 Top 3 實時打分",
        "每日報告郵件投遞",
      ],
    },
    "investment-assistant": {
      tagline: "AI 供應鏈研究地圖",
      category: "金融 AI",
      description:
        "AI 產業鏈研究：公開地圖、帶引用的 13F 行、以及你自己設的提醒。僅供教育，不是買股清單。",
      canDo: "閱讀 AI 產業鏈圖層、公開備案引用，並設定自己的研究閾值。",
      bestFor: "想先看結構和出處、再去爭論某一隻股票的自主投資者。",
      clickTarget: "產品詳情和線上 AI 產業鏈地圖。",
      screenshots: ["AI 產業地圖"],
      features: [
        "AI 產業鏈地圖",
        "個股研究頁",
        "方法說明（快取、13F 時滯）",
        "法律免責宣告與條款",
        "你自己設的提醒",
        "研究控制檯（免費，需登入）",
        "更多追蹤程式碼與投遞（Pro，律師審過之後）",
        "API 訪問",
        "定製品牌與白標",
        "專屬支援 SLA",
      ],
      roadmap: [
        "Worker 快取儀表盤",
        "上線 invest.xingai.app",
        "公開 AI 產業鏈地圖",
        "自願支援 Stripe tips",
        "使用者自設研究提醒",
        "律師審過後的付費計劃",
      ],
    },
    "performance-sim": {
      tagline: "\u6a21\u64ec\u7b56\u7565",
      category: "\u91d1\u878d AI",
      description:
        "\u7e3e\u6548\u6a21\u64ec\u5be6\u9a57\u5ba4\uff1a\u5c0d\u6bd4\u4e0d\u540c\u4ea4\u6613\u898f\u5247\uff0c\u4f7f\u7528\u7d19\u9762\u8cec\u672c\u6aa2\u8996\u7d50\u679c\uff0c\u4e0d\u6d89\u53ca\u5be6\u969b\u5238\u5546\u4e0b\u55ae\u3002",
      canDo: "\u7528\u4e0d\u540c\u898f\u5247\u8dd1\u4e00\u6b21\u7d19\u9762\u7e3e\u6548\u6a21\u64ec\u3002",
      bestFor: "\u60f3\u5148\u9a57\u8b49\u898f\u5247\uff0c\u518d\u6c7a\u5b9a\u8981\u4e0d\u8981\u7576\u6210\u771f\u7684\u8def\u7dda\u7684\u4eba\u3002",
      clickTarget: "\u958b\u555f lab.xingai.app \u7684\u7dda\u4e0a Demo\u3002",
      screenshots: ["績效模擬總覽"],
    },
    "t-today": {
      tagline: "\u4eca\u65e5\u8a08\u5283",
      category: "\u91d1\u878d AI",
      description:
        "\u4ea4\u6613\u65e5\u8a08\u5283\u52a9\u624b\uff1a\u628a\u6301\u5009\u622a\u5716\u8b8a\u6210\u898f\u5247 + AI \u4eca\u65e5\u8a08\u5283\u3002\u57fa\u790e\u529f\u80fd\u514d\u8cbb\u3001\u7121\u9700\u767b\u5165\uff1bAI \u5206\u6790\u76ee\u524d\u70ba\u767d\u540d\u55ae\u9080\u8acb\u5236\uff0c\u806f\u7d61\u6211\u5011\u5373\u53ef\u52a0\u5165\u3002",
      canDo: "\u5f9e\u6301\u5009\u622a\u5716\u751f\u6210\u7d50\u69cb\u5316\u7684\u7576\u65e5\u8a08\u5283\u3002",
      bestFor: "\u60f3\u8981\u53ef\u91cd\u8907\u7684\u958b\u76e4\u524d\u6aa2\u67e5\u6e05\u55ae\u548c\u7b56\u7565\u8a08\u5283\u7684\u6d3b\u8e8d\u4ea4\u6613\u8005\u3002",
      clickTarget: "\u57fa\u790e\u529f\u80fd\u53ef\u76f4\u63a5\u5728 t.xingai.app \u4f7f\u7528\uff1bAI \u5206\u6790\u8acb\u514d\u8cbb\u7533\u8acb\u5167\u6e2c\u3002",
      screenshots: ["每日計劃流程"],
    },
  },
  ko: {
    "passive-income": {
      tagline: "오늘 실행할 Idea 하나",
      category: "자산 AI",
      description:
        "정해진 운영자 프로필용 수동소득 Idea 리서치—보드, 메일 Summary, A4 PDF(리서치 실행 시). 정보용이며 투자 조언이 아닙니다. 공개 데모: passive.xingai.app.",
      canDo: "최신 Idea의 적합도·자본·시간·수입 구간·리스크·30분 행동을 검토합니다.",
      bestFor: "엔지니어링·관리 배경으로 장기 수동/현금흐름 소득을 원하며 팁 나열을 싫어하는 사람.",
      clickTarget: "라이브 제품: passive.xingai.app.",
      screenshots: ["오늘 Idea 보드: 적합도, 수입 구간, 30분 행동"],
      features: [
        "Today Idea 보드 + 적합도",
        "아카이브 + PDF / JSON",
        "EN / 中文 / 한국어 + 라이트/다크",
        "예약 리서치 worker + 이메일",
        "맞춤 프로필 팩",
      ],
      roadmap: [
        "project-init 셸 + legal/SEO/AEO",
        "Today Idea UI + 아카이브 + PDF 게시",
        "passive.xingai.app 배포",
        "리포트 worker PDF + Resend (일일 리듬)",
        "라이브 Idea 연속성",
      ],
    },
    "meal-coach": {
      tagline: "더 명확하게 먹기",
      category: "건강 AI",
      description:
        "다음 식사 결정(Eating Decision): 먹을 음식을 입력하거나 스캔하면 fiber-first 순서와 선택적 건강 맥락 수정을 받습니다. 칼로리 트래커가 아닙니다.",
      canDo: "시간·장소·예산에 맞춰 지금 무엇을 먹을지, 어떻게 먹을지, 무엇을 거를지 정합니다.",
      bestFor: "주간 식단 계획 없이 차분한 다음 식사 답이 필요한 사람.",
      clickTarget: "제품 상세, 무료 데모, 소스 코드 옵션.",
      screenshots: ["식사 결정 플로우"],
      features: [
        "Quick Decide + Ask Meal AI",
        "Scan Plate 사진 입력",
        "시간 / 장소 / 예산 제약",
        "Health Mode 식사 수정",
        "거절 이유 설명",
        "주간 식단 계획",
        "장보기 목록 내보내기",
        "API 접근",
      ],
      roadmap: [
        "핵심 다음 식사 결정 엔진",
        "라이트/다크 테마 UI",
        "Scan Plate + 제약 필드",
        "식단 선호 필터",
        "주간 식단 플래너",
        "장보기 목록 생성",
      ],
    },
    "cook-ai": {
      tagline: "더 똑똑하게 요리하기",
      category: "요리 AI",
      description:
        "가진 재료를 알려 주세요—냉장고 촬영(목록 확인) 또는 입력 후 「정해 주세요」: 한 가지 요리, 더 살 것, 조리 단계. cook.xingai.app (en / 中文 / 한국어).",
      canDo: "이미 있는 재료로 요리 결정을 내립니다—레시피 탐색이 아닙니다.",
      bestFor: "오늘 저녁 한 가지를 빨리 정해야 하는 바쁜 홈쿡.",
      clickTarget: "제품 상세, 라이브 데모.",
      screenshots: ["있는 재료 → 확인 → 한 가지 요리 결정 → 요리"],
      features: [
        "냉장고 스캔 → 재료 목록 확인",
        "재료 입력 + 정해 주세요",
        "한 가지 요리 + 선택 구매 목록",
        "단계별 조리",
        "속도 / 인분 / 끼니",
        "재료 아이디어 페이지",
        "en / 中文 / 한국어 UI",
        "라이트/다크 테마",
        "팬트리와 My Meals (로컬 기억)",
        "API 접근",
      ],
      roadmap: [
        "결정 우선: 가진 재료 → 한 끼 → 요리",
        "스캔 확인 칩 + 한도",
        "재료 아이디어 페이지 (en/zh)",
        "cook.xingai.app 라이브 데모",
        "완료율 검증 후 팬트리 / My Meals",
        "실제 단계 타이머",
        "주간 식사 계획",
      ],
    },
    "outfit-ai": {
      tagline: "더 똑똑하게 입기",
      category: "스타일 AI",
      description:
        "구조화된 AI 스타일 결정으로 탭을 줄이고, 외출 전 더 자신 있는 선택을 돕습니다.",
      canDo: "상황, 날씨, 스타일 맥락에 맞춰 의상을 추천합니다.",
      bestFor: "매일 더 빠르고 자신 있게 옷을 고르고 싶은 사람.",
      clickTarget: "제품 상세와 라이브 데모.",
      screenshots: ["상황 → 스타일 추천 → 결정"],
      features: ["AI 의상 추천", "날씨와 상황 맥락", "데모 모델 미리보기", "로컬 프로필과 저장된 룩"],
      roadmap: ["AI 의상 추천", "확신 우선 결정 흐름", "옷장 기반 의상 제안"],
    },
    "routine-ai": {
      tagline: "더 나은 리듬",
      category: "습관 AI",
      description:
        "지속 가능한 주간 리듬을 결정합니다. 습관 맥락, 초점, 빈도를 정하면 현실적인 계획과 다음 행동, 부드러운 알림을 제공합니다. 오프라인 데모 가능; 키가 있으면 OpenAI.",
      canDo: "현실적인 습관 리듬, 다음 행동, 부드러운 알림을 만듭니다.",
      bestFor: "복잡한 생산성 시스템 없이 루틴을 다시 세우고 싶은 사람.",
      clickTarget: "제품 상세, 무료 데모.",
      screenshots: ["맥락 → 리듬 → 실천"],
      features: [
        "습관 맥락 입력",
        "초점과 빈도 프리셋",
        "리듬 추천 (데모 + 선택적 OpenAI)",
        "다음 행동과 부드러운 알림",
        "프로필과 가벼운 체크인 (기기 로컬)",
        "라이트/다크 테마",
        "저장된 루틴과 기록",
        "API 접근",
        "커스텀 브랜딩",
      ],
      roadmap: [
        "맥락에서 리듬, 실행까지의 흐름",
        "라이트/다크 테마 UI",
        "데모 리듬 엔진 (오프라인 폴백)",
        "routine.xingai.app 라이브 데모",
        "OpenAI 루틴 추천",
        "습관 설계 템플릿",
        "부담 없는 책임감",
      ],
    },
    "sat-ai": {
      tagline: "더 똑똑한 SAT 준비",
      category: "교육 AI",
      description:
        "SAT 오답 복습 시스템입니다. 사진, 스크린샷 업로드, 직접 입력으로 틀린 문제를 추가하고, AI가 오류 원인과 개선 계획을 구조화해 줍니다.",
      canDo: "OCR, 설명, 다음 단계를 통해 SAT 수학과 Reading & Writing 오답을 분석합니다.",
      bestFor: "같은 SAT 실수를 반복하지 않고 싶은 학생.",
      clickTarget: "제품 상세와 sat.xingai.app 무료 데모.",
      screenshots: ["사진 OCR → 오답 분석 → 학습 계획"],
      features: [
        "사진 OCR 오답 캡처",
        "스크린샷 업로드 OCR",
        "직접 문제 입력",
        "SAT 수학 분석",
        "Reading & Writing 복습",
        "설명 / 개선 / 개념 / 계획 흐름",
        "로컬 오답 기록",
        "진도와 약점 추적",
        "더 높은 주간 분석 한도",
        "학교 또는 튜터링 맞춤 설정",
      ],
      roadmap: [
        "사진, 업로드, 텍스트 오답 흐름",
        "OpenAI 기반 SAT 오답 분석",
        "다크 및 Apple-like 라이트 테마",
        "모바일 웹 카메라와 업로드 QA",
        "기기 간 학습 기록 동기화",
        "튜터와 교실 대시보드",
      ],
    },
    "research-ai": {
      tagline: "배울 가치 판단",
      category: "학습 AI",
      description:
        "학습 의사결정 시스템 — 주제와 선택적 배경을 입력하면 판단(지금/나중/건너뛰기/위임), 30분 루트, 요약, 순위별 소스를 받습니다. 많은 시간을 쓰기 전에 가치를 판단합니다.",
      canDo: "배경에 맞춰 학습 ROI를 점수화하고 다음 단계 루트를 제공합니다.",
      bestFor: "새 주제에 뛰어들기 전 go/no-go가 필요한 엔지니어, PM, 학습자.",
      clickTarget: "제품 상세, 라이브 데모.",
      screenshots: ["학습 의사결정 히어로 비주얼"],
      features: [
        "주제 + 배경 입력",
        "판단 카드와 점수",
        "한 문장 주제 요약",
        "30분 학습 루트",
        "핵심 요약 5개",
        "순위별 신뢰 소스",
        "익명 사용(계정 불필요)",
        "저장 라이브러리와 기록",
        "핫 디스커션 레이어",
        "팀 공유 리서치",
      ],
      roadmap: [
        "결정 우선 결과 페이지",
        "OpenAI 합성 + 데모 폴백",
        "모바일 크롬 + 3개 언어",
        "research.xingai.app 배포",
        "Worker 캐시 + 검색 파이프라인",
        "핫 디스커션(HN/Reddit/X)",
        "개인 라이브러리와 계정",
      ],
    },
    "learn-ai": {
      tagline: "구조적으로 배우기",
      category: "학습 AI",
      description:
        "하나의 주제를 위한 AI 가이드 학습입니다. 목표, 질문, 약점을 짧은 학습 경로로 바꾸고 설명, 연습 프롬프트, 체크포인트, 다음 단계를 제공합니다.",
      canDo: "설명, 연습, 복습 체크포인트가 있는 집중 학습 세션을 만듭니다.",
      bestFor: "무엇을 배울지 이미 알고 있고 진행할 구조가 필요한 학습자.",
      clickTarget: "제품 상세와 learn.xingai.app 데모.",
      screenshots: ["오늘의 결정 — 다음에 무엇을 연습할지"],
      features: [
        "주제 또는 목표 입력",
        "구조화된 학습 경로",
        "개념 설명",
        "연습 프롬프트",
        "체크포인트 질문",
        "다음 학습 계획",
        "진도 저장",
        "개인 학습 기록",
        "교실 또는 팀 설정",
      ],
      roadmap: [
        "가이드 학습 세션 데모",
        "모바일 우선 학습 흐름",
        "learn.xingai.app 데모",
        "진도와 복습 기록 저장",
        "개인화된 간격 복습",
      ],
    },
    "growth-monitor": {
      tagline: "페이지 먼저 수정",
      category: "운영 AI",
      description:
        "Growth Monitor는 Search Console 데이터와 페이지 크롤을 우선순위가 매겨진 일일 수정 목록으로 바꿉니다 — 어떤 페이지를 먼저 고칠지, 그리고 왜인지. XingAI가 자사 제품군의 SEO/AEO를 위해 만들었습니다.",
      canDo: "GSC, 크롤 신호, AI 이슈 요약으로 *.xingai.app 페이지 수정 순서를 정합니다.",
      bestFor: "XingAI 포트폴리오 SEO/AEO를 운영하는 팀.",
      clickTarget: "내부 대시보드(얼리 액세스).",
      screenshots: ["일일 성장 결정 개요"],
      features: [
        "사이트 관리 + GSC OAuth",
        "Fly.io 일일 스캔 worker",
        "개요 정렬 수정 목록",
        "수정 센터 Cursor 프롬프트",
        "en/zh/ko UI",
        "멀티테넌트 SaaS",
      ],
      roadmap: [
        "Fly API + Vercel 대시보드 분리",
        "사이트별 GSC OAuth",
        "일일 supercronic 스캔",
        "모바일 + 3개 언어 준수",
        "자동 sitemap 제출",
      ],
    },
    "ops-status": {
      tagline: "한눈에 가용성",
      category: "운영 AI",
      description:
        "XingAI 배포용 가벼운 HTTP 업타임 보드 — 제품 프론트와 API를 한 상태 페이지에서 점검합니다. APM이 아닙니다.",
      canDo: "어떤 *.xingai.app 프론트·API가 정상 응답하는지, 모니터별 타임아웃과 기대 상태 코드로 확인합니다.",
      bestFor: "로그나 APM 전에 공개 프로브 보드로 빠르게 훑고 싶은 운영자.",
      clickTarget: "라이브 상태 보드와 설정 가이드.",
      screenshots: ["다중 제품 업타임 프로브"],
      features: [
        "JSON 또는 env 모니터 목록",
        "GET/HEAD 프로브와 기대 상태",
        "모니터별 타임아웃 메모",
        "앱 내 설정 가이드",
        "Vercel Cron 재검증",
        "배포 전 스모크 프로브",
      ],
      roadmap: [
        "공개 Vercel 상태 보드",
        "monitors.json + MONITORS_JSON 오버라이드",
        "/setup 설정 가이드",
        "status.xingai.app 별칭",
        "알림 webhook",
      ],
    },
    "evidence-engine": {
      tagline: "모든 주장을 검증",
      category: "리서치 AI",
      description:
        "진술 → 증거 → 인용 검증. 연구 문서를 검증 가능한 진술로 분해하고 지원, 부분 지원, 페이월 차단, 무인용 판정을 제공합니다. Research AI와 진술 검증이 같은 엔진을 공유합니다.",
      canDo: "문서에서 진술을 추출하고 인용 출처에 연결해 접근성을 확인하며, 지원도 판정과 커버리지 지표를 제공합니다.",
      bestFor: "문서의 어떤 주장이 실제로 인용을 뒷받침하는지 알아야 하는 연구자와 분석가.",
      clickTarget: "제품 상세와 검증 대시보드 데모.",
      screenshots: ["인용 검증 대시보드"],
      features: [
        "진술 추출(결정적 + LLM)",
        "출처 접근성·페이월 감지",
        "진술별 판정과 인용 발췌",
        "인용 커버리지·미지원 비율 지표",
        "Every Eval Ever 레코드 내보내기",
        "Markdown 검증 리포트",
      ],
      roadmap: [
        "진술 → 증거 → 인용 검증 파이프라인",
        "로컬 검증 대시보드(EN/中文/한국어)",
        "진술 원자화 분리",
        "반대 증거 검색",
        "PDF 가져오기",
        "Research AI Evidence Workspace(공개 UI)",
      ],
    },
    "eval-registry": {
      tagline: "평가를 비교 가능하게",
      category: "운영 AI",
      description:
        "Every Eval Ever 호환 평가 레지스트리 — AI 평가 결과를 저장·검증·비교하고, 회귀 시 CI를 실패시키는 게이트를 제공합니다. 코드는 오픈소스, 평가 데이터는 비공개.",
      canDo: "평가 실행을 EEE 형식 JSON 레코드로 등록하고, 두 실행을 지표별로 비교하며, 지표가 나빠지면 CI를 실패시킵니다.",
      bestFor: "회귀를 사용자보다 게이트가 먼저 잡길 원하는 AI 팀.",
      clickTarget: "제품 상세와 오픈소스 저장소.",
      screenshots: ["두 평가 실행 간 회귀 게이트 diff"],
      features: [
        "Every Eval Ever 레코드 스키마",
        "레코드당 JSON 파일 하나, git diff 가능",
        "지표 방향 의미론(높을수록/낮을수록 좋음)",
        "diff --fail-on-regression CI 게이트",
        "비공개 데이터 디렉터리 오버라이드",
        "MIT 라이선스",
      ],
      roadmap: [
        "EEE 레코드 + CLI(add/list/show/diff)",
        "첫 소비자: Evidence Engine",
        "소비자 저장소 CI 회귀 게이트",
        "Evaluation Card 내보내기",
        "두 번째 소비자: SAT AI / 진술 검증",
      ],
    },
    "daily-assistant": {
      tagline: "어제부터 먼저",
      category: "생산성 AI",
      description:
        "개인 일일 운영 에이전트 — 이월 할 일, 받은편지함 분류, 짧은 초점 계획. 머신 밖으로 나가는 행동은 사람 승인 필요.",
      canDo: "미완 업무와 확인이 필요한 메일을 보여주고 하루의 짧은 초점 순서를 제안합니다.",
      bestFor: "미완 할 일과 메일에 치여 습관 앱이 아니라 아침 브리프가 필요한 사람.",
      clickTarget: "제품 상세와 daily.xingai.app 무료 체험.",
      features: [
        "일일 브리프(이월 + 중요 메일)",
        "앱 소유 할 일과 이월",
        "EN / 中文 / 한국어 + 라이트/다크",
        "Gmail 읽기 + 초안(Approve 후 발송)",
        "캘린더 쓰기 / Notion 동기화",
      ],
      roadmap: [
        "제품 스캐폴드 + chrome + legal/SEO",
        "목 받은편지함 + 로컬 할 일 + 브리프",
        "기기 로컬 할 일 영속화",
        "Gmail OAuth 읽기 + 초안(자동 발송 없음)",
        "daily.xingai.app 배포",
      ],
      screenshots: ["이월 할 일과 받은편지함 분류가 있는 일일 브리프"],
    },
    "founder-ai": {
      tagline: "신호에서 창업 결정까지",
      category: "파운더 AI",
      description:
        "1인 창업자를 위한 AI 코파운더 — GitHub, Product Hunt, 리서치 블로그의 실제 신호를 점수화된 기회와 제품 계획, 매일의 파운더 브리프로 바꿉니다.",
      canDo: "1차 출처에서 트렌드를 추출하고 기회로 점수화한 뒤 실행 가능한 PRD를 작성합니다.",
      bestFor: "또 하나의 피드가 아니라 매일 아침 하나의 결정을 원하는 1인 창업자.",
      clickTarget: "로드맵 상세와 얼리 액세스 문의. 목표: founder.xingai.app (아직 미배포).",
      screenshots: ["신호 → 점수화 기회 → PRD 브리프 (컨셉)"],
      features: [
        "신호 수집 (GitHub / Product Hunt / 블로그)",
        "기회 점수화 + PRD 초안",
        "일일 파운더 브리프",
        "아이디어 트래커 + 엔티티 그래프",
        "팀 워크스페이스",
      ],
      roadmap: [
        "신호 수집 + 트렌드 추출",
        "기회 점수화 + PRD 생성",
        "아이디어 트래커 + 엔티티 그래프 + 일일 브리프",
        "founder.xingai.app 배포",
        "공개 프리뷰",
      ],
    },
    "home-ai": {
      tagline: "보고, 판단하고, 고친다.",
      category: "홈 AI",
      description:
        "집수리 결정 미리보기. 예시 사진이 DIY 단계 또는 부를 업종으로 이어집니다. 안전 답은 수리 단계를 대체할 수 있습니다. 사진은 올라가지 않습니다. home.xingai.app 에서 볼 수 있습니다.",
      canDo: "예시 누수를 다음 행동 하나로 연결합니다. 도구, 예시 예산, 또는 배관공 경로.",
      bestFor: "부품을 사거나 예약하기 전에 DIY인지 전문가인지 정하고 싶은 사람.",
      clickTarget: "home.xingai.app 미리보기를 엽니다.",
      screenshots: ["사진에서 DIY 또는 전문가 결정까지"],
      features: ["예시 사진에서 DIY/전문가 경로", "수리 단계 전 안전 화면", "EN / 中文 / 한국어 + 라이트/다크", "실제 사진 진단"],
      roadmap: ["project-init 셸 + 법률/SEO/AEO", "싱크대 누수 예시 흐름", "home.xingai.app 미리보기", "실제 사진 진단"],
    },
    "parent-ai": {
      tagline: "가족 지원",
      category: "육아 AI",
      description:
        "일정, 성장 단계, 부드러운 가이드를 통해 부담보다 준비감을 주는 육아 결정 지원입니다.",
      canDo: "루틴, 성장 단계, 다음 행동을 중심으로 육아 결정을 정리합니다.",
      bestFor: "정보 과부하 없이 차분한 안내를 원하는 부모.",
      clickTarget: "로드맵 상세와 얼리 액세스 문의.",
      screenshots: ["육아 가이드 플로우"],
      features: ["나이별 성장 단계 추적", "일정과 루틴 제안", "부드러운 다음 행동 안내"],
      roadmap: ["나이별 성장 단계 추적", "일정과 루틴 제안", "공개 프리뷰"],
    },
    "engineering-coach": {
      tagline: "시니어처럼 말하기",
      category: "학습 AI",
      description:
        "비원어민 엔지니어를 위한 14일 커뮤니케이션·카리스마 훈련 — 문법만이 아니라 신뢰·갈등·피드백·리더십 영어(Azure/.NET 현장).",
      canDo: "14일 커리큘럼으로 실제 엔지니어링 시나리오를 연습하고 Level 1/2/3 재작성과 재사용 표현을 제공합니다.",
      bestFor: "PR·장애·디자인 리뷰·이해관계자 업데이트를 더 명확히 써야 하는 엔지니어.",
      clickTarget: "제품 상세와 GitHub 소스.",
      screenshots: ["일일 스킬과 문장별 커뮤니케이션 리뷰"],
      features: [
        "14일 커뮤니케이션 커리큘럼",
        "문장별 + Level 1/2/3 리뷰",
        "재사용 시니어 표현",
        "EN / 中文 / 한국어 UI",
        "Decision ledger 메모리",
        "선택적 LLM 리뷰 업그레이드",
        "이메일 / 푸시 전달",
        "팀 코칭 팩",
      ],
      roadmap: [
        "모바일 크롬 + en/zh/ko + SEO/AEO",
        "14일 커뮤니케이션·카리스마 커리큘럼",
        "Decision ledger 도입",
        "engineering-coach.xingai.app 배포",
        "영구 기록과 주간 리포트",
        "이메일 / 푸시 전달",
      ],
    },
    "tech-blog": {
      tagline: "이렇게 출시합니다",
      category: "엔지니어링",
      description:
        "XingAI 의사결정 시스템의 공개 엔지니어링 아카이브 — 아키텍처, 캐시 경계, MCP 게이트, 운영 노트. 영어와 중국어. 투자 블로그가 아닙니다.",
      canDo: "제품이 어떻게 만들어졌는지 이중 언어 글을 읽고, 태그로 거르고, GitHub Markdown 소스를 엽니다.",
      bestFor: "마케팅 퍼널이 아니라 XingAI 제품 뒤의 아키텍처 노트를 원하는 빌더.",
      clickTarget: "라이브 사이트: blog.xingai.app.",
      screenshots: ["최신 글 → 이중 언어 본문"],
      features: [
        "영어 + 중국어 글",
        "EN / 中文 / 한국어 UI",
        "태그 아카이브 + 사이트맵",
        "공개 Markdown 소스",
        "라이트 / 다크 테마",
      ],
      roadmap: [
        "기존 Markdown으로 정적 사이트",
        "blog.xingai.app Vercel + DNS",
        "한국어 본문 번역",
      ],
    },
    "travel-ai": {
      tagline: "더 잘 여행하기",
      category: "여행 AI",
      description:
        "AI 여행 의사결정 시스템입니다. 목적지를 비교해 가장 잘 맞는 선택과 솔직한 트레이드오프를 제시한 뒤, 핵심 항목은 파트너 검색 링크로 이어 줍니다. 먼저 비교하고, 그다음 계획합니다.",
      canDo: "날짜, 출발지, 예산, 여행자, 스타일, 속도, 제약을 기준으로 목적지를 비교하며, 선택적으로 \u201cSurprise me\u201d 인스파이어 모드를 제공합니다.",
      bestFor: "아직 어디로 갈지 확실하지 않고 예약 전에 실용적인 추천 하나가 필요한 여행자.",
      clickTarget: "제품 상세와 라이브 결정 데모.",
      features: [
        "지역 및 도시 비교",
        "솔직한 트레이드오프 설명",
        "스타일과 여행 속도 매칭",
        "우선 예약 일정 체크리스트",
        "첫 방문 도시 가이드(홍콩): 출처 있는 장소, 코스 3개, 지도",
        "라이트/다크 테마와 모바일 UI",
        "기기 내 여행 기록(이 브라우저만)",
        "팀 또는 여행사 맞춤 설정",
      ],
      screenshots: ["결정 \u2192 비교 \u2192 우선 예약 플랜"],
      roadmap: [
        "목적지 비교 시스템",
        "Inspire / Surprise me 모드",
        "우선 예약 일정 미리보기",
        "첫 방문 도시 가이드: 홍콩",
        "기기 내 여행 기록(이 브라우저만)",
        "계정 동기화 여행 기록",
        "날씨, 입국 규정, 안전 맥락 강화",
      ],
    },
    "decision-agent": {
      tagline: "목표 입력, 결정 출력",
      category: "금융 AI",
      description:
        "투자 목표를 입력하면 Invest AI 공개 AI 맵 캐시에서 투영한 구조화된 브리프를 검토합니다. 사이트는 워커가 이미 쓴 필드만 렌더링하며 배분을 지어내거나 주문을 내지 않습니다.",
      canDo: "투자 목표를 워커 캐시의 공개 리서치 브리프로 바꿉니다.",
      bestFor: "자동 거래 없이 결정 우선 리서치 흐름을 원하는 사람.",
      clickTarget: "decision.xingai.app 라이브 사이트를 엽니다.",
      screenshots: ["목표 → 조사 → 위험 → 사람 검토 의사결정 브리프"],
      features: [
        "공식 사이트 decision.xingai.app",
        "EN / 中文 / 한국어 및 라이트/다크 테마",
        "데모는 Invest AI 워커 캐시를 읽음",
        "법률 페이지와 사람 확인 게이트",
        "캐시가 비면 빈 상태 표시, 브리프를 지어내지 않음",
        "브로커 연결 없음, 자동 거래 없음",
      ],
      roadmap: [
        "모바일 내비게이션이 있는 Next.js 제품 셸",
        "EN / 中文 / 한국어 및 라이트/다크 테마",
        "decision.xingai.app 라이브",
        "Invest AI 워커 캐시 투영 연동",
        "보유 자산 기반 개인 브리프",
      ],
    },
    "shop-radar": {
      tagline: "뭘 팔지 더 이상 짐작하지 마세요",
      category: "커머스 AI",
      description:
        "드롭십퍼를 위한 AI 상품 레이더. 트렌드, 경쟁, 마진, 영상 잠재력, 리스크로 채점하고 매일 Top 3를 목표로 합니다. 공개 사이트는 대기 목록과 표시된 샘플이며 일일 채점은 아직 없습니다.",
      canDo: "채점 모델을 읽고 샘플 Top 3를 본 뒤 shopradar.xingai.app 대기 목록에 오릅니다.",
      bestFor: "다음 SKU를 감으로 고르기보다 가중 점수를 원하는 드롭십퍼.",
      clickTarget: "shopradar.xingai.app 대기 목록을 엽니다.",
      screenshots: ["다섯 점수가 한 레이더에, 그다음 일일 Top 3"],
      features: [
        "대기 목록 사이트 shopradar.xingai.app",
        "EN / 中文 / 한국어 및 라이트/다크 테마",
        "트렌드 / 경쟁 / 마진 / 영상 / 리스크 기준",
        "표시된 샘플 리포트",
        "법률 페이지와 정보 면책",
        "라이브 일일 레이더 채점",
      ],
      roadmap: [
        "XingAI 크롬이 있는 제품 랜딩",
        "EN / 中文 / 한국어 와 코퍼 라이트/다크 테마",
        "이메일 대기 목록",
        "라이브 일일 Top 3 채점",
        "일일 리포트 이메일 발송",
      ],
    },
    "investment-assistant": {
      tagline: "AI 공급망 연구 지도",
      category: "금융 AI",
      description:
        "AI 공급망 리서치: 공개 지도, 인용된 13F 행, 직접 정한 알림. 교육용이며 매수 목록이 아닙니다.",
      canDo: "AI 공급망 레이어와 공개 공시 인용을 읽고, 연구 임계값을 직접 설정합니다.",
      bestFor: "티커를 논하기 전에 구조와 출처를 원하는 자기주도 투자자.",
      clickTarget: "제품 상세와 라이브 AI 산업 지도.",
      screenshots: ["AI 산업 지도"],
      features: [
        "AI 산업 지도",
        "티커 리서치 페이지",
        "방법 설명 (캐시, 13F 시차)",
        "법적 고지와 약관",
        "직접 정한 알림",
        "리서치 콘솔 (무료, 로그인 필요)",
        "더 많은 추적 심볼과 전달 (Pro, 법률 검토 후)",
        "API 접근",
        "맞춤 브랜딩과 화이트라벨",
        "전담 지원 SLA",
      ],
      roadmap: [
        "Worker 캐시 대시보드",
        "invest.xingai.app 라이브",
        "공개 AI 산업 지도",
        "자발적 후원 Stripe tips",
        "사용자 정의 리서치 알림",
        "법률 검토 후 유료 플랜",
      ],
    },
    "performance-sim": {
      tagline: "\uaddc\uce59 \uc2dc\ubbac\ub808\uc774\uc158",
      category: "\uae08\uc735 AI",
      description:
        "\uc131\uacfc \uc2dc\ubbac\ub808\uc774\uc158 \ub7a9\u2014\ub2e4\uc591\ud55c \uac70\ub798 \uaddc\uce59\uc744 \ube44\uad50\ud558\uace0 \ube0c\ub85c\ucee4 \uc5c6\uc774 \uc885\uc774 \uacb0\uacfc\ub97c \ud655\uc778\ud569\ub2c8\ub2e4.",
      canDo: "\ub2e4\ub978 \uaddc\uce59 \uc138\ud2b8\ub85c \uc885\uc774 \uc131\uacfc\ub97c \uc2dc\ubbac\ub808\uc774\uc158\ud569\ub2c8\ub2e4.",
      bestFor: "\uc2e4\uc804 \uc804\uc5d0 \uaddc\uce59\uc744 \uac80\uc99d\ud558\uace0 \uc2f6\uc740 \uc0ac\ub78c\uc5d0\uac8c \uc801\ud569\ud569\ub2c8\ub2e4.",
      clickTarget: "lab.xingai.app \ub77c\uc774\ube0c \ub370\ubaa8\ub97c \uc5f4\uc5b4\uc694.",
      screenshots: ["성과 시뮬레이션 개요"],
    },
    "t-today": {
      tagline: "\uc624\ub298 \uacc4\ud68d",
      category: "\uae08\uc735 AI",
      description:
        "\ub9e4\uc77c \uac70\ub798 \uacc4\ud68d \ub3c4\uc6b0\ubbf8\u2014\ubcf4\uc720 \uc2a4\ud06c\ub9b0\uc0f7\uc744 \uaddc\uce59 + AI \uc624\ub298 \uacc4\ud68d\uc73c\ub85c \ubc14\uafb8\uc5b4 \uc90d\ub2c8\ub2e4. \uae30\ubcf8 \uae30\ub2a5\uc740 \ub85c\uadf8\uc778 \uc5c6\uc774 \ubb34\ub8cc\uc774\uba70, AI \ubd84\uc11d\uc740 \ud604\uc7ac \ucd08\ub300\uc81c\uc785\ub2c8\ub2e4. \uc694\uccad\ud558\uc2dc\uba74 \ud5c8\uc6a9 \ubaa9\ub85d\uc5d0 \ucd94\uac00\ud574 \ub4dc\ub9bd\ub2c8\ub2e4.",
      canDo: "\ubcf4\uc720 \uc2a4\ud06c\ub9b0\uc0f7\uc744 \uad6c\uc870\ud654\ud558\uc5ec \uc624\ub298 \uacc4\ud68d\uc744 \uc0dd\uc131\ud569\ub2c8\ub2e4.",
      bestFor: "\uc7a5 \uc2dc\uc791 \uc804 \uccb4\ud06c\ub9ac\uc2a4\ud2b8\uc640 \uacc4\ud68d\uc744 \uc2b5\uad00\ud654\ud558\uace0 \uc2f6\uc740 \ud2b8\ub808\uc774\ub354\uc5d0\uac8c \uc801\ud569\ud569\ub2c8\ub2e4.",
      clickTarget: "\uae30\ubcf8 \uae30\ub2a5\uc740 t.xingai.app\uc5d0\uc11c \ubc14\ub85c \uc0ac\uc6a9\ud560 \uc218 \uc788\uace0, AI \ubd84\uc11d\uc740 \ubb34\ub8cc \uc5bc\ub9ac \uc561\uc138\uc2a4\ub97c \uc694\uccad\ud558\uc138\uc694.",
      screenshots: ["일일 계획 플로우"],
    },
  },
};

export function localizeApp(app: AppData, locale: Locale): AppData {
  const copy = localizedAppCopy[locale]?.[app.slug];
  if (!copy) return app;

  return {
    ...app,
    tagline: copy.tagline ?? app.tagline,
    description: copy.description ?? app.description,
    category: copy.category ?? app.category,
    canDo: copy.canDo ?? app.canDo,
    bestFor: copy.bestFor ?? app.bestFor,
    clickTarget: copy.clickTarget ?? app.clickTarget,
    features: app.features.map((feature, index) => ({
      ...feature,
      name: copy.features?.[index] ?? feature.name,
    })),
    roadmap: app.roadmap.map((item, index) => ({
      ...item,
      title: copy.roadmap?.[index] ?? item.title,
    })),
    screenshots: app.screenshots.map((shot, index) => ({
      ...shot,
      caption: copy.screenshots?.[index] ?? shot.caption,
    })),
  };
}

export function getLocalizedApps(locale: Locale): AppData[] {
  return apps.map((app) => localizeApp(app, locale));
}

export function getLocalizedAppBySlug(
  slug: string,
  locale: Locale,
): AppData | undefined {
  const app = getAppBySlug(slug);
  return app ? localizeApp(app, locale) : undefined;
}

/** Internal ops tools: stay on /apps, stay out of homepage + search index. */
export const INTERNAL_TOOL_SLUGS = new Set([
  "growth-monitor",
  "ops-status",
  "eval-registry",
]);

export const HOME_SHELF_SLUGS = [
  "travel-ai",
  "cook-ai",
  "outfit-ai",
] as const;

export function isInternalTool(app: Pick<AppData, "slug">): boolean {
  return INTERNAL_TOOL_SLUGS.has(app.slug);
}

export function isIndexableApp(app: Pick<AppData, "slug" | "comingSoon">): boolean {
  return !app.comingSoon && !isInternalTool(app);
}

export function getIndexableApps(locale: Locale): AppData[] {
  return getLocalizedApps(locale).filter(isIndexableApp);
}

/** Public catalog for ItemList / AEO — includes Coming soon; excludes internal ops tools. */
export function getPublicCatalogApps(locale: Locale): AppData[] {
  return getLocalizedApps(locale).filter((app) => !isInternalTool(app));
}

export function getHomeShelfApps(locale: Locale): AppData[] {
  const localized = getLocalizedApps(locale);
  return HOME_SHELF_SLUGS.flatMap((slug) => {
    const app = localized.find((item) => item.slug === slug);
    return app ? [app] : [];
  });
}

/** Live products shown first on /apps, flagship first; other live apps follow in data order. */
export const CATALOG_LIVE_LEAD_SLUGS = [
  "investment-assistant",
  "travel-ai",
  "cook-ai",
  "outfit-ai",
] as const;

/** Live weight bands so /apps does not treat every Live card as equal. */
export const CATALOG_LIVE_FLAGSHIP_SLUGS = ["investment-assistant"] as const;
export const CATALOG_LIVE_DAILY_SLUGS = [
  "travel-ai",
  "cook-ai",
  "outfit-ai",
] as const;

export type CatalogGroupKey = "live" | "demo" | "coming-soon" | "internal";
export type LiveWeightKey = "flagship" | "daily" | "research";

export function splitLiveByWeight(
  liveApps: AppData[],
): { key: LiveWeightKey; apps: AppData[] }[] {
  const flagshipSet = new Set<string>(CATALOG_LIVE_FLAGSHIP_SLUGS);
  const dailySet = new Set<string>(CATALOG_LIVE_DAILY_SLUGS);
  const flagship = liveApps.filter((app) => flagshipSet.has(app.slug));
  const daily = liveApps.filter((app) => dailySet.has(app.slug));
  const research = liveApps.filter(
    (app) => !flagshipSet.has(app.slug) && !dailySet.has(app.slug),
  );
  return (
    [
      { key: "flagship" as const, apps: flagship },
      { key: "daily" as const, apps: daily },
      { key: "research" as const, apps: research },
    ] as const
  ).filter((band) => band.apps.length > 0);
}

/** /apps sections: Live (flagship first), Demo, Coming soon, then internal ops tools. */
export function getCatalogGroups(
  locale: Locale,
): { key: CatalogGroupKey; apps: AppData[] }[] {
  const all = getLocalizedApps(locale);
  const publicApps = all.filter((app) => !isInternalTool(app));
  const leadRank = (slug: string) => {
    const i = (CATALOG_LIVE_LEAD_SLUGS as readonly string[]).indexOf(slug);
    return i === -1 ? CATALOG_LIVE_LEAD_SLUGS.length : i;
  };
  const live = publicApps
    .filter((app) => app.launchStatus === "live")
    .map((app, index) => ({ app, index }))
    .sort((a, b) => leadRank(a.app.slug) - leadRank(b.app.slug) || a.index - b.index)
    .map(({ app }) => app);
  const groups: { key: CatalogGroupKey; apps: AppData[] }[] = [
    { key: "live", apps: live },
    { key: "demo", apps: publicApps.filter((app) => app.launchStatus === "demo") },
    { key: "coming-soon", apps: publicApps.filter((app) => app.launchStatus === "coming-soon") },
    { key: "internal", apps: all.filter(isInternalTool) },
  ];
  return groups.filter((group) => group.apps.length > 0);
}
