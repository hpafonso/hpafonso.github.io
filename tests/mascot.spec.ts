import { test, expect, type Locator, type Page } from "@playwright/test";

const GREEN_RUN = {
  schema: 1,
  result: "pass",
  tests: 1,
  passed: 1,
  flaky: 0,
  failed: 0,
  skipped: 0,
  durationMs: 1000,
  startedAt: "2026-12-14T11:45:17.000Z",
  projects: ["desktop-chromium"],
  commit: null,
  run: null,
  suites: [{ file: "home.spec.ts", tests: 1, passed: 1, flaky: 0, failed: 0, skipped: 0 }],
};

const POSES = [
  { pose: "net", path: "/", layers: ["body", "flakes", "eyes", "net"] },
  { pose: "mischievous", path: "/resume/", layers: ["body", "flakes", "eyes", "handLeft", "handRight"] },
  { pose: "curious", path: "/projects/", layers: ["body", "flakes", "eyes", "handLeft", "handRight", "mark"] },
  { pose: "happy", path: "/quality/", layers: ["body", "flakes", "handLeft", "handRight"] },
];

const layer = (ghost: Locator, name: string) => ghost.locator(`[data-layer="${name}"]`);

async function openPose(page: Page, pose: string, path: string) {
  await page.route("**/quality/results.json", (route) => route.fulfill({ json: GREEN_RUN }));
  await page.goto(path);
  const ghost = page.locator(`.mascot[data-pose="${pose}"]`);
  await expect(ghost).toHaveCount(1);
  return ghost;
}

test.describe("Mascot animation", () => {
  for (const { pose, path, layers } of POSES) {
    test(`${pose}: the resting layers add up to the still sprite`, async ({ page }) => {
      const ghost = await openPose(page, pose, path);
      const names = await ghost
        .locator(".mascot__layer")
        .evaluateAll((els) => els.map((el) => (el as HTMLElement).dataset.layer));
      expect(names).toEqual(layers);

      const result = await ghost.evaluate(async (root: HTMLElement) => {
        const load = async (url: string) => createImageBitmap(await (await fetch(url)).blob());
        const still = await load(root.querySelector("img")!.src);
        const strip = await load(root.style.getPropertyValue("--strip").match(/"(.+)"/)![1]);
        const pad = Number(root.style.getPropertyValue("--pad"));
        const { width, height } = still;
        const pixels = (draw: (ctx: CanvasRenderingContext2D) => void) => {
          const canvas = Object.assign(document.createElement("canvas"), { width, height });
          const ctx = canvas.getContext("2d")!;
          draw(ctx);
          return ctx.getImageData(0, 0, width, height).data;
        };
        const expected = pixels((ctx) => ctx.drawImage(still, 0, 0));
        const actual = pixels((ctx) => {
          for (const el of root.querySelectorAll<HTMLElement>(".mascot__layer")) {
            const cell = Number(el.style.getPropertyValue("--cell"));
            ctx.drawImage(strip, -cell * (width + 2 * pad) - pad, 0);
          }
        });
        return {
          stripWidth: strip.width,
          cellsWidth: Number(root.style.getPropertyValue("--cells")) * (width + 2 * pad),
          drawn: expected.some((value) => value > 0),
          wrong: expected.reduce((n, value, i) => n + (value === actual[i] ? 0 : 1), 0),
        };
      });
      expect(result.stripWidth).toBe(result.cellsWidth);
      expect(result.drawn).toBe(true);
      expect(result.wrong).toBe(0);
    });

    test(`${pose}: every animation is stepped and stays on the pixel grid`, async ({ page }) => {
      const ghost = await openPose(page, pose, path);
      const report = await ghost.evaluate((root: HTMLElement) => {
        const px = root.getBoundingClientRect().width / Number(root.style.getPropertyValue("--w"));
        const moving: string[] = [];
        const offGrid: string[] = [];
        for (const el of root.querySelectorAll<HTMLElement>(".mascot__layer")) {
          for (const animation of el.getAnimations()) {
            animation.pause();
            const { duration } = animation.effect!.getComputedTiming();
            const seen = new Set<string>();
            for (let i = 0; i < 100; i++) {
              animation.currentTime = (Number(duration) * i) / 100;
              const style = getComputedStyle(el);
              const { e: x, f: y } = new DOMMatrix(style.transform);
              seen.add(`${x},${y},${style.backgroundPositionX}`);
              for (const value of [x, y, parseFloat(style.backgroundPositionX)]) {
                if (Math.abs(value / px - Math.round(value / px)) > 0.001) {
                  offGrid.push(`${el.dataset.layer}: ${value}`);
                }
              }
            }
            animation.cancel();
            // A smooth animation would show far more states than these few poses.
            if (seen.size > 1 && seen.size <= 4) moving.push(el.dataset.layer!);
          }
        }
        return { px, moving: [...new Set(moving)], offGrid };
      });
      expect(Number.isInteger(report.px)).toBe(true);
      expect(report.offGrid).toEqual([]);
      expect(report.moving).toEqual(layers.filter((name) => name !== "body"));
    });
  }

  test("the hands move out of sync", async ({ page }) => {
    const ghost = await openPose(page, "curious", "/projects/");
    const duration = (name: string) =>
      layer(ghost, name).evaluate((el) => getComputedStyle(el).animationDuration);
    expect(await duration("handLeft")).not.toBe(await duration("handRight"));
  });

  test("hovering the ghost swings the net", async ({ page, isMobile }) => {
    test.skip(isMobile, "Phones have no hover; the net still swings on its own");
    const ghost = await openPose(page, "net", "/");
    const net = layer(ghost, "net");
    await expect(net).toHaveCSS("animation-name", "mascot-net-idle");
    const box = (await ghost.boundingBox())!;
    await page.mouse.move(box.x + box.width / 2, box.y + box.height / 2);
    await expect(net).toHaveCSS("animation-name", "mascot-net-swing");
    await page.mouse.move(0, 0);
    await expect(net).toHaveCSS("animation-name", "mascot-net-idle");
  });

  test("prefers-reduced-motion shows the still sprite instead of the layers", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    const ghost = await openPose(page, "net", "/");
    await expect(ghost.locator("img")).toHaveCSS("opacity", "1");
    await expect(ghost.locator(".mascot__layers")).toBeHidden();
    await expect(ghost).toHaveCSS("animation-name", "none");
  });

  test("the layers are hidden from screen readers, which get the alt text", async ({ page }) => {
    const ghost = await openPose(page, "net", "/");
    await expect(ghost.locator(".mascot__layers")).toHaveAttribute("aria-hidden", "true");
    await expect(ghost.getByRole("img", { name: "Hooded ghost mascot holding a bug net" })).toHaveCount(1);
  });
});
