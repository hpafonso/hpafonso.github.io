import { test, expect, type Page } from "@playwright/test";

const main = (page: Page) => page.getByRole("main");

test.describe("Home page", () => {
  test("loads with no console errors", async ({ page }) => {
    const errors: string[] = [];
    page.on("console", (msg) => {
      if (msg.type() === "error") errors.push(`console: ${msg.text()}`);
    });
    page.on("pageerror", (err) => errors.push(`pageerror: ${err.message}`));

    const response = await page.goto("/");
    expect(response?.status()).toBe(200);
    await expect(page).toHaveTitle(/Rui Rodrigues/);

    await page.waitForLoadState("networkidle");
    expect(errors, errors.join("\n")).toEqual([]);
  });

  test("hero shows the kicker, headline and intro", async ({ page }) => {
    await page.goto("/");
    await expect(main(page).getByText("PLAYER 1 · PORTO, PORTUGAL")).toBeVisible();

    const h1 = page.getByRole("heading", { level: 1 });
    await expect(h1).toHaveText("Hi, I'm Rui.I find bugsbefore users do.");
    // "I find bugs" is the lilac accent.
    await expect(h1.getByText("I find bugs")).toHaveCSS("color", "rgb(217, 117, 219)");

    await expect(main(page)).toContainText(
      "QA Analyst since 2020. I test web and retail systems for a living",
    );
  });

  test("PRESS START goes to Projects", async ({ page }) => {
    await page.goto("/");
    await main(page).getByRole("link", { name: "PRESS START" }).click();
    await expect(page).toHaveURL("/projects/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Projects");
  });

  test("VIEW RESUME goes to Resume", async ({ page }) => {
    await page.goto("/");
    await main(page).getByRole("link", { name: "VIEW RESUME" }).click();
    await expect(page).toHaveURL("/resume/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Career · level select");
  });

  test("hero buttons are big enough to tap", async ({ page }) => {
    await page.goto("/");
    for (const name of ["PRESS START", "VIEW RESUME"]) {
      const box = await main(page).getByRole("link", { name }).boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });

  test("hero ghost holds the net and says 'Bugs, beware.'", async ({ page }, testInfo) => {
    await page.goto("/");
    const ghost = page.getByRole("img", { name: "Hooded ghost mascot holding a bug net" });
    await expect(ghost).toBeVisible();
    await expect(ghost).toHaveCSS("image-rendering", "pixelated");
    await expect(main(page).getByText("Bugs, beware.")).toBeVisible();

    // 6x on desktop; 3x at phone width, where 6x would not fit. Always a whole number.
    const box = (await ghost.boundingBox())!;
    const expected = testInfo.project.name === "mobile-chromium" ? [204, 162] : [408, 324];
    expect([box.width, box.height]).toEqual(expected);
  });

  test("stat strip shows the three stats", async ({ page }) => {
    await page.goto("/");
    const stats = page.getByRole("region", { name: "At a glance" });
    await expect(stats.locator(".panel")).toHaveCount(3);
    for (const text of [
      "6+ YRS",
      "Hands-on QA experience",
      "E2E · BDD",
      "Regression, acceptance, smoke & Gherkin scenarios",
      "CI ✓",
      "This site runs Playwright tests before every deploy",
    ]) {
      await expect(stats.getByText(text, { exact: true })).toBeVisible();
    }
  });

  test("featured card shows the project and opens the case study", async ({ page }) => {
    await page.goto("/");
    const featured = page.getByRole("region", { name: "Albergue das Veigas" });
    await expect(featured.getByRole("heading", { level: 2 })).toHaveText("Albergue das Veigas");

    const card = featured.getByRole("link", { name: "Albergue das Veigas: play case study" });
    await expect(card).toHaveAttribute("href", "/projects/albergue/");
    await expect(card).toContainText("PLAY CASE STUDY ▶");
    await expect(card.getByRole("listitem")).toHaveText(["NEXT.JS", "SUPABASE", "PLAYWRIGHT"]);

    await card.click();
    await expect(page).toHaveURL("/projects/albergue/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Albergue das Veigas");
  });

  test("mascot tip links to the Quality Log", async ({ page }) => {
    await page.goto("/");
    const tip = page.getByRole("region", { name: "Tip" });
    await expect(tip).toContainText("every page on this site is covered by automated tests");
    await tip.getByRole("link", { name: "Check the Quality Log ▶" }).click();
    await expect(page).toHaveURL("/quality/");
  });
});

test.describe("Home page · phone width", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  test("nothing scrolls sideways", async ({ page }) => {
    await page.goto("/");
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });

  test("stats and featured card stack into one column", async ({ page }) => {
    await page.goto("/");
    const panels = page.getByRole("region", { name: "At a glance" }).locator(".panel");
    const xs = await panels.evaluateAll((els) =>
      els.map((el) => Math.round(el.getBoundingClientRect().x)),
    );
    expect(new Set(xs).size).toBe(1);

    const card = page.getByRole("link", { name: "Albergue das Veigas: play case study" });
    const shot = card.locator("[data-picture-slot]");
    const blurb = card.getByText(/Website for my family/);
    expect((await blurb.boundingBox())!.y).toBeGreaterThan(
      (await shot.boundingBox())!.y + (await shot.boundingBox())!.height - 1,
    );
  });
});
