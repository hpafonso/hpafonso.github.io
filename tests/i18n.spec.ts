import { test, expect, type Page } from "@playwright/test";
import { openMenu } from "./menu";
import { PT_ROUTES, ROUTES } from "./routes";

const SITE = "https://hpafonso.github.io";

const nav = (page: Page) => page.getByRole("navigation", { name: /^(Main|Principal)$/ });
const languages = (page: Page) => page.getByRole("navigation", { name: /^(Language|Idioma)$/ });
const english = (page: Page) => languages(page).getByRole("link", { name: "EN English" });
const portuguese = (page: Page) => languages(page).getByRole("link", { name: "PT Português" });

const SUMMARY = {
  schema: 1,
  result: "pass",
  tests: 20,
  passed: 20,
  flaky: 0,
  failed: 0,
  skipped: 3,
  durationMs: 75_400,
  startedAt: "2026-02-14T11:45:17.000Z",
  projects: ["desktop-chromium", "mobile-chromium"],
  commit: { sha: "259685b692b69f5a59ad58010479c7527ad6e34d", url: "https://github.com/hpafonso/hpafonso.github.io/commit/259685b" },
  run: { id: "1", number: "57", url: "https://github.com/hpafonso/hpafonso.github.io/actions/runs/1" },
  suites: [{ file: "home.spec.ts", tests: 20, passed: 20, flaky: 0, failed: 0, skipped: 3 }],
};

test.describe("Language switch", () => {
  for (const [i, route] of ROUTES.entries()) {
    const pt = PT_ROUTES[i];
    test(`${route.path} ⇄ ${pt.path}`, async ({ page }) => {
      await page.goto(route.path);
      await expect(english(page)).toHaveAttribute("aria-current", "true");
      await expect(portuguese(page)).not.toHaveAttribute("aria-current");

      await portuguese(page).click();
      await expect(page).toHaveURL(pt.path);
      await expect(page).toHaveTitle(pt.title);
      await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
      await expect(portuguese(page)).toHaveAttribute("aria-current", "true");
      await openMenu(page);
      await expect(nav(page).locator('[aria-current="page"]')).toHaveAccessibleName(pt.activeNav);

      await english(page).click();
      await expect(page).toHaveURL(route.path);
      await expect(page.locator("html")).toHaveAttribute("lang", "en");
    });
  }

  test("sits on the same row as the logo", async ({ page }) => {
    await page.goto("/pt/");
    const brand = (await page.getByRole("link", { name: "Afonso Rodrigues, QA Analyst: início" }).boundingBox())!;
    const box = (await languages(page).boundingBox())!;
    expect(box.x).toBeGreaterThan(brand.x + brand.width);
    expect(box.y).toBeLessThan(brand.y + brand.height);
  });

  test("still fits beside the logo on a 375px phone", async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 700 });
    await page.goto("/pt/");
    await page.evaluate(() => document.fonts.ready);
    const brand = (await page.getByRole("link", { name: "Afonso Rodrigues, QA Analyst: início" }).boundingBox())!;
    const box = (await languages(page).boundingBox())!;
    expect(box.y).toBeLessThan(brand.y + brand.height);
    expect(box.x + box.width).toBeLessThanOrEqual(375);
  });

  test("works with the keyboard", async ({ page }) => {
    await page.goto("/contact/");
    await portuguese(page).focus();
    await page.keyboard.press("Enter");
    await expect(page).toHaveURL("/pt/contact/");
  });
});

test.describe("Portuguese pages", () => {
  for (const route of PT_ROUTES) {
    test(`${route.path} keeps its links in Portuguese and logs no errors`, async ({ page }) => {
      const errors: string[] = [];
      page.on("console", (msg) => msg.type() === "error" && errors.push(msg.text()));
      page.on("pageerror", (err) => errors.push(err.message));
      await page.route("**/quality/results.json", (r) => r.fulfill({ json: SUMMARY }));
      await page.goto(route.path);
      await page.waitForLoadState("networkidle");

      const hrefs = await page
        .locator('a[href^="/"]:not([download])')
        .evaluateAll((links) => links.map((a) => a.getAttribute("href")!));
      // Only the EN link and the Playwright report (English only) leave /pt/.
      const leaving = hrefs.filter((h) => !h.startsWith("/pt/") && h !== "/report/");
      expect(leaving).toEqual([route.path.replace("/pt/", "/")]);
      expect(errors).toEqual([]);
    });
  }

  test("home", async ({ page }) => {
    await page.goto("/pt/");
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Sou o Afonso.Encontro bugsantes dos utilizadores.");
    await page.getByRole("main").getByRole("link", { name: "COMEÇAR" }).click();
    await expect(page).toHaveURL("/pt/projects/");
    await page.getByRole("link", { name: "Albergue das Veigas", exact: true }).click();
    await expect(page).toHaveURL("/pt/projects/albergue/");
  });

  test("resume levels update the dialog and never name the retailer", async ({ page }) => {
    await page.goto("/pt/resume/");
    const dialog = page.getByRole("region", { name: "Detalhes do nível" });
    for (const [name, title] of [
      [/^NÍVEL 01/, "QAValue — QA Analyst"],
      [/^NÍVEL \?\?/, "??? — Próximo nível"],
      [/^NÍVEL 02/, "Noesis — QA Consultant · cliente MC Digital"],
    ] as const) {
      await page.getByRole("button", { name }).click();
      await expect(dialog.locator("p").first()).toHaveText(title);
      await expect(page.getByRole("main")).not.toContainText("Worten");
    }
    // The CV only exists in English, so the button says so.
    const cv = page.getByRole("link", { name: "DESCARREGAR CV (PDF, EM INGLÊS)" });
    await expect(cv).toHaveAttribute("href", "/cv-afonso-rodrigues.pdf");
    await expect(cv).toHaveAttribute("hreflang", "en");
  });

  test("Quality Log loads the same results", async ({ page }) => {
    await page.route("**/quality/results.json", (r) => r.fulfill({ json: SUMMARY }));
    await page.goto("/pt/quality/");
    await expect(page.locator('[data-tile="RESULT"]')).toContainText("TUDO VERDE");
    await expect(page.locator('[data-tile="LAST RUN"]')).toContainText("14 FEV");
    const row = page.getByRole("table").locator("tbody tr");
    await expect(row.getByRole("rowheader")).toHaveAccessibleName("Página inicial");
    await expect(row.locator(".chip")).toHaveText("PASSOU");
    await expect(page.getByText(/Dados da execução #57 do GitHub Actions/)).toBeVisible();
    await expect(page.getByRole("link", { name: "ABRIR RELATÓRIO COMPLETO" })).toHaveAttribute("href", "/report/");
  });

  test("contact form validates, sends and reports failures in Portuguese", async ({ page }) => {
    let fail = true;
    await page.route("https://formspree.io/f/**", (r) => (fail ? r.abort() : r.fulfill({ json: { ok: true } })));
    await page.goto("/pt/contact/");
    const send = page.getByRole("button", { name: "ENVIAR" });
    await send.click();
    await expect(page.getByText("Indique o seu nome.")).toBeVisible();
    await expect(page.getByText("Indique o seu email.")).toBeVisible();
    await expect(page.getByText("Escreva uma mensagem.")).toBeVisible();
    await expect(page.getByLabel("NOME", { exact: true })).toBeFocused();

    await page.getByLabel("NOME", { exact: true }).fill("Maria Silva");
    await page.getByLabel("EMAIL", { exact: true }).fill("maria@empresa.pt");
    await page.getByLabel("MENSAGEM", { exact: true }).fill("Olá Afonso, temos uma vaga de QA.");
    await send.click();
    await expect(page.getByRole("alert").filter({ hasText: "A MENSAGEM NÃO FOI ENVIADA." })).toContainText(
      "escreva-me para ruiafonsor@outlook.com.",
    );
    fail = false;
    await send.click();
    await expect(page.getByText("MENSAGEM ENVIADA ✓")).toBeVisible();
  });

  test("an unknown /pt/ path shows the 404 in Portuguese", async ({ page }) => {
    const response = await page.goto("/pt/no-such-level/");
    expect(response!.status()).toBe(404);
    await expect(page.getByRole("heading", { level: 1 })).toHaveText("Nível não encontrado");
    await expect(page).toHaveTitle("Página não encontrada · Afonso Rodrigues");
    await expect(page.locator("html")).toHaveAttribute("lang", "pt-PT");
    await openMenu(page);
    await expect(nav(page).getByRole("link")).toHaveCount(5);
    await expect(nav(page).locator("[aria-current]")).toHaveCount(0);
    await page.keyboard.press("Escape");
    await expect(english(page)).toHaveAttribute("href", "/");
    await page.getByRole("link", { name: "VOLTAR AO INÍCIO" }).click();
    await expect(page).toHaveURL("/pt/");
  });
});

test.describe("Search engines", () => {
  test.skip(({ isMobile }) => isMobile, "metadata doesn't depend on the viewport");

  for (const [i, { path }] of ROUTES.entries()) {
    test(`${path} and its translation point to each other`, async ({ page }) => {
      for (const url of [path, PT_ROUTES[i].path]) {
        await page.goto(url);
        const href = (lang: string) => page.locator(`link[rel="alternate"][hreflang="${lang}"]`);
        await expect(href("en")).toHaveAttribute("href", `${SITE}${path}`);
        await expect(href("pt-PT")).toHaveAttribute("href", `${SITE}${PT_ROUTES[i].path}`);
        await expect(href("x-default")).toHaveAttribute("href", `${SITE}${path}`);
        await expect(page.locator('meta[property="og:locale"]')).toHaveAttribute(
          "content",
          url === path ? "en_GB" : "pt_PT",
        );
      }
    });
  }
});
