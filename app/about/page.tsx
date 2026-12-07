import type { Metadata } from "next";
import Link from "next/link";
import { SITE_CONFIG } from "../site-config";

const intro =
  "I ran support for an e-commerce business and managed daily operations for a manufacturing shop — speaking with nearly every client, every day. Answering the same inquiries one-by-one consumed hours. That friction led me to automation. Now I design n8n, GoHighLevel, and AI voice workflows for lead capture, qualification, routing, and follow-up — tested, documented, and handed off so your team runs them independently.";

const whatIDo = [
  "End-to-end automation systems: AI workflows, n8n automation, GoHighLevel implementations, and integrations.",
  "Lead capture, qualification, routing, and follow-up with voice AI (Retell).",
  "CRM pipelines, funnels, landing pages, email/SMS journeys.",
  "Workflow audit, cleanup, testing, field-mapping fixes, performance improvements.",
  "Ongoing maintenance and proactive optimization for growing systems.",
] as const;

const approach =
  "I don't automate chaos. I map the process first — triggers, decisions, data contracts, owners, exceptions — then build systems your team can actually run and maintain.";

const aboutText = "I ran customer support and operations for an e-commerce business and a manufacturing shop — talking with nearly every client, every day. Answering the same inquiries one-by-one took hours daily. That friction pointed me toward automation. Now I build production-ready systems that protect the human side of the work.";

const background = [
  "AI Automation Specialist (Independent), Mar 2025 — Present.",
  "AI Automation Developer (Independent Projects), Sep 2024 — Mar 2025.",
  "Operations & Customer Success, Aug 2021 — Aug 2024 (E-commerce + Manufacturing).",
] as const;

const tools = [
  "n8n",
  "GoHighLevel",
  "Retell AI",
  "OpenAI (GPT-4o, 4o-mini)",
  "Groq (Llama 3, Mixtral)",
  "Google Workspace (Gmail, Sheets, Calendar, Apps Script)",
  "AppSheet",
  "Slack",
  "Trello",
  "Meta Ads Manager",
  "Supabase",
  "Webhooks",
  "REST APIs",
  "OAuth",
] as const;

export const metadata: Metadata = {
  title: {
    absolute: "About Mars Atolba | AI Automation Specialist",
  },
  description: intro,
  alternates: {
    canonical: `${SITE_CONFIG.url}/about`,
  },
};

export default function AboutPage() {
  return (
    <>
      <header className="case-topbar">
        <Link href="/">← HOME</Link>
        <span>ABOUT</span>
        <Link href="/work/roofflow-voice-ai">
          ROOFFLOW VOICE AI ↗
        </Link>
      </header>

      <main className="case-page">
        <section className="case-hero">
          <div className="case-kicker">
            <span>ABOUT</span>
            <span>MARS ATOLBA</span>
          </div>
          <h1>Mars Atolba, AI Automation Specialist</h1>
          <div className="case-hero-summary">
            <p>{intro}</p>
          </div>
        </section>

        <section
          className="case-evidence"
          aria-label="What I do and Approach"
        >
          <article aria-labelledby="what-i-do">
            <h2 id="what-i-do" className="eyebrow inverse">
              What I do
            </h2>
            <ul>
              {whatIDo.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </article>

          <article aria-labelledby="approach">
            <h2 id="approach" className="eyebrow inverse">
              Approach
            </h2>
            <ul>
              <li>{approach}</li>
            </ul>
          </article>
        </section>

        <section
          className="case-flow"
          aria-labelledby="background"
        >
          <div>
            <p>BACKGROUND</p>
            <h2 id="background">Background</h2>
          </div>

          <ol>
            {background.map((entry, index) => (
              <li key={entry}>
                <span>
                  {String(index + 1).padStart(2, "0")}
                </span>
                <strong>{entry}</strong>
              </li>
            ))}
          </ol>

          <div className="case-hero-summary">
            <p>{aboutText}</p>
          </div>
        </section>

        <section className="case-tools" aria-label="Tools">
          <p>Tools</p>
          <div>
            {tools.map((tool) => (
              <span key={tool}>{tool}</span>
            ))}
          </div>
        </section>

        <section
          className="case-story"
          aria-labelledby="featured-project"
        >
          <header>
            <p>FEATURED PROJECT</p>
            <h2 id="featured-project">
              <Link href="/work/roofflow-voice-ai">
                RoofFlow Voice AI
              </Link>
            </h2>
          </header>
          <div className="case-story-grid">
            <article>
              <span aria-hidden="true">↗</span>
              <h3>RoofFlow Voice AI</h3>
              <p>
                RoofFlow Voice AI, an inbound AI voice
                receptionist and lead qualification
                automation for roofing businesses
                (demo built with sample data).
              </p>
            </article>
          </div>
        </section>

        <section className="case-tools" aria-label="Links">
          <p>Links</p>
          <div>
            <a
              className="pill"
              href="https://github.com/marsatolba6-gif"
              target="_blank"
              rel="noopener noreferrer"
            >
              GitHub
            </a>
            <a
              className="pill"
              href="https://www.linkedin.com/in/automatewithmars"
              target="_blank"
              rel="noopener noreferrer"
            >
              LinkedIn
            </a>
            <a
              className="pill"
              href="mailto:marsatolba6@gmail.com"
            >
              marsatolba6@gmail.com
            </a>
          </div>
        </section>
      </main>
    </>
  );
}
