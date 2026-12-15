import type { LAYOUT } from "@/content/layout";

/** `href` has no language: add it with localePath(). `key` names the label in content/layout.ts. */
export type NavLink = { href: string; key: keyof (typeof LAYOUT)["en"]["nav"] };

/** Main navigation, in display order. Sub-pages (e.g. a case study) light up their parent. */
export const NAV_LINKS: NavLink[] = [
  { href: "/", key: "home" },
  { href: "/resume/", key: "resume" },
  { href: "/projects/", key: "projects" },
  { href: "/quality/", key: "quality" },
  { href: "/contact/", key: "contact" },
];

function normalise(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

/** True when `path` (without its language) is the link's page or one of its sub-pages. */
export function isActive(href: string, path: string): boolean {
  const current = normalise(path);
  if (href === "/") return current === "/";
  return current.startsWith(normalise(href));
}
