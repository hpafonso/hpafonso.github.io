/** Every route on the site, with the nav item that should be active on it. */
export const ROUTES = [
  { path: "/", activeNav: "HOME", title: /Afonso Rodrigues · QA Analyst/ },
  { path: "/resume/", activeNav: "RESUME", title: /^Resume · Afonso Rodrigues$/ },
  { path: "/projects/", activeNav: "PROJECTS", title: /^Projects · Afonso Rodrigues$/ },
  { path: "/projects/albergue/", activeNav: "PROJECTS", title: /^Albergue das Veigas · Afonso Rodrigues$/ },
  { path: "/quality/", activeNav: "QUALITY LOG", title: /^Quality Log · Afonso Rodrigues$/ },
  { path: "/contact/", activeNav: "CONTACT", title: /^Contact · Afonso Rodrigues$/ },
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
  { path: "/pt/", activeNav: "INÍCIO", title: /Afonso Rodrigues · QA Analyst/ },
  { path: "/pt/resume/", activeNav: "CURRÍCULO", title: /^Currículo · Afonso Rodrigues$/ },
  { path: "/pt/projects/", activeNav: "PROJETOS", title: /^Projetos · Afonso Rodrigues$/ },
  { path: "/pt/projects/albergue/", activeNav: "PROJETOS", title: /^Albergue das Veigas · Afonso Rodrigues$/ },
  { path: "/pt/quality/", activeNav: "QUALIDADE", title: /^Registo de Qualidade · Afonso Rodrigues$/ },
  { path: "/pt/contact/", activeNav: "CONTACTO", title: /^Contacto · Afonso Rodrigues$/ },
] as const;

export const ALL_ROUTES = [...ROUTES, ...PT_ROUTES];
