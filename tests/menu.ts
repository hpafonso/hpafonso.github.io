import type { Page } from "@playwright/test";

/** At phone width the nav links sit behind the menu button: open it first. Does nothing on wider screens. */
export async function openMenu(page: Page) {
  const button = page.getByRole("button", { name: "Menu", exact: true });
  if ((await button.isVisible()) && (await button.getAttribute("aria-expanded")) === "false") await button.click();
}
