export type NavLink = { href: string; label: string };

/** Main navigation, in display order. Sub-pages (e.g. a case study) light up their parent. */
export const NAV_LINKS: NavLink[] = [
  { href: "/", label: "HOME" },
  { href: "/resume/", label: "RESUME" },
  { href: "/projects/", label: "PROJECTS" },
  { href: "/quality/", label: "QUALITY LOG" },
  { href: "/contact/", label: "CONTACT" },
];

function normalise(path: string): string {
  return path.endsWith("/") ? path : `${path}/`;
}

/** True when `pathname` is the link's page or one of its sub-pages. */
export function isActive(href: string, pathname: string): boolean {
  const path = normalise(pathname);
  if (href === "/") return path === "/";
  return path.startsWith(normalise(href));
}
