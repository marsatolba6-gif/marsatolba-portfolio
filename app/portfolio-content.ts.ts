export const INTRO_TIMING = {
  nameRevealAt: 60,
  loadStart: 100,
  progressDuration: 450,
  collapsePause: 10,
  exitDelay: 60,
} as const;

export const INTRO_ROTATION_TERMS = ["AUTOMATION", "GHL", "n8n", "WORKFLOWS"] as const;

export const MANIFESTO_LINES = [
  "WHAT GOD ENTRUSTS TO ME,",
  "I ELEVATE WITH PURPOSE,",
  "AUTOMATE WITH WISDOM,",
  "AND MULTIPLY THROUGH",
  "EXCELLENCE.",
] as const;

export const MANIFESTO_QUOTE = MANIFESTO_LINES.join(" ");
export const ABOUT_ROLE_LINES = ["AN AI AUTOMATION", "SPECIALIST."] as const;
export const FEATURED_PROJECT_SLUGS = [
  "roofflow-voice-ai",
] as const;

export const NAVIGATION_ITEMS = [
  ["WORK", "#work"],
  ["HOW I WORK", "#process"],
  ["ABOUT", "#about"],
  ["STACK", "#stack"],
  ["CONTACT", "#contact"],
] as const;

/** The only process framework used across About, Process, Method and case studies. */
export const PROCESS_STEPS = [
  ["01", "DISCOVER", "Start with the people, the purpose, and the outcome. Map the handoffs, delays, and repetitive work that drain the team."],
  ["02", "MAP", "Turn the process into a system: triggers, decisions, data contracts, owners, exceptions, and measurable outcomes — documented before a single node is placed."],
  ["03", "BUILD", "Select only what the system needs. Connect n8n, AI, CRM, APIs, and business apps into one flow — no vendor bloat, no fragile daisy-chains."],
  ["04", "TEST", "Stress-test every branch, field, delay, and edge case. Simulate load, bad data, API failures, human errors. Ship only what survives."],
  ["05", "IMPROVE", "Handoff includes living docs, video walkthroughs, and a 30-day support window. Review metrics monthly; evolve the system as you scale."],
] as const;

export const STACK_GROUPS = [
  { label: "AI & LLM WORK", tools: ["OpenAI (GPT-4o, 4o-mini)", "Groq (Llama 3, Mixtral)", "Retell AI (Voice)", "Prompt Design & Structured Outputs", "Conditional Routing", "Data Transformation"] },
  { label: "AUTOMATION (n8n)", tools: ["n8n (Self-hosted & Cloud)", "JavaScript (Expressions & Function Nodes)", "Custom/Community Nodes", "Webhooks & OAuth", "Error Handling & Retries", "Queue Mode & Scaling"] },
  { label: "CRM & BUSINESS SYSTEMS (GoHighLevel)", tools: ["Pipelines & Opportunities", "Workflows & Triggers", "Forms, Surveys, Calendars", "Email / SMS / Voicemail Drops", "Landing Pages & Funnels", "Meta Ads Manager Integration"] },
  { label: "INTEGRATIONS & APIs", tools: ["REST APIs & Webhooks", "OAuth 2.0 / API Keys", "Gmail, Sheets, Calendar", "Google Apps Script", "Slack, Trello, Supabase", "AppSheet, Custom Webhooks"] },
] as const;

export const STACK_TOOLS = [
  "n8n", "GoHighLevel", "Retell AI", "OpenAI", "Groq", "AI workflows",
  "Prompt Design", "Structured Outputs", "Webhooks", "REST APIs", "OAuth", "Gmail",
  "Google Sheets", "Google Calendar", "Google Apps Script", "Slack", "Trello",
  "AppSheet", "Meta Ads Manager", "Supabase (via n8n)", "JavaScript (Expressions & Function Nodes)",
] as const;

/** Requested descriptive skills, shown inside their existing Stack cards. */
export const STACK_DETAILS = {
  integrations: [
    "OAuth",
    "Google Apps Script",
    "Trello connected with n8n",
    "Slack",
    "Supabase (via n8n)",
  ],
  crm: [
    "Meta Ads Manager",
    "AppSheet",
    "Gmail",
  ],
} as const;
