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

/** The same pages in Portuguese (#11), under /pt/. */
export const PT_ROUTES = [
  { path: "/pt/", activeNav: "INÍCIO", title: /Rui Rodrigues · QA Analyst/ },
  { path: "/pt/resume/", activeNav: "CURRÍCULO", title: /^Currículo · Rui Rodrigues$/ },
  { path: "/pt/projects/", activeNav: "PROJETOS", title: /^Projetos · Rui Rodrigues$/ },
  { path: "/pt/projects/albergue/", activeNav: "PROJETOS", title: /^Albergue das Veigas · Rui Rodrigues$/ },
  { path: "/pt/quality/", activeNav: "QUALIDADE", title: /^Registo de Qualidade · Rui Rodrigues$/ },
  { path: "/pt/contact/", activeNav: "CONTACTO", title: /^Contacto · Rui Rodrigues$/ },
] as const;

export const ALL_ROUTES = [...ROUTES, ...PT_ROUTES];
