/**
 * Languages (#11). English lives at the root, European Portuguese (pt-PT, never
 * Brazilian) under /pt/ with the same paths. Every page's copy is a
 * `Record<Lang, …>`, so a missing translation fails the type check.
 */
export type Lang = "en" | "pt";

export const LANGS: Lang[] = ["en", "pt"];

/** Value of <html lang> and hreflang. */
export const HTML_LANG: Record<Lang, string> = { en: "en", pt: "pt-PT" };

/** "/resume/" → "/pt/resume/" in Portuguese; unchanged in English. */
export function localePath(lang: Lang, path: string): string {
  return lang === "en" ? path : `/${lang}${path}`;
}

/** The opposite: "/pt/resume/" → { lang: "pt", path: "/resume/" }. */
export function splitPath(pathname: string): { lang: Lang; path: string } {
  const match = /^\/pt(\/.*)?$/.exec(pathname);
  return match ? { lang: "pt", path: match[1] ?? "/" } : { lang: "en", path: pathname };
}
