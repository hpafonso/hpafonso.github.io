/** Copy shared by every page: skip link, nav, footer, and the 404 page. */
import type { Lang } from "./i18n";

const en = {
  skip: "SKIP TO CONTENT",
  brandLabel: "Afonso Rodrigues, QA Analyst: home",
  navLabel: "Main",
  languageLabel: "Language",
  menuLabel: "Menu",
  nav: { home: "HOME", resume: "RESUME", projects: "PROJECTS", quality: "QUALITY LOG", contact: "CONTACT" },
  footer: "Built with Next.js & Claude Code · Tested with Playwright on every deploy",
  tipLabel: "Tip",
  newTab: "(opens in a new tab)",
  notFound: {
    documentTitle: "Page not found · Afonso Rodrigues",
    kicker: "ERROR 404",
    title: "Level not found",
    text: "This page doesn't exist, or it has moved. Pick another level.",
    back: "BACK TO START",
    projects: "VIEW PROJECTS",
    bubble: "Nothing to catch here.",
  },
};

const pt: typeof en = {
  skip: "SALTAR PARA O CONTEÚDO",
  brandLabel: "Afonso Rodrigues, QA Analyst: início",
  navLabel: "Principal",
  languageLabel: "Idioma",
  menuLabel: "Menu",
  nav: { home: "INÍCIO", resume: "CURRÍCULO", projects: "PROJETOS", quality: "QUALIDADE", contact: "CONTACTO" },
  footer: "Feito com Next.js e Claude Code · Testado com Playwright em cada deploy",
  tipLabel: "Dica",
  newTab: "(abre num novo separador)",
  notFound: {
    documentTitle: "Página não encontrada · Afonso Rodrigues",
    kicker: "ERRO 404",
    title: "Nível não encontrado",
    text: "Esta página não existe ou mudou de sítio. Escolha outro nível.",
    back: "VOLTAR AO INÍCIO",
    projects: "VER PROJETOS",
    bubble: "Aqui não há nada para apanhar.",
  },
};

export const LAYOUT: Record<Lang, typeof en> = { en, pt };
