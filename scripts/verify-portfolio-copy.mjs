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
assert.equal(home.includes("proof-preview"), false, "Remove duplicate early work proof");
assert.equal(home.includes("about-assembly"), false, "Remove duplicate scrolling About chapter");
assert.equal(home.includes("manifesto-flow"), false, "Use a short manifesto strip");
assert.equal(home.includes("marquee-track"), false, "Remove repeated scrolling stack");
assert.ok(home.includes('className="manifesto-strip-quote reveal">{MANIFESTO_QUOTE}'));
assert.equal(home.includes("I began in people-focused operations and customer success"), false);
assert.ok(home.includes("I started in customer support and operations, where talking with clients all day showed me how much time repetitive replies take. That's why I build systems that protect the human side of the work."));
assert.ok(home.includes("Ran customer support for a small online business and managed daily operations for a manufacturing shop, speaking directly with nearly all clients. People skills and clear communication carried the work. Answering inquiries one by one took hours every day, which is the problem that later pointed me toward automation."));
assert.ok(home.includes("Results: about 40% growth in [CONFIRMED METRIC] at the manufacturing shop, and about 80% more [CONFIRMED METRIC, e.g. reach/traffic] for the online business over four weeks."));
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
