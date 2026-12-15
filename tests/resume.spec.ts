import { test, expect, type Page } from "@playwright/test";

const LEVELS = [
  {
    name: /^LV 01/,
    title: "QAValue — QA Analyst",
    status: "CLEARED ✓",
    lines: [
      "Manual testing of a web application for an international client, in direct contact with the client",
      "Designed test cases, wrote BDD scenarios in Gherkin and reported defects, using Cucumber Studio",
      "Developed automated tests for an internal e-commerce web application with Selenium and PHP",
      "Worked in Agile (Scrum) and Kanban teams, tracking tasks in Trello",
    ],
  },
  {
    name: /^LV 02/,
    title: "Noesis — QA Consultant · client MC Digital",
    status: "IN PROGRESS",
    lines: [
      "Regression, acceptance, end-to-end and smoke testing of in-store checkout on the POS systems of a major electronics retailer, mostly manual with some automation",
      "Certified new POS software versions for release",
      "Designed test cases and organized them in Xray into test plans, test sets and test executions; maintained the project's test repository",
      "POS contingency scenarios: sales and returns when the main tool is down",
      "Reported defects and followed them up directly with the developers",
      "API testing with Postman and Bruno; SQL queries in DBeaver to retrieve data for the automated tests",
      "Worked in an Agile (Scrum) team",
    ],
  },
  {
    name: /^LV \?\?/,
    title: "??? — Next level",
    status: "LOCKED",
    lines: ["This level unlocks soon."],
  },
] as const;

const levels = (page: Page) =>
  page.getByRole("region", { name: "Career levels" }).getByRole("button");
const level = (page: Page, i: number) =>
  page.getByRole("button", { name: LEVELS[i].name });
const dialog = (page: Page) => page.getByRole("region", { name: "Level details" });

async function expectSelected(page: Page, i: number) {
  for (let j = 0; j < LEVELS.length; j++) {
    const card = level(page, j);
    if (j === i) {
      await expect(card).toHaveAttribute("aria-pressed", "true");
      await expect(card).toContainText("SELECTED");
      await expect(card).toHaveCSS("background-color", "rgb(145, 45, 155)");
    } else {
      await expect(card).toHaveAttribute("aria-pressed", "false");
      await expect(card).toContainText(LEVELS[j].status);
    }
  }
  await expect(dialog(page).locator("p").first()).toHaveText(LEVELS[i].title);
  await expect(dialog(page).getByRole("listitem")).toHaveText(
    LEVELS[i].lines.map((line) => `▸ ${line}`),
  );
}

test.describe("Resume page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/resume/");
  });

  test("shows the world map heading and three levels", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Career · level select");
    await expect(page.getByText("Click a level to see what happened there.")).toBeVisible();
    await expect(levels(page)).toHaveCount(3);
    await expect(level(page, 0)).toContainText("QAValue");
    await expect(level(page, 0)).toContainText("Sep 2020 – Oct 2024");
    await expect(level(page, 1)).toContainText("Noesis");
    await expect(level(page, 1)).toContainText("Jan 2025 – present");
    await expect(level(page, 2)).toContainText("Coming soon");
  });

  test("LV 02 is selected by default", async ({ page }) => {
    await expectSelected(page, 1);
  });

  test("clicking each level updates the dialog", async ({ page }) => {
    for (const i of [0, 2, 1]) {
      await level(page, i).click();
      await expectSelected(page, i);
    }
  });

  test("clicking the selected level keeps it selected", async ({ page }) => {
    await level(page, 1).click();
    await expectSelected(page, 1);
  });

  test("level select works by keyboard (Tab + Enter / Space)", async ({ page }) => {
    await level(page, 1).focus();
    await page.keyboard.press("Shift+Tab");
    await expect(level(page, 0)).toBeFocused();
    await page.keyboard.press("Enter");
    await expectSelected(page, 0);

    await page.keyboard.press("Tab");
    await page.keyboard.press("Tab");
    await expect(level(page, 2)).toBeFocused();
    await page.keyboard.press("Space");
    await expectSelected(page, 2);
  });

  test("focused level shows a visible focus ring", async ({ page }) => {
    await level(page, 1).focus();
    await page.keyboard.press("Tab");
    await expect(level(page, 2)).toBeFocused();
    await expect(level(page, 2)).toHaveCSS("outline-style", "solid");
    await expect(level(page, 2)).toHaveCSS("outline-width", "3px");
  });

  test("dialog announces changes politely and has the blinking ▼", async ({ page }) => {
    await expect(dialog(page)).toHaveAttribute("aria-live", "polite");
    await expect(dialog(page).locator(".blink")).toHaveText("▼");
    await expect(
      page.getByRole("region", { name: "Career levels" }).locator("img.sprite"),
    ).toHaveAttribute("src", "/ghost-mischievous.png");
  });

  test("skills inventory lists every group", async ({ page }) => {
    const skills = page.getByRole("region", { name: "INVENTORY · SKILLS" });
    const groups = {
      TESTING: [
        "Regression",
        "Acceptance",
        "E2E",
        "Smoke",
        "Functional",
        "API testing",
        "Release certification",
      ],
      METHODS: ["BDD / Gherkin", "Test case design", "Test batteries", "Agile (Scrum, Kanban)"],
      TOOLS: [
        "JIRA",
        "Xray",
        "Cucumber Studio",
        "Postman",
        "Bruno",
        "Selenium",
        "PHP",
        "Playwright",
        "SQL (DBeaver)",
        "Trello",
        "Git & GitHub",
        "Claude Code",
      ],
      "I BUILD WITH": ["Next.js", "Supabase", "Vercel"],
    };
    await expect(skills.getByRole("heading", { level: 3 })).toHaveText(Object.keys(groups));
    await expect(skills.getByRole("listitem")).toHaveText(Object.values(groups).flat());
    // No self-rated skill bars.
    await expect(page.getByRole("progressbar")).toHaveCount(0);
    await expect(page.getByRole("meter")).toHaveCount(0);
  });

  test("languages and education are listed", async ({ page }) => {
    await expect(page.getByRole("region", { name: "LANGUAGES" }).getByRole("listitem")).toHaveText([
      "Portuguese · native",
      "English · C1 proficient",
      "Spanish · B2 listening & reading · B1 speaking · A2 writing",
    ]);
    const education = page.getByRole("region", { name: "EDUCATION" });
    await expect(education).toContainText("Bachelor's Degree in Computer Engineering");
    await expect(education).toContainText("Universidade Fernando Pessoa · started 2018 (on hold)");
  });

  test("never names the POS client's retailer", async ({ page }) => {
    for (const i of [0, 1, 2]) {
      await level(page, i).click();
      await expect(page.getByRole("main")).not.toContainText("Worten");
    }
  });

  test("CV button downloads the public PDF", async ({ page, request }) => {
    const cv = page.getByRole("link", { name: "DOWNLOAD CV (PDF)" });
    await expect(cv).toBeVisible();
    await expect(cv).toHaveAttribute("href", "/cv-afonso-rodrigues.pdf");
    await expect(cv).toHaveAttribute("download", "");

    const response = await request.get("/cv-afonso-rodrigues.pdf");
    expect(response.status()).toBe(200);
    expect(response.headers()["content-type"]).toContain("application/pdf");
    const body = await response.body();
    expect(body.subarray(0, 5).toString()).toBe("%PDF-");
  });

  test("CV button is big enough to tap", async ({ page }) => {
    const box = await page.getByRole("link", { name: "DOWNLOAD CV (PDF)" }).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe("Resume page · phone width", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  test("level cards stack and nothing scrolls sideways", async ({ page }) => {
    await page.goto("/resume/");
    const xs = await levels(page).evaluateAll((els) =>
      els.map((el) => Math.round(el.getBoundingClientRect().x)),
    );
    expect(new Set(xs).size).toBe(1);
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  test("tapping a level updates the dialog", async ({ page }) => {
    await page.goto("/resume/");
    await level(page, 0).tap();
    await expectSelected(page, 0);
  });

  test("the details open right under the tapped card, which stays where it was", async ({ page }) => {
    await page.goto("/resume/");
    await page.evaluate(() => document.fonts.ready);
    // LV ?? is the hard case: the long LV 02 details above it close.
    for (const i of [2, 0, 1]) {
      const card = level(page, i);
      await card.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().top + window.scrollY - 200));
      const before = (await card.boundingBox())!.y;
      await card.tap();
      await expectSelected(page, i);
      const after = (await card.boundingBox())!;
      expect(Math.abs(after.y - before)).toBeLessThanOrEqual(4); // the card lifts 3px while pressed
      const gap = (await dialog(page).boundingBox())!.y - (after.y + after.height);
      expect(gap).toBeGreaterThan(0);
      expect(gap).toBeLessThan(40);
    }
  });

  test("scrolls when the details would open off screen", async ({ page }) => {
    await page.goto("/resume/");
    const card = level(page, 0);
    // Card at the very bottom of the screen.
    await card.evaluate((el) => window.scrollTo(0, el.getBoundingClientRect().bottom + window.scrollY - window.innerHeight + 4));
    await card.tap();
    await expect(dialog(page).getByRole("listitem").first()).toBeInViewport({ ratio: 1 });
    await expect(card).toBeInViewport();
  });
});
