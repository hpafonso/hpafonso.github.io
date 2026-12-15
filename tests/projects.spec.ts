import { test, expect, type Page } from "@playwright/test";

const LIVE_URL = "https://albergue-das-veigas.vercel.app";
const projects = (page: Page) => page.getByRole("list", { name: "Projects" });

async function expectImagesLoaded(page: Page) {
  const images = page.getByRole("main").locator("img");
  for (const img of await images.all()) {
    if (!(await img.isVisible())) continue; // e.g. the report image, shown as text on phones
    await img.scrollIntoViewIfNeeded();
    await expect(img).toHaveJSProperty("complete", true);
    expect(await img.evaluate((el: HTMLImageElement) => el.naturalWidth)).toBeGreaterThan(0);
  }
}

test.describe("Projects page", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projects/");
  });

  test("shows the intro and three cartridges", async ({ page }) => {
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projects");
    await expect(page.getByText("SELECT A CARTRIDGE")).toBeVisible();
    await expect(page.getByRole("main")).toContainText(
      "Products I built with Claude Code. I own the product decisions, the QA and the test strategy for each one.",
    );
    await expect(projects(page).getByRole("heading", { level: 2 })).toHaveText([
      "Albergue das Veigas",
      "This portfolio",
      "Next project",
    ]);
  });

  test("cartridges show their status and tags", async ({ page }) => {
    const albergue = page.locator('[data-project="albergue"]');
    await expect(albergue).toContainText("LIVE");
    await expect(albergue.getByRole("listitem")).toHaveText(["NEXT.JS", "SUPABASE", "PLAYWRIGHT"]);

    const portfolio = page.locator('[data-project="portfolio"]');
    await expect(portfolio).toContainText("LIVE");
    await expect(portfolio.getByRole("listitem")).toHaveText(["NEXT.JS", "GITHUB PAGES", "CI"]);

    const next = page.locator('[data-project="next"]');
    await expect(next).toContainText("LOADING…");
    await expect(next.getByRole("listitem")).toHaveText(["COMING SOON"]);
  });

  test("Albergue cartridge opens the case study", async ({ page }) => {
    await page.getByRole("link", { name: "Albergue das Veigas", exact: true }).click();
    await expect(page).toHaveURL("/projects/albergue/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Albergue das Veigas");
  });

  test("the whole cartridge is clickable, not just its title", async ({ page }) => {
    // A point over the screenshot, far from the title link itself.
    await page.locator('[data-project="albergue"]').click({ position: { x: 60, y: 80 } });
    await expect(page).toHaveURL("/projects/albergue/");
  });

  test("a focused cartridge shows its focus ring on the whole card", async ({ page }) => {
    await page.getByRole("link", { name: "Albergue das Veigas", exact: true }).focus();
    await page.keyboard.press("Shift+Tab");
    await page.keyboard.press("Tab");
    const card = page.locator('[data-project="albergue"]');
    await expect(card).toHaveCSS("outline-style", "solid");
    await expect(card).toHaveCSS("outline-width", "3px");
  });

  test("portfolio cartridge opens the Quality Log", async ({ page }) => {
    await page.getByRole("link", { name: "This portfolio", exact: true }).click();
    await expect(page).toHaveURL("/quality/");
  });

  test("the next-project cartridge is not a link yet", async ({ page }) => {
    await expect(projects(page).getByRole("link")).toHaveCount(2);
    await expect(page.locator('[data-project="next"]').getByRole("link")).toHaveCount(0);
  });

  test("screenshots load and have alt text", async ({ page }) => {
    await expect(projects(page).getByRole("img")).toHaveCount(2);
    for (const img of await projects(page).getByRole("img").all()) {
      await expect(img).toHaveAttribute("alt", /.+/);
    }
    await expectImagesLoaded(page);
  });

  test("curious ghost tip is shown", async ({ page }) => {
    const tip = page.getByRole("region", { name: "Tip" });
    await expect(tip).toContainText("Pick a cartridge to open its case study.");
    await expect(tip.locator("img.sprite")).toHaveAttribute("src", "/ghost-curious.png");
  });
});

test.describe("Albergue case study", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/projects/albergue/");
  });

  test("shows the header, facts and sections", async ({ page }) => {
    await expect(page.getByText("CASE STUDY · WORLD 1")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Albergue das Veigas");
    await expect(page.getByRole("main")).toContainText("A booking website for my family's albergue");

    const facts = page.getByRole("region", { name: "Project facts" });
    await expect(facts.getByRole("heading")).toHaveText(["MY ROLE", "STATUS", "TIMELINE"]);
    await expect(facts).toContainText("Product owner, QA and test strategy. Code written with Claude Code.");
    await expect(facts).toContainText("Sep 2026 – ongoing");

    for (const name of ["THE BRIEF", "WHAT I BUILT", "STACK", "HOW I TESTED IT"]) {
      await expect(page.getByRole("heading", { level: 2, name })).toBeVisible();
    }
  });

  test("lists the stack", async ({ page }) => {
    await expect(page.getByRole("region", { name: "STACK" }).getByRole("listitem")).toHaveText([
      "Next.js",
      "Supabase",
      "Resend",
      "Tailwind",
      "Vitest",
      "Playwright",
      "Vercel",
      "Twilio (planned)",
      "Cloudflare (planned)",
    ]);
  });

  test("How I tested it has four numbered steps", async ({ page }) => {
    const steps = page.getByRole("region", { name: "HOW I TESTED IT" }).getByRole("listitem");
    await expect(steps).toHaveCount(4);
    await expect(steps.getByRole("heading", { level: 3 })).toHaveText([
      "Automated suite on every change",
      "Hand-written tests against the live deploy",
      "Verification flows",
      "Exploratory testing",
    ]);
  });

  test("back link returns to Projects", async ({ page }) => {
    await page.getByRole("link", { name: "BACK TO PROJECTS" }).click();
    await expect(page).toHaveURL("/projects/");
  });

  test("SEE TEST RESULTS opens the Quality Log", async ({ page }) => {
    await page.getByRole("link", { name: "SEE TEST RESULTS" }).click();
    await expect(page).toHaveURL("/quality/");
  });

  test("VISIT LIVE SITE opens the albergue in a new tab", async ({ page, context }) => {
    const live = page.getByRole("link", { name: "VISIT LIVE SITE (opens in a new tab)" });
    await expect(live).toHaveAttribute("href", LIVE_URL);
    await expect(live).toHaveAttribute("target", "_blank");
    await expect(live).toHaveAttribute("rel", /noopener/);

    // Don't depend on the external site in CI: answer the request locally.
    await context.route(`${LIVE_URL}/**`, (route) =>
      route.fulfill({ status: 200, contentType: "text/html", body: "<title>Albergue das Veigas</title>" }),
    );
    const [popup] = await Promise.all([context.waitForEvent("page"), live.click()]);
    await expect(popup).toHaveURL(`${LIVE_URL}/`);
    await expect(popup).toHaveTitle("Albergue das Veigas");
  });

  test("screenshots load, including the albergue's Playwright summary", async ({ page, isMobile }) => {
    await expect(page.getByRole("main").getByRole("img", { name: /Albergue das Veigas home page/ })).toHaveCount(2);
    const report = page.getByRole("figure");
    const image = report.locator("img");
    await expect(image).toHaveAttribute("src", "/projects/albergue-playwright-summary.png");
    await expect(image).toHaveAttribute("alt", /271 passed, 0 failed, 0 flaky/);
    // Phones get the same numbers as text, because the image would be too small to read.
    await expect(image).toBeVisible({ visible: !isMobile });
    await expect(report.locator("dl")).toBeVisible({ visible: isMobile });
    await expect(report.locator("dl > div")).toHaveText([/passed\s*271/, /failed\s*0/, /flaky\s*0/, /skipped\s*28/]);
    await expect(report).toContainText("every test green");
    await expect(page.locator("[data-picture-slot]")).toHaveCount(0);
    await expectImagesLoaded(page);
  });

  test("never links to the albergue back office or repo", async ({ page }) => {
    const hrefs = await page.locator("a[href]").evaluateAll((links) =>
      links.map((a) => a.getAttribute("href") ?? ""),
    );
    expect(hrefs.filter((h) => /\/admin|github\.com\/hpafonso\/albergue/.test(h))).toEqual([]);
  });

  test("ghost with net closes the world", async ({ page }) => {
    const clear = page.getByRole("region", { name: "World 1 clear" });
    await expect(clear).toContainText("WORLD 1 CLEAR! I got much better at instructing Claude efficiently.");
    await expect(clear.locator("img.sprite")).toHaveAttribute("src", "/ghost-net.png");
  });
});

test.describe("Albergue live site", () => {
  // Real network check, kept out of the CI gate: an outage on Vercel must not block deploys.
  test.skip(!!process.env.CI, "runs locally only");
  test.skip(({ isMobile }) => isMobile, "one run is enough");

  test("the live site answers", async ({ request }) => {
    const response = await request.get(LIVE_URL);
    expect(response.status()).toBe(200);
    expect(await response.text()).toContain("Albergue das Veigas");
  });
});

test.describe("Projects · phone width", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  for (const path of ["/projects/", "/projects/albergue/"]) {
    test(`${path} stacks and doesn't scroll sideways`, async ({ page }) => {
      await page.goto(path);
      const { scrollWidth, innerWidth } = await page.evaluate(() => ({
        scrollWidth: document.documentElement.scrollWidth,
        innerWidth: window.innerWidth,
      }));
      expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
    });
  }

  test("cartridges stack into one column", async ({ page }) => {
    await page.goto("/projects/");
    const xs = await page
      .locator("[data-project]")
      .evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().x)));
    expect(new Set(xs).size).toBe(1);
  });
});
