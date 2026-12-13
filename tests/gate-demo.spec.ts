import { test, expect } from "@playwright/test";

// DELIBERATELY FAILING TEST — demo for #2 only.
// Proves a red suite blocks the deploy. Reverted in the next commit.
test("CI gate demo: this test fails on purpose", async ({ page }) => {
  await page.goto("/");
  await expect(page.getByRole("heading", { level: 1 })).toHaveText("This text is not on the page");
});
