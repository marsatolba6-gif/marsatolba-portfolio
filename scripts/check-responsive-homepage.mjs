/** Screenshot and regression-check the preview homepage at representative widths. */
import assert from "node:assert/strict";
import { mkdir } from "node:fs/promises";
import puppeteer from "puppeteer-core";

const executablePath = process.env.CHROME_BIN;
assert.ok(executablePath, "Set CHROME_BIN to the installed Chromium/Chrome executable");
await mkdir("viewport-checks", { recursive: true });
const browser = await puppeteer.launch({
  executablePath,
  headless: true,
  args: ["--no-sandbox", "--disable-setuid-sandbox", "--disable-dev-shm-usage"],
});

try {
  for (const width of [375, 768, 1440]) {
    const page = await browser.newPage();
    await page.setViewport({ width, height: 850, deviceScaleFactor: 1 });
    await page.emulateMediaFeatures([{ name: "prefers-reduced-motion", value: "reduce" }]);
    await page.goto("http://127.0.0.1:3000/", { waitUntil: "networkidle2", timeout: 60000 });
    await page.evaluate(async () => { await document.fonts.ready; });
    const result = await page.evaluate(() => {
      const one = (q) => document.querySelector(q);
      const many = (q) => [...document.querySelectorAll(q)];
      const mainText = one("main")?.innerText ?? "";
      const count = (text) => mainText.split(text).length - 1;
      const target = [
        ".hero-title-simplified", ".work-featured", ".work-browser",
        ".process", ".experience", ".stack-groups", ".ways-to-work",
        ".manifesto-strip", ".contact"
      ];
      const overflowing = target.flatMap(q => many(q).filter(el => {
        const box = el.getBoundingClientRect();
        return box.right > window.innerWidth + 2 || box.left < -2;
      }).map(el => ({ selector: q, right: Math.round(el.getBoundingClientRect().right), left: Math.round(el.getBoundingClientRect().left) })));
      return {
        width: window.innerWidth,
        documentWidth: document.documentElement.scrollWidth,
        bodyWidth: document.body.scrollWidth,
        overflowing,
        overflowCandidates: many("main *").filter(el => {
          const rect = el.getBoundingClientRect();
          const style = getComputedStyle(el);
          return style.display !== "none" && style.visibility !== "hidden" && rect.width > 0 && rect.right > window.innerWidth + 1 && rect.left < window.innerWidth;
        }).sort((a,b) => b.getBoundingClientRect().right - a.getBoundingClientRect().right).slice(0,12).map(el => ({
          name: el.tagName.toLowerCase(), cls: String(el.className?.baseVal ?? el.className).slice(0,100),
          right: Math.round(el.getBoundingClientRect().right * 10)/10, left: Math.round(el.getBoundingClientRect().left * 10)/10,
        })),
        headline: one("main h1")?.textContent?.trim(),
        heroCTAs: many(".hero-action-row a").map(a => a.textContent.trim()),
        caseUrls: [one(".work-featured")?.getAttribute("href"), ...many(".work-list-case").map(a => a.getAttribute("href"))],
        featuredDemo: one(".work-featured .project-demo-tag")?.textContent?.trim(),
        featuredNumber: one(".work-featured-copy > p.eyebrow")?.textContent?.includes("01"),
        featuredWorkLine: one(".work-featured-line")?.textContent?.trim(),
        otherNumbers: many(".work-list-num").map(el => el.textContent.trim()),
        otherWorkLines: many(".work-list-description").map(el => el.textContent.trim()),
        clippedWorkLines: many(".work-list-description").filter(el => el.scrollWidth > el.clientWidth + 2 || el.scrollHeight > el.clientHeight + 2).length,
        workIndexRange: one(".work-browser-bar > span:last-child")?.textContent?.trim(),
        browserThemeColor: document.querySelector('meta[name="theme-color"]')?.getAttribute("content"),
        stepCount: many("#process .process-step").length,
        timelineRows: many("#about .timeline-row").length,
        stackGroups: many("#stack .stack-groups article").length,
        waysCount: many(".ways-to-work .principle-list li").length,
        hasPhoto: !!one(".about-experience-photo"),
        hasForm: one("#contact form")?.getAttribute("action") === "https://formsubmit.co/marsatolba6@gmail.com",
        hasResume: !!one('#contact a[href="/assets/Mars-Atolba-Resume.pdf"]'),
        note: mainText.includes("rather than continuous paid client employment"),
        oldBackgroundOccurrences: count("I began in people-focused operations and customer success"),
        newBackgroundOccurrences: count("I started in customer support and operations"),
        firstRoleCopy: many("#about .timeline-row")[0]?.querySelector(":scope > p")?.textContent?.trim(),
        thirdRoleLabels: [...(many("#about .timeline-row")[2]?.querySelectorAll(":scope > div:first-child > span") ?? [])].map(el => el.textContent.trim()),
        thirdRoleTitle: many("#about .timeline-row")[2]?.querySelector("h3")?.textContent?.trim(),
        thirdRoleSubtitle: many("#about .timeline-row")[2]?.querySelector(":scope > div:nth-child(2) > p")?.textContent?.trim(),
        thirdRoleCopy: many("#about .timeline-row")[2]?.querySelector(":scope > p")?.textContent?.trim(),
        hasExperienceDetails: mainText.includes("Ran customer support for a small online business") && !mainText.includes("[CONFIRMED METRIC]"),
        exactPositioningOccurrences: count("AI Automation Specialist helping agencies and service businesses automate operations and lead follow-up with n8n, GoHighLevel, and AI workflows."),
        processHeadingOccurrences: count("From Friction"),
        manifestoOccurrences: many(".manifesto-strip blockquote").length,
        noFooterTagline: !mainText.includes("Elevate. Automate. Excel."),
      };
    });
    console.log(JSON.stringify(result));
    assert.ok(result.documentWidth <= width + 1 && result.bodyWidth <= width + 1, `Horizontal scroll at ${width}px`);
    assert.deepEqual(result.overflowing, [], `Clipped primary sections at ${width}px`);
    assert.equal(result.headline, "Automation that makes sure no lead goes unanswered.");
    assert.deepEqual(result.heroCTAs, ["Book a call ↗", "See RoofFlow ↘"]);
    assert.equal(result.caseUrls.length, 6);
    assert.equal(new Set(result.caseUrls).size, 6);
    assert.equal(result.caseUrls[0], "/work/roofflow-voice-ai");
    assert.equal(result.featuredDemo, "Demo · Sample data");
    assert.equal(result.featuredNumber, true);
    assert.deepEqual(result.otherNumbers, ["02", "03", "04", "05", "06"]);
    assert.equal(result.workIndexRange, "02—06");
    assert.equal(result.browserThemeColor, "#000000");
    assert.equal(result.clippedWorkLines, 0);
    assert.equal(result.otherWorkLines.length, 5);
    assert.equal(result.featuredWorkLine, "An inbound AI voice receptionist and lead qualification automation");
    for (const line of [result.featuredWorkLine, ...result.otherWorkLines]) {
      assert.ok(line.trim().split(/\s+/).length <= 12, "Work summary too long");
    }
    assert.equal(result.stepCount, 5);
    assert.equal(result.timelineRows, 3);
    assert.equal(result.stackGroups, 4);
    assert.equal(result.waysCount, 4);
    assert.ok(result.hasPhoto && result.hasForm && result.hasResume && result.note);
    assert.equal(result.oldBackgroundOccurrences, 0);
    assert.equal(result.newBackgroundOccurrences, 1);
    assert.equal(result.firstRoleCopy, "Design and build n8n, GoHighLevel, and AI workflow systems for lead capture, qualification, routing, and follow-up. Work includes voice AI with Retell AI, CRM pipelines, funnels, and email and SMS journeys, tested and handed off so teams can run them on their own.");
    assert.deepEqual(result.thirdRoleLabels, ["PREVIOUS", "AUGUST 2021 — AUGUST 2024"]);
    assert.equal(result.thirdRoleTitle, "Operations & Customer Success");
    assert.equal(result.thirdRoleSubtitle, "Customer support and operations, small online business and manufacturing shop");
    assert.equal(result.thirdRoleCopy, "Ran customer support for a small online business and managed daily operations for a manufacturing shop, speaking directly with nearly all clients. Answering inquiries one by one took hours every day, which later pointed me toward automation.");
    assert.ok(result.hasExperienceDetails);
    assert.equal(result.exactPositioningOccurrences, 1);
    assert.equal(result.processHeadingOccurrences, 1);
    assert.equal(result.manifestoOccurrences, 1);
    assert.ok(result.noFooterTagline);
    await page.screenshot({ path: `viewport-checks/home-${width}.png`, fullPage: true });
    await page.goto("http://127.0.0.1:3000/about", { waitUntil: "networkidle2", timeout: 60000 });
    await page.evaluate(async () => { await document.fonts.ready; });
    const aboutCheck = await page.evaluate(() => ({
      documentWidth: document.documentElement.scrollWidth,
      bodyWidth: document.body.scrollWidth,
      containsNewAbout: document.querySelector("main")?.innerText.includes("I started in customer support and operations, where talking with clients all day showed me how much time repetitive replies take."),
      containsOldAbout: document.querySelector("main")?.innerText.includes("I began in people-focused operations and customer success"),
      hasCaseStudy: !!document.querySelector('a[href="/work/roofflow-voice-ai"]'),
    }));
    console.log(JSON.stringify({ route: "/about", width, ...aboutCheck }));
    assert.ok(aboutCheck.documentWidth <= width + 1 && aboutCheck.bodyWidth <= width + 1, `About page horizontal scroll at ${width}px`);
    assert.ok(aboutCheck.containsNewAbout && !aboutCheck.containsOldAbout && aboutCheck.hasCaseStudy);
    await page.screenshot({ path: `viewport-checks/about-${width}.png`, fullPage: true });
    await page.close();
  }
  console.log("375px, 768px and 1440px: no horizontal scroll, six links, preserved labels, single-copy sections.");
} finally {
  await browser.close();
}
