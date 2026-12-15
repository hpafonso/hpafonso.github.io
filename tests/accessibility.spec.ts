import { test, expect, type Page } from "@playwright/test";
import AxeBuilder from "@axe-core/playwright";
import { openMenu } from "./menu";
import { ALL_ROUTES } from "./routes";

/** WCAG 2.2 A + AA, plus axe's best practices. */
const TAGS = ["wcag2a", "wcag2aa", "wcag21a", "wcag21aa", "wcag22a", "wcag22aa", "best-practice"];

async function expectNoViolations(page: Page) {
  const { violations } = await new AxeBuilder({ page }).withTags(TAGS).analyze();
  const summary = violations.map(
    (v) => `${v.id} (${v.impact}): ${v.nodes.map((n) => n.target.join(" ")).join(", ")}`,
  );
  expect(summary, "axe violations").toEqual([]);
}

const SUMMARY = {
  schema: 1,
  result: "pass",
  tests: 10,
  passed: 10,
  flaky: 0,
  failed: 0,
  skipped: 0,
  durationMs: 12_000,
  startedAt: "2026-12-14T11:45:17.000Z",
  projects: ["desktop-chromium", "mobile-chromium"],
  commit: { sha: "259685b692b69f5a59ad58010479c7527ad6e34d", url: "https://github.com/hpafonso/hpafonso.github.io/commit/259685b" },
  run: { id: "1", number: "1", url: "https://github.com/hpafonso/hpafonso.github.io/actions/runs/1" },
  suites: [{ file: "home.spec.ts", tests: 10, passed: 10, flaky: 0, failed: 0, skipped: 0 }],
};

test.describe("Accessibility (axe, WCAG 2.2 AA)", () => {
  for (const route of ALL_ROUTES) {
    test(`${route.path} has no violations`, async ({ page }) => {
      if (route.path.endsWith("/quality/")) {
        await page.route("**/quality/results.json", (r) => r.fulfill({ json: SUMMARY }));
      }
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");
      await expectNoViolations(page);
    });
  }

  test("the open phone menu has no violations", async ({ page, isMobile }) => {
    test.skip(!isMobile, "phone-width menu");
    await page.goto("/pt/");
    await openMenu(page);
    await expectNoViolations(page);
  });

  test("the 404 page has no violations", async ({ page }) => {
    await page.goto("/no-such-level/");
    await expectNoViolations(page);
  });

  test("the Portuguese contact form with errors shown has no violations", async ({ page }) => {
    await page.goto("/pt/contact/");
    await page.getByRole("button", { name: "ENVIAR" }).click();
    await expect(page.getByText("Indique o seu nome.")).toBeVisible();
    await expectNoViolations(page);
  });

  test("contact form with errors shown has no violations", async ({ page }) => {
    await page.goto("/contact/");
    await page.getByRole("button", { name: "SEND MESSAGE" }).click();
    await expect(page.getByText("Please enter your name.")).toBeVisible();
    await expectNoViolations(page);
  });

  test("contact form after a failed send has no violations", async ({ page }) => {
    await page.route("https://formspree.io/f/**", (r) => r.abort());
    await page.goto("/contact/");
    await page.getByLabel("YOUR NAME").fill("Jane Doe");
    await page.getByLabel("YOUR EMAIL").fill("jane@company.com");
    await page.getByLabel("MESSAGE", { exact: true }).fill("Hello, this is a test message.");
    await page.getByRole("button", { name: "SEND MESSAGE" }).click();
    await expect(page.getByText("MESSAGE NOT SENT.")).toBeVisible();
    await expectNoViolations(page);
  });

  test("Quality Log without results has no violations", async ({ page }) => {
    await page.route("**/quality/results.json", (r) => r.fulfill({ status: 404, body: "" }));
    await page.goto("/quality/");
    await expect(page.getByText("No save data yet.")).toBeVisible();
    await expectNoViolations(page);
  });

  test("every resume level's dialog has no violations", async ({ page }) => {
    await page.goto("/resume/");
    for (const name of [/^LV 01/, /^LV \?\?/]) {
      await page.getByRole("button", { name }).click();
      await expectNoViolations(page);
    }
  });
});

test.describe("Keyboard and touch", () => {
  for (const route of ALL_ROUTES) {
    test(`${route.path}: every control is reachable by Tab, shows a focus ring, and is big enough to tap`, async ({
      page,
    }) => {
      if (route.path.endsWith("/quality/")) {
        await page.route("**/quality/results.json", (r) => r.fulfill({ json: SUMMARY }));
      }
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");

      // Tab through the page, recording each focused element until focus wraps or leaves the page.
      const seen = new Set<string>();
      for (let i = 0; i < 80; i++) {
        await page.keyboard.press("Tab");
        const info = await page.evaluate(() => {
          const el = document.activeElement as HTMLElement | null;
          if (!el || el === document.body) return null;
          const style = getComputedStyle(el);
          // Stretched links draw their focus ring on the card around them.
          const ringOn = el.classList.contains("stretched-link") ? (el.closest(".card") as HTMLElement) : el;
          const ring = getComputedStyle(ringOn);
          const box = ringOn.getBoundingClientRect();
          // Links inside a sentence are exempt from the target-size rule (WCAG 2.5.8).
          const inline = style.display === "inline" && !!el.closest("p");
          return {
            key: `${el.tagName}|${el.getAttribute("href") ?? ""}|${el.id}|${el.textContent?.trim().slice(0, 40)}`,
            outline: ring.outlineStyle !== "none" && parseFloat(ring.outlineWidth) >= 2,
            height: box.height,
            width: box.width,
            inline,
            visible: box.width > 0 && box.height > 0,
          };
        });
        if (!info || seen.has(info.key)) break;
        seen.add(info.key);
        // Phones: open the menu from the keyboard, so its links are part of the walk.
        if (info.key.includes("|menu-button|")) await page.keyboard.press("Enter");
        // The skip link appears only while focused.
        expect.soft(info.visible, `${info.key} is visible when focused`).toBe(true);
        expect.soft(info.outline, `${info.key} shows a focus ring`).toBe(true);
        if (!info.inline) {
          expect.soft(info.height, `${info.key} is at least 44px tall`).toBeGreaterThanOrEqual(44);
          expect.soft(info.width, `${info.key} is at least 44px wide`).toBeGreaterThanOrEqual(44);
        }
      }
      // Skip link + logo + 2 languages + 5 nav links, at least.
      expect(seen.size).toBeGreaterThanOrEqual(9);
    });
  }

  test("the skip link jumps to the main content", async ({ page }) => {
    await page.goto("/resume/");
    await page.keyboard.press("Tab");
    const skip = page.getByRole("link", { name: "SKIP TO CONTENT" });
    await expect(skip).toBeFocused();
    await expect(skip).toBeInViewport();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL(/#main$/);
  });
});

test.describe("Responsive: 320px wide", () => {
  test.use({ viewport: { width: 320, height: 640 } });
  test.skip(({ isMobile }) => isMobile, "one run is enough");

  for (const route of ["/quality/", "/pt/quality/"]) {
    test(`${route} with results doesn't scroll sideways`, async ({ page }) => {
      await page.route("**/quality/results.json", (r) => r.fulfill({ json: SUMMARY }));
      await page.goto(route);
      await expect(page.locator("[aria-busy]")).toHaveAttribute("aria-busy", "false");
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });
  }

  for (const route of [...ALL_ROUTES.map((r) => r.path), "/no-such-level/", "/pt/no-such-level/"]) {
    test(`${route} doesn't scroll sideways`, async ({ page }) => {
      await page.goto(route);
      await page.waitForLoadState("networkidle");
      const overflow = await page.evaluate(() => {
        const width = document.documentElement.clientWidth;
        return [...document.querySelectorAll("body *")]
          .filter((el) => {
            const r = el.getBoundingClientRect();
            return r.width > 0 && r.right > width + 1 && !el.closest(".sr-only, .skip-link");
          })
          .map((el) => `${el.tagName.toLowerCase()}.${el.className}`.slice(0, 80))
          .slice(0, 5);
      });
      expect(overflow).toEqual([]);
      expect(await page.evaluate(() => document.documentElement.scrollWidth)).toBeLessThanOrEqual(320);
    });
  }
});
