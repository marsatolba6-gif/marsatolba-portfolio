/** Guard the existing brand copy and process/stack requirements without external calls. */
import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";

const content = await readFile("app/portfolio-content.ts", "utf8");
const home = await readFile("app/Portfolio.tsx", "utf8");
const casePage = await readFile("app/work/[slug]/page.tsx", "utf8");
const config = await readFile("app/site-config.ts", "utf8");

const process = content.match(/export const PROCESS_STEPS = \[([\s\S]*?)\] as const;/);
assert.ok(process, "Shared process list must exist");
const names = [...process[1].matchAll(/\["\d{2}", "([A-Z]+)",/g)].map(x => x[1]);
assert.deepEqual(names, ["DISCOVER", "MAP", "BUILD", "TEST", "IMPROVE"]);
assert.match(process[1], /triggers, decisions, data, responsibilities, exceptions, and measurable outcomes/);

assert.equal(
  [...home.matchAll(/PROCESS_STEPS\.map\(\(\[num, title, copy\]\)/g)].length,
  1,
  "Display five canonical process steps only once",
);
assert.equal(home.includes("PROCESS_STEPS.map(([num, title])"), false);
assert.ok(casePage.includes("PROCESS_STEPS.map(([, title])"), "Case pages keep canonical terms");
assert.equal(home.includes("Elevate. Automate. Excel."), false, "No duplicated decorative tagline");
assert.ok(home.includes("Automation that makes sure no lead goes unanswered."));
assert.ok(home.includes("Book a call"));
assert.ok(home.includes("See RoofFlow"));
const projectSource = await readFile("app/projects.ts", "utf8");
const workEntries = [...projectSource.matchAll(
  /    num: "(\d{2})",\n    slug: "([^"]+)",\n    name: "([^"]+)",\n    shortName: "([^"]+)",\n    category: "([^"]+)",\n    workLine: "([^"]+)"/g
)];
assert.equal(workEntries.length, 6, "All six projects must have short Work-section descriptions");
const expectedWorkOrder = [
  "roofflow-voice-ai",
  "ai-customer-support-automation",
  "ai-marketing-content-engine",
  "ai-email-assistant",
  "gohighlevel-workflows",
  "gohighlevel-landing-pages-funnels",
];
const entriesBySlug = new Map(workEntries.map(match => [match[2], match]));
assert.deepEqual([...entriesBySlug.keys()].sort(), [...expectedWorkOrder].sort());
for (const [index, slug] of expectedWorkOrder.entries()) {
  const entry = entriesBySlug.get(slug);
  assert.equal(entry?.[1], String(index + 1).padStart(2, "0"), "Wrong number for " + slug);
  const description = entry[6];
  assert.ok(description.trim().split(/\s+/).length <= 12, "Too many words for " + slug);
  const blockStart = projectSource.indexOf(entry[0]);
  const blockEnd = projectSource.indexOf("\n  {", blockStart + entry[0].length);
  const block = projectSource.slice(blockStart, blockEnd < 0 ? undefined : blockEnd);
  const system = block.match(/    system: "([^"]+)"/)?.[1];
  const value = block.match(/    value: "([^"]+)"/)?.[1];
  assert.ok(system?.includes(description) || value?.includes(description),
    "Work description must be an exact case-study excerpt for " + slug);
}
assert.ok(home.includes("FEATURED / {featuredProject.num} / VOICE AI"));
assert.ok(home.includes('work-featured-line">{featuredProject.workLine}'));
assert.ok(home.includes('work-list-description">{project.workLine}'));
assert.ok(home.includes("FIVE MORE SYSTEMS</span><span>02—06"));
assert.ok(home.includes("Demo · Sample data"));
const layout = await readFile("app/layout.tsx", "utf8");
const manifest = await readFile("app/manifest.ts", "utf8");
assert.ok(layout.includes('themeColor: "#000000"'), "Mobile theme-color should match the dark section background");
assert.ok(manifest.includes('theme_color: "#000000"'), "PWA theme color should match the meta theme color");

assert.equal(home.includes("proof-preview"), false, "Remove duplicate early work proof");
assert.equal(home.includes("about-assembly"), false, "Remove duplicate scrolling About chapter");
assert.equal(home.includes("manifesto-flow"), false, "Use a short manifesto strip");
assert.equal(home.includes("marquee-track"), false, "Remove repeated scrolling stack");
assert.ok(home.includes('className="manifesto-strip-quote reveal">{MANIFESTO_QUOTE}'));
assert.equal(home.includes("I began in people-focused operations and customer success"), false);
assert.ok(home.includes("I started in customer support and operations, where talking with clients all day showed me how much time repetitive replies take. That's why I build systems that protect the human side of the work."));
assert.ok(home.includes("Design and build n8n, GoHighLevel, and AI workflow systems for lead capture, qualification, routing, and follow-up. Work includes voice AI with Retell AI, CRM pipelines, funnels, and email and SMS journeys, tested and handed off so teams can run them on their own."), "Exact freelance description must be present");
assert.ok(home.includes("Ran customer support for a small online business and managed daily operations for a manufacturing shop, speaking directly with nearly all clients. Answering inquiries one by one took hours every day, which later pointed me toward automation."), "Exact operations description must be present");
assert.ok(home.includes('<div><span>PREVIOUS</span><span>AUGUST 2021 — AUGUST 2024</span></div>'), "Third-row date belongs in left label");
assert.ok(home.includes('<h3>Operations &amp; Customer Success</h3>'), "Third-row title must contain no date");
assert.ok(!home.includes('Operations &amp; Customer Success · Aug 2021 – Aug 2024'), "Date must not repeat in third-row title");
assert.ok(!home.includes('People skills and clear communication carried the work.'), "Old third-row description must be removed");
assert.ok(home.includes("<article className=\"timeline-row reveal\"><div><span>INDEPENDENT PROJECTS</span><span>SEPTEMBER 2024 — MARCH 2025</span></div><div><h3>AI Automation Developer</h3><p>Independent Projects</p></div><p>Independent projects using n8n, GoHighLevel, AI workflows, APIs, and webhooks. This stage represents independent project development rather than continuous paid client employment.</p></article>"), "Independent-project row must remain completely unchanged");
assert.ok(!home.includes("[CONFIRMED METRIC]") && !home.includes("about 40% growth") && !home.includes("about 80% more"), "Do not publish unconfirmed metric placeholders");
const aboutPage = await readFile("app/about/page.tsx", "utf8");
assert.equal(aboutPage.includes("I began in people-focused operations and"), false);
assert.ok(aboutPage.includes("Operations & Customer Success · Aug 2021 – Aug 2024."));
assert.ok(aboutPage.includes("const aboutText = "));
assert.equal([...home.matchAll(/AI Automation Specialist helping agencies and service businesses automate operations and lead follow-up with n8n, GoHighLevel, and AI workflows\./g)].length, 1);
assert.ok(home.includes("rather than continuous paid client employment."));
assert.equal([...home.matchAll(/<article className="timeline-row reveal">/g)].length, 3);
assert.equal([...home.matchAll(/<li><strong>/g)].length, 4, "Keep four engagement types");
assert.ok(home.includes("Demo · Sample data"), "Keep explicit RoofFlow disclosure");
assert.ok(home.includes("otherProjects.map((project)"), "Keep the five remaining case-study links");
assert.ok(home.includes("work-list-case"));
assert.ok(home.includes("featuredProject.slug"));
assert.ok(home.includes("STACK_GROUPS.map"));
assert.ok(home.includes("<ContactForm />"));
assert.ok(home.includes("href={SITE_CONFIG.bookingUrl}"));
assert.equal(home.includes('source: "hero" })}>View resume'), false);

for (const phrase of [
  "Tools evolve.", "Clear thinking endures.", "Rooted in the business.", "Intentional with AI.", "Built to be understood.",
]) assert.ok(!home.includes(phrase), "Remove competing headline: " + phrase);
for (const value of [
  "RELIABILITY BY DESIGN", "COMMUNICATION WITH CLARITY",
  "SYSTEMS PEOPLE CAN OWN", "CONTINUOUS REFINEMENT",
]) assert.ok(home.includes(value), "Working value missing: " + value);
assert.match(content, /"WHAT GOD ENTRUSTS TO ME,"/);
assert.match(content, /"I ELEVATE WITH PURPOSE,"/);
assert.match(content, /"AUTOMATE WITH WISDOM,"/);
assert.match(content, /"AND MULTIPLY THROUGH"/);
assert.match(content, /"EXCELLENCE\."/);

const allowed = [
  "n8n", "GoHighLevel", "AI workflows", "Retell AI", "Groq", "OpenAI",
  "Webhooks", "REST APIs", "OAuth", "Gmail", "Google Sheets", "Google Calendar",
  "Google Apps Script", "AppSheet", "Slack", "Trello", "Meta Ads Manager",
  "Supabase (via n8n)", "JavaScript (basic, mainly within n8n)",
];
const toolBlock = content.match(/export const STACK_TOOLS = \[([\s\S]*?)\] as const;/);
assert.ok(toolBlock, "Canonical skills must be present");
const toolLabels = [...toolBlock[1].matchAll(/"([^"]+)"/g)].map(x => x[1]);
assert.deepEqual(toolLabels, allowed, "Only approved tools may appear in the stack");
for (const skill of ["OAuth", "Google Apps Script", "Trello connected with n8n", "Meta Ads Manager", "AppSheet", "Slack", "Supabase (via n8n)", "Gmail"])
  assert.ok(content.includes('"' + skill + '"'), "Missing approved skill: " + skill);
assert.ok(toolLabels.includes("Slack") && toolLabels.includes("Supabase (via n8n)"), "Current resume skills must be represented");
const groupsBlock = content.match(/export const STACK_GROUPS = \[([\s\S]*?)\] as const;/);
assert.ok(groupsBlock, "Four stack groups must exist");
const grouped = [...groupsBlock[1].matchAll(/\{ label: "[^"]+", tools: \[([^\]]+)\] \}/g)]
  .flatMap((match) => [...match[1].matchAll(/"([^"]+)"/g)].map((item) => item[1]));
assert.equal([...groupsBlock[1].matchAll(/\{ label:/g)].length, 4, "Exactly four groups");
assert.equal(new Set(grouped).size, grouped.length, "No tool may appear twice");
assert.deepEqual([...grouped].sort(), [...allowed].sort(), "Every approved tool appears once");
assert.equal([...content.matchAll(/\["(WORK|HOW I WORK|ABOUT|STACK|CONTACT)", "#/g)].length, 5);
assert.ok(!home.includes("stack-extra-lines"), "Do not add extra standalone stack cards");

assert.equal([...config.matchAll(/bookingUrl:/g)].length, 1, "Keep one booking URL source");
assert.match(config, /https:\/\/calendly\.com\/marsatolba6\/30min/);
assert.equal([...home.matchAll(/SITE_CONFIG\.bookingUrl\.trim\(\)/g)].length, 1, "The contact CTA remains conditional; the hero uses the booking link directly");
assert.ok(home.includes("<ContactForm />{SITE_CONFIG.bookingUrl"), "Keep the contact form beside the booking CTA");
assert.match(home, /SITE_CONFIG\.typicalReplyTime\.trim\(\)/);
assert.match(home, /SITE_CONFIG\.contactNextSteps\.map/);
console.log("Simplified homepage: no repeated hero/process/background, four unique stack groups, six project routes and contact preserved.");
