import { test, expect, type Page } from "@playwright/test";
import { NAV_ITEMS, ROUTES } from "./routes";

const mainNav = (page: Page) => page.getByRole("navigation", { name: "Main" });

test.describe("Shared layout", () => {
  for (const route of ROUTES) {
    test(`${route.path} renders with nav, footer and its title`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);

      await expect(page).toHaveTitle(route.title);
      await expect(page.getByRole("banner")).toBeVisible();
      await expect(mainNav(page)).toBeVisible();
      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();

      const footer = page.getByRole("contentinfo");
      await expect(footer).toContainText("© 2026 AFONSO RODRIGUES · HPAFONSO.GITHUB.IO");
      await expect(footer).toContainText(
        "Built with Next.js & Claude Code · Tested with Playwright on every deploy",
      );
    });
  }

  test("brand links home and shows the logo", async ({ page }) => {
    await page.goto("/contact/");
    const brand = page.getByRole("link", { name: "Afonso Rodrigues, QA Analyst: home" });
    await expect(brand.locator("img")).toHaveJSProperty("naturalWidth", 300);
    await brand.click();
    await expect(page).toHaveURL("/");
  });

  test("favicon comes from the logo", async ({ page, request }) => {
    await page.goto("/");
    const href = await page.locator('link[rel="icon"]').first().getAttribute("href");
    expect(href).toBeTruthy();
    const icon = await request.get(href!);
    expect(icon.status()).toBe(200);
    expect(icon.headers()["content-type"]).toContain("image/png");
  });
});

test.describe("Main navigation", () => {
  for (const route of ROUTES) {
    test(`only ${route.activeNav} is active on ${route.path}`, async ({ page }) => {
      await page.goto(route.path);
      const current = mainNav(page).locator('[aria-current="page"]');
      await expect(current).toHaveCount(1);
      await expect(current).toHaveAccessibleName(route.activeNav);
      await expect(current).toHaveText(`▶ ${route.activeNav}`);
      // Active link is filled with the signature colour.
      await expect(current).toHaveCSS("background-color", "rgb(145, 45, 155)");
    });
  }

  for (const item of NAV_ITEMS) {
    test(`${item.label} link navigates to ${item.path}`, async ({ page }) => {
      // Start somewhere else so every click is a real navigation.
      await page.goto(item.path === "/contact/" ? "/" : "/contact/");
      await mainNav(page).getByRole("link", { name: item.label, exact: true }).click();
      await expect(page).toHaveURL(item.path);
      await expect(
        mainNav(page).getByRole("link", { name: item.label, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    });
  }

  test("inactive links show no marker", async ({ page }) => {
    await page.goto("/resume/");
    const home = mainNav(page).getByRole("link", { name: "HOME", exact: true });
    await expect(home).not.toHaveAttribute("aria-current");
    await expect(home).toHaveText("HOME");
  });

  test("nav links are at least 44px tall", async ({ page }) => {
    await page.goto("/");
    for (const link of await mainNav(page).getByRole("link").all()) {
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });

  test("nav fits the viewport without horizontal scrolling", async ({ page }) => {
    await page.goto("/");
    const viewport = page.viewportSize()!;
    for (const link of await mainNav(page).getByRole("link").all()) {
      await expect(link).toBeVisible();
      const box = await link.boundingBox();
      expect(box!.x).toBeGreaterThanOrEqual(0);
      expect(box!.x + box!.width).toBeLessThanOrEqual(viewport.width);
    }
    const scrollWidth = await page.evaluate(() => document.documentElement.scrollWidth);
    expect(scrollWidth).toBeLessThanOrEqual(viewport.width);
  });

  test("keyboard users can skip to the content and reach the nav", async ({ page }) => {
    await page.goto("/");
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "SKIP TO CONTENT" })).toBeFocused();
    await page.keyboard.press("Tab");
    await expect(page.getByRole("link", { name: "Afonso Rodrigues, QA Analyst: home" })).toBeFocused();
  });
});

test.describe("Mobile layout", () => {
  test("nav wraps onto more than one row at phone width", async ({ page }, testInfo) => {
    test.skip(testInfo.project.name !== "mobile-chromium", "phone-width check");
    await page.goto("/");
    const tops = new Set<number>();
    for (const link of await mainNav(page).getByRole("link").all()) {
      tops.add(Math.round((await link.boundingBox())!.y));
    }
    expect(tops.size).toBeGreaterThan(1);
  });
});
