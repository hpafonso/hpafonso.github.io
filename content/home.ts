/** Home page copy (CLAUDE.md §5 · Home). */
import type { Lang } from "./i18n";

const en = {
  meta: {
    description:
      "Portfolio and interactive resume of Afonso Rodrigues, QA Analyst in Porto, Portugal. Products built with Claude Code and tested with Playwright.",
  },
  kicker: "PLAYER 1 · PORTO, PORTUGAL",
  headline: ["Hi, I'm Afonso.", "I find bugs", "before users do."],
  intro:
    "QA Analyst since 2020. I test web and retail systems for a living, and I build my own products with AI-assisted development, then test them properly.",
  start: "PRESS START",
  resume: "VIEW RESUME",
  heroBubble: "Bugs, beware.",
  heroAlt: "Hooded ghost mascot holding a bug net",
  statsLabel: "At a glance",
  stats: [
    { value: "6+ YRS", label: "Hands-on QA experience" },
    { value: "E2E · BDD", label: "Regression, acceptance, smoke & Gherkin scenarios" },
    { value: "CI ✓", label: "This site runs Playwright tests before every deploy" },
  ],
  featuredKicker: "FEATURED PROJECT",
  featuredBlurb:
    "Booking website for my family's albergue (hostel) on the Camino: guests confirm requests with a code sent by email, and staff run it from a phone-first back office. Built with Claude Code, tested with Playwright.",
  stackLabel: "Stack",
  featuredCta: "PLAY CASE STUDY",
  tip: "Psst… every page on this site is covered by automated tests.",
  tipLink: "Check the Quality Log\u00a0▶",
};

const pt: typeof en = {
  meta: {
    description:
      "Portefólio e currículo interativo de Afonso Rodrigues, QA Analyst no Porto. Produtos feitos com Claude Code e testados com Playwright.",
  },
  kicker: "JOGADOR 1 · PORTO, PORTUGAL",
  headline: ["Sou o Afonso.", "Encontro bugs", "antes dos utilizadores."],
  intro:
    "QA Analyst desde 2020. Testo sistemas web e de retalho profissionalmente e crio os meus próprios produtos com desenvolvimento assistido por IA, que depois testo a sério.",
  start: "COMEÇAR",
  resume: "VER CURRÍCULO",
  heroBubble: "Cuidado, bugs.",
  heroAlt: "Mascote: um fantasma encapuzado com uma rede de apanhar bugs",
  statsLabel: "Em resumo",
  stats: [
    { value: "6+ ANOS", label: "Experiência prática em QA" },
    { value: "E2E · BDD", label: "Regressão, aceitação, smoke e cenários em Gherkin" },
    { value: "CI ✓", label: "Este site corre testes Playwright antes de cada deploy" },
  ],
  featuredKicker: "PROJETO EM DESTAQUE",
  featuredBlurb:
    "Site de reservas para o albergue da minha família no Caminho de Santiago: os hóspedes confirmam os pedidos com um código enviado por email e a equipa gere tudo num back office pensado primeiro para o telemóvel. Feito com Claude Code, testado com Playwright.",
  stackLabel: "Tecnologias",
  featuredCta: "VER CASO DE ESTUDO",
  tip: "Psst… todas as páginas deste site têm testes automáticos.",
  tipLink: "Veja o Registo de Qualidade\u00a0▶",
};

export const HOME: Record<Lang, typeof en> = { en, pt };
export const FEATURED_STACK = ["NEXT.JS", "SUPABASE", "PLAYWRIGHT"];
