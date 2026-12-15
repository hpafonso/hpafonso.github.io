import { test, expect, type Page } from "@playwright/test";

const EMAIL = "ruiafonsor@outlook.com";
const LINKEDIN = "https://www.linkedin.com/in/rui-afonso-rodrigues-0a0225168/";

const form = (page: Page) => page.getByRole("form", { name: "SEND A MESSAGE" });
const nameField = (page: Page) => page.getByLabel("YOUR NAME");
const emailField = (page: Page) => page.getByLabel("YOUR EMAIL");
const messageField = (page: Page) => page.getByLabel("MESSAGE", { exact: true });
const send = (page: Page) => page.getByRole("button", { name: "SEND MESSAGE" });
const countdown = (page: Page) => page.getByTestId("countdown");

async function fillValid(page: Page) {
  await nameField(page).fill("Jane Doe");
  await emailField(page).fill("jane@company.com");
  await messageField(page).fill("Hi Afonso, we have a QA Analyst role you might like.");
}

test.describe("Contact page", () => {
  test("shows the CONTINUE? heading and the pitch", async ({ page }) => {
    await page.goto("/contact/");
    await expect(page.getByText("GAME OVER? NOT YET.")).toBeVisible();
    await expect(page.getByRole("heading", { level: 1 })).toHaveText(/^CONTINUE\? \d$/);
    await expect(
      page.getByText("Looking for a QA Analyst who also understands how products get built? Let's talk."),
    ).toBeVisible();
  });

  test("link rows point to email, LinkedIn, GitHub and the CV", async ({ page }) => {
    await page.goto("/contact/");
    const email = page.getByRole("link", { name: `EMAIL ${EMAIL}`, exact: true });
    await expect(email).toHaveAttribute("href", `mailto:${EMAIL}`);
    await expect(email).toContainText(EMAIL);

    const linkedin = page.getByRole("link", { name: "LINKEDIN Afonso Rodrigues (opens in a new tab)", exact: true });
    await expect(linkedin).toHaveAttribute("href", LINKEDIN);
    await expect(linkedin).toHaveAttribute("target", "_blank");
    await expect(linkedin).toHaveAttribute("rel", "noopener noreferrer");

    const github = page.getByRole("link", { name: "GITHUB hpafonso (opens in a new tab)", exact: true });
    await expect(github).toHaveAttribute("href", "https://github.com/hpafonso");
    await expect(github).toHaveAttribute("target", "_blank");
    await expect(github).toHaveAttribute("rel", "noopener noreferrer");

    const cv = page.getByRole("link", { name: "CV Download PDF", exact: true });
    await expect(cv).toHaveAttribute("href", "/cv-afonso-rodrigues.pdf");
    await expect(cv).toHaveAttribute("download", "");

    for (const link of [email, linkedin, github, cv]) {
      const box = await link.boundingBox();
      expect(box!.height).toBeGreaterThanOrEqual(44);
    }
  });

  test("curious ghost says it'll float the message to Afonso", async ({ page }) => {
    await page.goto("/contact/");
    const aside = page.getByRole("complementary", { name: "Other ways to reach me" });
    await expect(aside.locator("img.sprite")).toHaveAttribute("src", "/ghost-curious.png");
    await expect(aside.locator("img.sprite")).toHaveAttribute("alt", "");
    await expect(aside.getByText("I'll float your message straight to Afonso's inbox.")).toBeVisible();
  });
});

test.describe("Contact countdown", () => {
  /** Opens the page with the fake clock frozen, so every tick is driven by the test. */
  async function openPaused(page: Page) {
    const start = new Date("2026-12-14T10:00:00Z").getTime();
    await page.clock.install({ time: start });
    await page.clock.pauseAt(start + 1);
    await page.goto("/contact/");
    // The blink class appears once the countdown has started.
    await expect(countdown(page)).toHaveClass(/blink/);
  }

  test("ticks down once a second and loops from 0 back to 9", async ({ page }) => {
    await openPaused(page);
    await expect(countdown(page)).toHaveText("9");
    for (const expected of ["8", "7", "6", "5", "4", "3", "2", "1", "0", "9", "8"]) {
      await page.clock.runFor(1000);
      await expect(countdown(page)).toHaveText(expected);
    }
  });

  test("doesn't tick before a full second has passed", async ({ page }) => {
    await openPaused(page);
    await page.clock.runFor(900);
    await expect(countdown(page)).toHaveText("9");
  });

  test("digit blinks in sync: the 1s steps(1) blink restarts on every tick", async ({ page }) => {
    await openPaused(page);
    const digit = countdown(page);
    await expect(digit).toHaveCSS("animation-name", "blink");
    await expect(digit).toHaveCSS("animation-duration", "1s");
    await expect(digit).toHaveCSS("animation-timing-function", "steps(1)");

    await digit.evaluate((el) => el.setAttribute("data-old", ""));
    await page.clock.runFor(1000);
    await expect(digit).toHaveText("8");
    // A fresh element means a fresh animation, started on the tick.
    await expect(digit).not.toHaveAttribute("data-old");
  });

  test("is hidden from screen readers", async ({ page }) => {
    await page.goto("/contact/");
    await expect(countdown(page)).toHaveAttribute("aria-hidden", "true");
    await expect(page.getByRole("heading", { level: 1 })).toHaveAccessibleName("CONTINUE?");
  });

  test("shows a static 9 under reduced motion", async ({ page }) => {
    await page.emulateMedia({ reducedMotion: "reduce" });
    await page.clock.install({ time: new Date("2026-12-14T10:00:00Z") });
    await page.goto("/contact/");
    await page.waitForLoadState("networkidle");
    await page.clock.runFor(5000);
    await expect(countdown(page)).toHaveText("9");
    await expect(countdown(page)).not.toHaveClass(/blink/);
    await expect(countdown(page)).toHaveCSS("animation-name", "none");
  });
});

test.describe("Contact form validation", () => {
  test.beforeEach(async ({ page }) => {
    await page.goto("/contact/");
  });

  test("has labelled fields and a real submit button", async ({ page }) => {
    await expect(form(page)).toBeVisible();
    await expect(nameField(page)).toHaveAttribute("placeholder", "Jane Doe");
    await expect(emailField(page)).toHaveAttribute("type", "email");
    await expect(messageField(page)).toHaveAttribute("placeholder", "Hi Afonso, …");
    await expect(send(page)).toHaveAttribute("type", "submit");
    const box = await send(page).boundingBox();
    expect(box!.height).toBeGreaterThanOrEqual(44);
  });

  test("an empty submit flags every field and focuses the first", async ({ page }) => {
    await send(page).click();
    await expect(nameField(page)).toBeFocused();
    for (const [field, message] of [
      [nameField(page), "Please enter your name."],
      [emailField(page), "Please enter your email."],
      [messageField(page), "Please write a message."],
    ] as const) {
      await expect(field).toHaveAttribute("aria-invalid", "true");
      await expect(field).toHaveAccessibleDescription(message);
    }
  });

  test("whitespace alone doesn't count as an answer", async ({ page }) => {
    await nameField(page).fill("   ");
    await send(page).click();
    await expect(nameField(page)).toHaveAccessibleDescription("Please enter your name.");
  });

  test("rejects a malformed email", async ({ page }) => {
    for (const bad of ["jane", "jane@", "jane@company", "jane @company.com"]) {
      await fillValid(page);
      await emailField(page).fill(bad);
      await send(page).click();
      await expect(emailField(page)).toBeFocused();
      await expect(emailField(page)).toHaveAccessibleDescription(
        "Please enter a valid email, like jane@company.com.",
      );
    }
  });

  test("rejects a message shorter than 10 characters", async ({ page }) => {
    await fillValid(page);
    await messageField(page).fill("Hi Afonso");
    await send(page).click();
    await expect(messageField(page)).toBeFocused();
    await expect(messageField(page)).toHaveAccessibleDescription("Please write at least 10 characters.");
  });

  test("errors clear as soon as the field is fixed", async ({ page }) => {
    await send(page).click();
    await nameField(page).fill("Jane Doe");
    await expect(nameField(page)).not.toHaveAttribute("aria-invalid");
    await expect(page.getByText("Please enter your name.")).toHaveCount(0);
    await expect(emailField(page)).toHaveAttribute("aria-invalid", "true");
  });

  test("an invalid form never reaches the form service", async ({ page }) => {
    const posts: string[] = [];
    page.on("request", (req) => {
      if (req.method() === "POST") posts.push(req.url());
    });
    await send(page).click();
    await emailField(page).fill("nope");
    await send(page).click();
    expect(posts).toEqual([]);
  });
});

test.describe("Contact form submission", () => {
  // Every test intercepts Formspree: the suite must never send a real message.
  const ENDPOINT = "https://formspree.io/f/xnpvdwzk";

  test("a valid form posts to Formspree and shows the sent message", async ({ page }) => {
    let posted: { fields: Record<string, string>; accept: string | undefined } | null = null;
    await page.route(ENDPOINT, async (route) => {
      const request = route.request();
      const body = request.postDataBuffer()!.toString();
      const fields: Record<string, string> = {};
      for (const match of body.matchAll(/name="([^"]+)"\r\n\r\n([\s\S]*?)\r\n--/g)) {
        fields[match[1]] = match[2];
      }
      posted = { fields, accept: request.headers()["accept"] };
      await route.fulfill({ status: 200, json: { ok: true } });
    });

    await page.goto("/contact/");
    await nameField(page).fill("  Jane Doe ");
    await emailField(page).fill("jane@company.com");
    await messageField(page).fill("Hi Afonso, we have a QA Analyst role you might like.");
    await send(page).click();

    await expect(form(page).getByRole("status")).toContainText("MESSAGE SENT ✓");
    expect(posted).toEqual({
      fields: {
        name: "Jane Doe",
        email: "jane@company.com",
        message: "Hi Afonso, we have a QA Analyst role you might like.",
        _gotcha: "",
        _subject: "Portfolio message from Jane Doe",
      },
      accept: "application/json",
    });
    // The form resets for the next message.
    await expect(nameField(page)).toHaveValue("");
    await expect(emailField(page)).toHaveValue("");
    await expect(messageField(page)).toHaveValue("");
  });

  test("the button shows SENDING… and can't double-send while waiting", async ({ page }) => {
    let calls = 0;
    let release!: () => void;
    const held = new Promise<void>((resolve) => (release = resolve));
    await page.route(ENDPOINT, async (route) => {
      calls++;
      await held;
      await route.fulfill({ status: 200, json: { ok: true } });
    });

    await page.goto("/contact/");
    await fillValid(page);
    await send(page).click();
    const sending = page.getByRole("button", { name: "SENDING…" });
    await expect(sending).toBeDisabled();
    await sending.click({ force: true });
    release();
    await expect(form(page).getByRole("status")).toContainText("MESSAGE SENT ✓");
    expect(calls).toBe(1);
  });

  for (const [label, fail] of [
    ["the service answers with an error", { status: 422 }],
    ["the network fails", "abort"],
  ] as const) {
    test(`falls back to email when ${label}`, async ({ page }) => {
      await page.route(ENDPOINT, (route) =>
        fail === "abort" ? route.abort() : route.fulfill({ ...fail, json: { error: "nope" } }),
      );
      await page.goto("/contact/");
      await fillValid(page);
      await send(page).click();

      const alert = form(page).getByRole("alert");
      await expect(alert).toContainText("MESSAGE NOT SENT.");
      await expect(alert.getByRole("link", { name: EMAIL })).toHaveAttribute("href", `mailto:${EMAIL}`);
      // What the visitor wrote is kept so nothing is lost.
      await expect(nameField(page)).toHaveValue("Jane Doe");
      await expect(form(page).getByRole("status")).toBeEmpty();
    });
  }
});

test.describe("Contact page · phone width", () => {
  test.skip(({ isMobile }) => !isMobile, "phone-width checks");

  test("form and link rows stack and nothing scrolls sideways", async ({ page }) => {
    await page.goto("/contact/");
    const formBox = (await form(page).boundingBox())!;
    const asideBox = (await page.getByRole("complementary", { name: "Other ways to reach me" }).boundingBox())!;
    expect(asideBox.y).toBeGreaterThanOrEqual(formBox.y + formBox.height);
    const { scrollWidth, innerWidth } = await page.evaluate(() => ({
      scrollWidth: document.documentElement.scrollWidth,
      innerWidth: window.innerWidth,
    }));
    expect(scrollWidth).toBeLessThanOrEqual(innerWidth);
  });
});
