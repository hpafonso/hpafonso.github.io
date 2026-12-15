import { test, expect, type Page } from "@playwright/test";
import { openMenu } from "./menu";
import { NAV_ITEMS, ROUTES } from "./routes";

const mainNav = (page: Page) => page.getByRole("navigation", { name: "Main" });
const menuButton = (page: Page) => page.getByRole("button", { name: "Menu", exact: true });

test.describe("Shared layout", () => {
  for (const route of ROUTES) {
    test(`${route.path} renders with nav, footer and its title`, async ({ page }) => {
      const response = await page.goto(route.path);
      expect(response?.status()).toBe(200);

      await expect(page).toHaveTitle(route.title);
      await expect(page.getByRole("banner")).toBeVisible();
      await openMenu(page);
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
      await openMenu(page);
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
      await openMenu(page);
      await mainNav(page).getByRole("link", { name: item.label, exact: true }).click();
      await expect(page).toHaveURL(item.path);
      await openMenu(page);
      await expect(
        mainNav(page).getByRole("link", { name: item.label, exact: true }),
      ).toHaveAttribute("aria-current", "page");
    });
  }

  test("inactive links show no marker", async ({ page }) => {
    await page.goto("/resume/");
    await openMenu(page);
    const home = mainNav(page).getByRole("link", { name: "HOME", exact: true });
    await expect(home).not.toHaveAttribute("aria-current");
    await expect(home).toHaveText("HOME");
  });

  test("nav links are at least 44px tall", async ({ page }) => {
    await page.goto("/");
    await openMenu(page);
    for (const link of await mainNav(page).getByRole("link").all()) {
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });

  test("nav fits the viewport without horizontal scrolling", async ({ page }) => {
    await page.goto("/");
    await openMenu(page);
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

test.describe("Menu button", () => {
  test("is only there at phone width", async ({ page, isMobile }) => {
    await page.goto("/");
    await expect(menuButton(page)).toBeVisible({ visible: isMobile });
    await expect(mainNav(page)).toBeVisible({ visible: !isMobile });
  });
});

test.describe("Phone menu", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  for (const width of [412, 375, 320]) {
    test(`header is one row at ${width}px`, async ({ page }) => {
      await page.setViewportSize({ width, height: 700 });
      await page.goto("/");
      await page.evaluate(() => document.fonts.ready);
      expect((await page.getByRole("banner").boundingBox())!.height).toBeLessThanOrEqual(90);
      const box = (await menuButton(page).boundingBox())!;
      expect(box.width).toBeGreaterThanOrEqual(44);
      expect(box.height).toBeGreaterThanOrEqual(44);
      expect(box.x + box.width).toBeLessThanOrEqual(width);
    });
  }

  test("opens over the page without moving it, and the button closes it again", async ({ page }) => {
    await page.goto("/");
    const top = (await page.getByRole("main").boundingBox())!.y;
    await menuButton(page).tap();
    await expect(menuButton(page)).toHaveAttribute("aria-expanded", "true");
    await expect(mainNav(page).getByRole("link")).toHaveText(["▶ HOME", "RESUME", "PROJECTS", "QUALITY LOG", "CONTACT"]);
    expect((await page.getByRole("main").boundingBox())!.y).toBe(top);
    await menuButton(page).tap();
    await expect(mainNav(page)).toBeHidden();
    await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
  });

  test("Escape closes it and returns focus to the button", async ({ page }) => {
    await page.goto("/");
    await menuButton(page).focus();
    await page.keyboard.press("Enter");
    await page.keyboard.press("Tab");
    await expect(mainNav(page).getByRole("link", { name: "HOME" })).toBeFocused();
    await page.keyboard.press("Escape");
    await expect(mainNav(page)).toBeHidden();
    await expect(menuButton(page)).toBeFocused();
  });

  test("a tap outside closes it", async ({ page }) => {
    await page.goto("/");
    await menuButton(page).tap();
    await page.touchscreen.tap(200, 650);
    await expect(mainNav(page)).toBeHidden();
  });

  test("tabbing past the last link closes it", async ({ page }) => {
    await page.goto("/");
    await menuButton(page).tap();
    await mainNav(page).getByRole("link", { name: "CONTACT" }).focus();
    await page.keyboard.press("Tab");
    await expect(mainNav(page)).toBeHidden();
  });

  test("choosing a link opens the page with the menu closed", async ({ page }) => {
    await page.goto("/pt/");
    await menuButton(page).tap();
    await page.getByRole("navigation", { name: "Principal" }).getByRole("link", { name: "PROJETOS" }).tap();
    await expect(page).toHaveURL("/pt/projects/");
    await expect(menuButton(page)).toHaveAttribute("aria-expanded", "false");
  });
});

test.describe("Phone menu without JavaScript", () => {
  test.use({ javaScriptEnabled: false });
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  test("the links are simply visible", async ({ page }) => {
    await page.goto("/");
    await expect(mainNav(page).getByRole("link", { name: "CONTACT" })).toBeVisible();
    await expect(menuButton(page)).toBeHidden();
  });
});
