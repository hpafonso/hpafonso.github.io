import { test, expect } from "@playwright/test";
import { openMenu } from "./menu";
import { ALL_ROUTES } from "./routes";

const SITE = "https://hpafonso.github.io";

test.describe("Page metadata", () => {
  test.skip(({ isMobile }) => isMobile, "metadata doesn't depend on the viewport");

  for (const route of ALL_ROUTES) {
    test(`${route.path} has a description, canonical URL and social card`, async ({ page }) => {
      await page.goto(route.path);
      const meta = (selector: string) => page.locator(selector).first();
      const title = await page.title();

      await expect(page.locator("html")).toHaveAttribute("lang", route.path.startsWith("/pt/") ? "pt-PT" : "en");
      const description = await meta('meta[name="description"]').getAttribute("content");
      expect(description!.length).toBeGreaterThan(50);
      expect(description!.length).toBeLessThanOrEqual(170);
      await expect(meta('link[rel="canonical"]')).toHaveAttribute("href", `${SITE}${route.path}`);

      await expect(meta('meta[property="og:title"]')).toHaveAttribute("content", title);
      await expect(meta('meta[property="og:description"]')).toHaveAttribute("content", description!);
      await expect(meta('meta[property="og:url"]')).toHaveAttribute("content", `${SITE}${route.path}`);
      await expect(meta('meta[property="og:type"]')).toHaveAttribute("content", "website");
      await expect(meta('meta[property="og:image"]')).toHaveAttribute("content", `${SITE}/og-image.png`);
      await expect(meta('meta[property="og:image:width"]')).toHaveAttribute("content", "1200");
      await expect(meta('meta[property="og:image:height"]')).toHaveAttribute("content", "630");
      await expect(meta('meta[property="og:image:alt"]')).toHaveAttribute("content", /.+/);
      await expect(meta('meta[name="twitter:card"]')).toHaveAttribute("content", "summary_large_image");
      await expect(meta('meta[name="twitter:image"]')).toHaveAttribute("content", `${SITE}/og-image.png`);
      await expect(meta('meta[name="theme-color"]')).toHaveAttribute("content", "#2C0734");
    });
  }

  test("every page has its own title and description", async ({ page }) => {
    const titles = new Set<string>();
    const descriptions = new Set<string>();
    for (const route of ALL_ROUTES) {
      await page.goto(route.path);
      titles.add(await page.title());
      descriptions.add((await page.locator('meta[name="description"]').getAttribute("content"))!);
    }
    // The home page and the case study are called the same in both languages.
    expect(titles.size).toBe(ALL_ROUTES.length - 2);
    expect(descriptions.size).toBe(ALL_ROUTES.length);
  });

  test("the social card image is a 1200×630 PNG", async ({ request }) => {
    const response = await request.get("/og-image.png");
    expect(response.status()).toBe(200);
    const png = await response.body();
    expect(png.subarray(1, 4).toString()).toBe("PNG");
    expect(png.readUInt32BE(16)).toBe(1200);
    expect(png.readUInt32BE(20)).toBe(630);
  });

  test("sitemap lists every page and robots.txt points to it", async ({ request }) => {
    const sitemap = await (await request.get("/sitemap.xml")).text();
    for (const route of ALL_ROUTES) expect(sitemap).toContain(`<loc>${SITE}${route.path}</loc>`);
    const robots = await (await request.get("/robots.txt")).text();
    expect(robots).toContain(`Sitemap: ${SITE}/sitemap.xml`);
    expect(robots).toContain("Disallow: /report/");
  });
});

test.describe("No placeholders", () => {
  test.skip(({ isMobile }) => isMobile, "content doesn't depend on the viewport");

  for (const path of [...ALL_ROUTES.map((r) => r.path), "/no-such-level/", "/pt/no-such-level/"]) {
    test(`${path} has no [bracketed placeholder]`, async ({ page }) => {
      await page.goto(path);
      const placeholders = () =>
        page.evaluate(() => {
          const text = [document.title, document.body.innerText];
          for (const el of document.querySelectorAll("[alt], [aria-label], [placeholder], meta[content]")) {
            for (const name of ["alt", "aria-label", "placeholder", "content"]) text.push(el.getAttribute(name) ?? "");
          }
          return text.flatMap((t) => t.match(/\[[^\]]+\]/g) ?? []);
        });

      await expect(page.getByRole("heading", { level: 1 })).toBeVisible();
      expect(await placeholders()).toEqual([]);

      // Each resume level shows its own text in the dialog.
      if (path.endsWith("/resume/")) {
        for (const name of [/^(LV|NÍVEL) 01/, /^(LV|NÍVEL) 02/, /^(LV|NÍVEL) \?\?/]) {
          const level = page.getByRole("button", { name });
          await level.click();
          await expect(level).toHaveAttribute("aria-pressed", "true");
          expect(await placeholders()).toEqual([]);
        }
      }
    });
  }
});

test.describe("Name", () => {
  test.skip(({ isMobile }) => isMobile, "content doesn't depend on the viewport");

  for (const path of [...ALL_ROUTES.map((r) => r.path), "/no-such-level/", "/pt/no-such-level/"]) {
    test(`${path} says Afonso, never Rui`, async ({ page }) => {
      await page.goto(path);
      await page.waitForLoadState("networkidle");
      // Whole document: text, alt text, labels, placeholders and metadata.
      const html = await page.evaluate(() => document.documentElement.outerHTML);
      expect(html).toContain("AFONSO RODRIGUES");
      // The LinkedIn address is the one thing that can't change ("/in/rui-afonso-…").
      expect(html.replaceAll("/in/rui-afonso-rodrigues", "").match(/.{0,30}\brui\b.{0,30}/gi) ?? []).toEqual([]);
    });
  }
});

test.describe("404 page", () => {
  test("an unknown path answers 404 with a way back", async ({ page }) => {
    const response = await page.goto("/no-such-level/");
    expect(response!.status()).toBe(404);
    await expect(page).toHaveTitle("Page not found · Afonso Rodrigues");
    await expect(page.locator('meta[name="robots"]')).toHaveCount(1);
    await expect(page.locator('meta[name="robots"]')).toHaveAttribute("content", /noindex/);
    await expect(page.getByText("ERROR 404")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Level not found");
    await openMenu(page);
    await expect(page.getByRole("navigation", { name: "Main" })).toBeVisible();
    await page.keyboard.press("Escape");
    await expect(page.getByText("Nothing to catch here.")).toBeVisible();
    await expect(page.locator("main img.sprite")).toHaveAttribute("src", "/ghost-curious.png");

    await page.getByRole("link", { name: "BACK TO START" }).click();
    await expect(page).toHaveURL("/");
  });

  test("VIEW PROJECTS leads to the projects page", async ({ page }) => {
    await page.goto("/no-such-level/");
    await page.getByRole("link", { name: "VIEW PROJECTS" }).click();
    await expect(page).toHaveURL("/projects/");
  });
});
