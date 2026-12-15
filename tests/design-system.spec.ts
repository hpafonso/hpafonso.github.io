import { test, expect } from "@playwright/test";

test.describe("Design system", () => {
  test("uses the Arcade Night tokens and fonts", async ({ page }) => {
    await page.goto("/");
    const body = page.locator("body");
    await expect(body).toHaveCSS("background-color", "rgb(44, 7, 52)");
    await expect(body).toHaveCSS("background-image", /radial-gradient/);

    await page.evaluate(() => document.fonts.ready);
    await expect(page.getByRole("heading", { level: 1 })).toHaveCSS(
      "font-family",
      /Press Start 2P/,
    );
    await expect(page.getByText(/^QA Analyst since 2020/)).toHaveCSS("font-family", /Inter/);
    expect(await page.evaluate(() => document.fonts.check('12px "Press Start 2P"'))).toBe(true);

    const panel = page.locator(".panel").first();
    await expect(panel).toHaveCSS("border-top-width", "4px");
    await expect(panel).toHaveCSS("box-shadow", "rgb(18, 2, 26) 8px 8px 0px 0px");
    await expect(panel).toHaveCSS("border-radius", "0px");
  });

  test("sprites scale by whole numbers with pixelated rendering", async ({ page, isMobile }) => {
    await page.goto("/");
    // The mischievous ghost in the mascot tip, at the normal 3x page size.
    const sprite = page.getByRole("region", { name: "Tip" }).locator("img.sprite");
    await expect(sprite).toHaveCSS("image-rendering", "pixelated");
    await expect(sprite).toHaveJSProperty("complete", true);

    const { natural, rendered, scale } = await sprite.evaluate((img: HTMLImageElement) => ({
      natural: [img.naturalWidth, img.naturalHeight],
      rendered: [img.getBoundingClientRect().width, img.getBoundingClientRect().height],
      scale: Number(img.dataset.scale),
    }));
    expect(Number.isInteger(scale)).toBe(true);
    expect(rendered[0] / natural[0]).toBe(isMobile ? 2 : scale);
    expect(rendered[1] / natural[1]).toBe(isMobile ? 2 : scale);
    expect(rendered).toEqual(isMobile ? [96, 108] : [144, 162]);
  });

  test("bob and blink animate with steps()", async ({ page }) => {
    await page.goto("/");
    const bob = page.locator(".bob").first();
    await expect(bob).toHaveCSS("animation-name", "bob");
    await expect(bob).toHaveCSS("animation-timing-function", /steps\(2/);
    const blink = page.locator(".blink").first();
    await expect(blink).toHaveCSS("animation-name", "blink");
    await expect(blink).toHaveCSS("animation-timing-function", /steps\(1/);
  });

  test("prefers-reduced-motion turns the animations off", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.goto("/");
    await expect(page.locator(".bob").first()).toHaveCSS("animation-name", "none");
    await expect(page.locator(".blink").first()).toHaveCSS("animation-name", "none");
  });
});

test.describe("Phone layout", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  for (const path of ["/", "/projects/", "/projects/albergue/", "/no-such-level/", "/contact/", "/quality/"]) {
    test(`${path}: the ghost is 2x with its bubble beside it`, async ({ page }) => {
      await page.goto(path);
      // The last ghost on the page is the one with the tip.
      const ghost = (await page.locator("main .mascot").last().boundingBox())!;
      const bubble = (await page.locator("main .bubble").last().boundingBox())!;
      expect(ghost.height).toBe(108);
      expect(bubble.x).toBeGreaterThanOrEqual(ghost.x + ghost.width);
      expect(bubble.y).toBeLessThan(ghost.y + ghost.height);
    });
  }

  test("stacked buttons share one width", async ({ page }) => {
    for (const path of ["/pt/", "/pt/projects/albergue/", "/pt/no-such-level/"]) {
      await page.goto(path);
      const widths = await page.locator("main .btn").evaluateAll((els) => els.map((el) => Math.round(el.getBoundingClientRect().width)));
      expect(widths.length).toBeGreaterThan(1);
      expect(new Set(widths).size).toBe(1);
    }
  });
});
