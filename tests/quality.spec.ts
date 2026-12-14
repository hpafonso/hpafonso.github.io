import { test, expect, type Page } from "@playwright/test";
import { summarise } from "../scripts/quality-summary-lib.mjs";

/**
 * The test build has no results.json (CI adds it after the suite passes), so every
 * page test serves its own summary through page.route.
 */
const SHA = "259685b692b69f5a59ad58010479c7527ad6e34d";
const SUMMARY = {
  schema: 1,
  result: "pass",
  tests: 181,
  passed: 180,
  flaky: 1,
  failed: 0,
  skipped: 11,
  durationMs: 75_400,
  startedAt: "2026-12-14T11:45:17.000Z",
  projects: ["desktop-chromium", "mobile-chromium"],
  commit: { sha: SHA, url: `https://github.com/hpafonso/hpafonso.github.io/commit/${SHA}` },
  run: { id: "49278704302", number: "57", url: "https://github.com/hpafonso/hpafonso.github.io/actions/runs/49278704302" },
  // Deliberately out of display order, with one spec the page has no name for.
  suites: [
    { file: "design-system.spec.ts", tests: 8, passed: 8, flaky: 0, failed: 0, skipped: 0 },
    { file: "contact.spec.ts", tests: 39, passed: 39, flaky: 0, failed: 0, skipped: 1 },
    { file: "home.spec.ts", tests: 25, passed: 24, flaky: 1, failed: 0, skipped: 1 },
    { file: "zz-extra.spec.ts", tests: 2, passed: 2, flaky: 0, failed: 0, skipped: 0 },
    { file: "navigation.spec.ts", tests: 47, passed: 47, flaky: 0, failed: 0, skipped: 1 },
    { file: "resume.spec.ts", tests: 26, passed: 26, flaky: 0, failed: 0, skipped: 2 },
    { file: "projects.spec.ts", tests: 34, passed: 34, flaky: 0, failed: 0, skipped: 6 },
  ],
};

async function serveResults(page: Page, body: unknown, status = 200) {
  await page.route("**/quality/results.json", (route) =>
    route.fulfill({
      status,
      contentType: "application/json",
      body: typeof body === "string" ? body : JSON.stringify(body),
    }),
  );
}

const tile = (page: Page, label: string) => page.locator(`[data-tile="${label}"]`);
const table = (page: Page) => page.getByRole("table", { name: "Playwright suites in the latest run" });
const reportButton = (page: Page) => page.getByRole("link", { name: "OPEN FULL REPORT" });
const ghost = (page: Page) => page.locator("main img.sprite");

test.describe("Quality Log · latest run", () => {
  test.beforeEach(async ({ page }) => {
    await serveResults(page, SUMMARY);
    await page.goto("/quality/");
  });

  test("shows the heading and intro", async ({ page }) => {
    await expect(page.getByText("SAVE DATA", { exact: true })).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Quality log");
    await expect(
      page.getByText("Every push runs this site's Playwright suite in GitHub Actions. It only deploys if everything passes."),
    ).toBeVisible();
  });

  test("tiles show the result, test count, duration and run date", async ({ page }) => {
    await expect(tile(page, "RESULT")).toContainText("ALL GREEN");
    await expect(tile(page, "TESTS")).toContainText("181");
    await expect(tile(page, "DURATION")).toContainText("1M 15S");
    await expect(tile(page, "LAST RUN")).toContainText("14 DEC");
    await expect(tile(page, "LAST RUN")).toContainText("2026 · 11:45 UTC");
    await expect(page.locator("[aria-busy]")).toHaveAttribute("aria-busy", "false");
  });

  test("suite table is a real table, in display order, with PASS chips", async ({ page, isMobile }) => {
    // At phone width the spec file moves under the suite name, so its column is hidden.
    const headers = isMobile ? ["SUITE", "TESTS", "STATUS"] : ["SUITE", "SPEC FILE", "TESTS", "STATUS"];
    await expect(table(page).getByRole("columnheader")).toHaveText(headers);
    const rows = table(page).locator("tbody tr");
    const names = [
      "Home page",
      "Navigation",
      "Resume level select",
      "Projects & case studies",
      "Contact page",
      "Design system",
      "zz-extra",
    ];
    await expect(rows).toHaveCount(names.length);
    for (const [i, name] of names.entries()) {
      await expect(rows.nth(i).getByRole("rowheader")).toHaveAccessibleName(name);
    }
    const cells = (file: string, tests: string) => (isMobile ? [tests, "PASS"] : [file, tests, "PASS"]);
    await expect(rows.nth(0).getByRole("cell")).toHaveText(cells("home.spec.ts", "25"));
    await expect(rows.nth(3).getByRole("cell")).toHaveText(cells("projects.spec.ts", "34"));
    await expect(rows.locator(".chip")).toHaveText(Array(names.length).fill("PASS"));
    await expect(rows.locator(".chip").first()).toHaveCSS("background-color", "rgb(124, 242, 154)");
  });

  test("note links the GitHub Actions run and the commit", async ({ page }) => {
    await expect(page.getByText("11 checks only apply to one width")).toBeVisible();
    const run = page.getByRole("link", { name: /GitHub Actions run #57/ });
    await expect(run).toHaveAttribute("href", SUMMARY.run.url);
    await expect(run).toHaveAttribute("target", "_blank");
    const commit = page.getByRole("link", { name: /^259685b/ });
    await expect(commit).toHaveAttribute("href", SUMMARY.commit.url);
    await expect(commit).toHaveAttribute("rel", "noopener noreferrer");
  });

  test("happy ghost unlocks the deploy and the report button opens the full report", async ({ page }) => {
    await expect(ghost(page)).toHaveAttribute("src", "/ghost-happy.png");
    await expect(page.getByText("All green! Deploy unlocked.")).toBeVisible();
    await expect(reportButton(page)).toHaveAttribute("href", "/report/");
    const box = await reportButton(page).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  });
});

test.describe("Quality Log · other states", () => {
  for (const [label, status, body] of [
    ["the file is missing", 404, "Not found"],
    ["the file is not JSON", 200, "<html>oops</html>"],
    ["the file has the wrong shape", 200, { schema: 2, hello: "world" }],
  ] as const) {
    test(`shows NO DATA when ${label}`, async ({ page }) => {
      await serveResults(page, body, status);
      await page.goto("/quality/");
      await expect(tile(page, "RESULT")).toContainText("NO DATA");
      for (const name of ["TESTS", "DURATION", "LAST RUN"]) {
        await expect(tile(page, name)).toContainText("—");
      }
      await expect(table(page)).toContainText("No test run is recorded in this build.");
      await expect(page.getByText("No save data yet.")).toBeVisible();
      await expect(ghost(page)).toHaveAttribute("src", "/ghost-curious.png");
      // No report is deployed without results, so there's nothing to link to.
      await expect(reportButton(page)).toHaveCount(0);
    });
  }

  test("shows a loading state until the results arrive", async ({ page }) => {
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route("**/quality/results.json", async (route) => {
      await held;
      await route.fulfill({ json: SUMMARY });
    });
    await page.goto("/quality/");
    await expect(page.locator("[aria-busy]")).toHaveAttribute("aria-busy", "true");
    await expect(page.getByText("Loading the latest run…")).toBeVisible();
    release();
    await expect(tile(page, "RESULT")).toContainText("ALL GREEN");
  });

  test("a failing run turns RED with FAIL chips and a locked deploy", async ({ page }) => {
    const failing = {
      ...SUMMARY,
      result: "fail",
      passed: 178,
      failed: 2,
      suites: SUMMARY.suites.map((s) => (s.file === "contact.spec.ts" ? { ...s, passed: 37, failed: 2 } : s)),
    };
    await serveResults(page, failing);
    await page.goto("/quality/");
    await expect(tile(page, "RESULT")).toContainText("RED");
    const contactRow = table(page).getByRole("row", { name: /Contact page/ });
    await expect(contactRow.locator(".chip")).toHaveText("FAIL");
    await expect(table(page).locator(".chip", { hasText: "FAIL" })).toHaveCount(1);
    await expect(page.getByText("Bugs found! Deploy locked.")).toBeVisible();
    await expect(ghost(page)).toHaveAttribute("src", "/ghost-mischievous.png");
  });
});

test.describe("Quality Log · phone width", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  test("tiles go two by two, the file moves under the suite name, nothing scrolls sideways", async ({ page }) => {
    await serveResults(page, SUMMARY);
    await page.goto("/quality/");
    const xs = await page.locator("[data-tile]").evaluateAll((els) =>
      els.map((el) => Math.round(el.getBoundingClientRect().x)),
    );
    expect(new Set(xs).size).toBe(2);
    await expect(table(page).getByRole("columnheader", { name: "SPEC FILE" })).toBeHidden();
    await expect(table(page).locator("tbody tr").first().getByRole("rowheader")).toContainText("home.spec.ts");
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
});

/** The CI script that turns Playwright's JSON report into results.json. No browser needed. */
test.describe("quality-summary script", () => {
  test.skip(({ isMobile }) => isMobile, "runs once, in Node");

  const t = (status: string) => ({ projectName: "desktop-chromium", status });
  const report = (statuses: string[][], errors: unknown[] = []) => ({
    config: { projects: [{ name: "desktop-chromium" }, { name: "mobile-chromium" }] },
    stats: { startTime: "2026-12-14T11:45:17.000Z", duration: 10284.6 },
    errors,
    suites: statuses.map((list, i) => ({
      file: `s${i}.spec.ts`,
      specs: [],
      // Nested describe blocks, as Playwright writes them.
      suites: [{ specs: list.map((status) => ({ tests: [t(status)] })), suites: [] }],
    })),
  });

  test("counts runs per spec file and ignores skipped ones", () => {
    const summary = summarise(report([["expected", "expected", "skipped"], ["flaky", "expected"]]), {
      GITHUB_SHA: "abc123",
      GITHUB_REPOSITORY: "hpafonso/hpafonso.github.io",
      GITHUB_SERVER_URL: "https://github.com",
      GITHUB_RUN_ID: "99",
      GITHUB_RUN_NUMBER: "7",
    });
    expect(summary).toEqual({
      schema: 1,
      result: "pass",
      tests: 4,
      passed: 3,
      flaky: 1,
      failed: 0,
      skipped: 1,
      durationMs: 10285,
      startedAt: "2026-12-14T11:45:17.000Z",
      projects: ["desktop-chromium", "mobile-chromium"],
      commit: { sha: "abc123", url: "https://github.com/hpafonso/hpafonso.github.io/commit/abc123" },
      run: { id: "99", number: "7", url: "https://github.com/hpafonso/hpafonso.github.io/actions/runs/99" },
      suites: [
        { file: "s0.spec.ts", tests: 2, passed: 2, flaky: 0, failed: 0, skipped: 1 },
        { file: "s1.spec.ts", tests: 2, passed: 1, flaky: 1, failed: 0, skipped: 0 },
      ],
    });
  });

  test("a failed test or a global error makes the result fail", () => {
    expect(summarise(report([["expected", "unexpected"]])).result).toBe("fail");
    expect(summarise(report([["expected"]], [{ message: "boom" }])).result).toBe("fail");
  });

  test("without CI details there is no run link", () => {
    const summary = summarise(report([["expected"]]), { LOCAL_SHA: "def456" });
    expect(summary.run).toBeNull();
    expect(summary.commit?.sha).toBe("def456");
  });
});
