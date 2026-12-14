/** Every route on the site, with the nav item that should be active on it. */
export const ROUTES = [
  { path: "/", activeNav: "HOME", title: /Rui Rodrigues · QA Analyst/ },
  { path: "/resume/", activeNav: "RESUME", title: /^Resume · Rui Rodrigues$/ },
  { path: "/projects/", activeNav: "PROJECTS", title: /^Projects · Rui Rodrigues$/ },
  { path: "/projects/albergue/", activeNav: "PROJECTS", title: /^Albergue das Veigas · Rui Rodrigues$/ },
  { path: "/quality/", activeNav: "QUALITY LOG", title: /^Quality Log · Rui Rodrigues$/ },
  { path: "/contact/", activeNav: "CONTACT", title: /^Contact · Rui Rodrigues$/ },
] as const;

export const NAV_ITEMS = [
  { label: "HOME", path: "/" },
  { label: "RESUME", path: "/resume/" },
  { label: "PROJECTS", path: "/projects/" },
  { label: "QUALITY LOG", path: "/quality/" },
  { label: "CONTACT", path: "/contact/" },
] as const;
