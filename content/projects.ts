/**
 * Projects and the Albergue das Veigas case study (CLAUDE.md §5).
 * If Afonso still has to provide a text, put it in [brackets]. Never invent it;
 * tests/meta.spec.ts fails while any bracketed placeholder is on a page.
 * The albergue repo is private: describe it only at this level, never its
 * security internals, and show it only through public screenshots and the live link.
 */
import type { Lang } from "./i18n";

export type Screenshot = {
  src: string;
  alt: string;
  width: number;
  height: number;
  /** CSS object-position when the frame crops the shot. Defaults to "center top". */
  position?: string;
};

export type Project = {
  id: string;
  title: string;
  live: boolean;
  status: string;
  blurb: string;
  tags: string[];
  /** Where the cartridge leads (path without the language); null while the project doesn't exist yet. */
  href: string | null;
  screenshot: Screenshot | null;
};

export const ALBERGUE_LIVE_URL = "https://albergue-das-veigas.vercel.app";

/** The shots show the English sites, so the Portuguese texts quote them as they are. */
const ALTS = {
  desktop: {
    en: "Albergue das Veigas home page: “Walk. Rest. Repeat.” over a photo of the stone albergue",
    pt: "Página inicial do Albergue das Veigas: “Walk. Rest. Repeat.” sobre uma fotografia do albergue de pedra",
  },
  report: {
    en: "The albergue's Playwright report: 271 tests, 271 passed, 0 failed, 0 flaky, 28 skipped. Run on 14 December 2026, total time 2.0 minutes.",
    pt: "Relatório Playwright do albergue: 271 testes, 271 passaram, 0 falharam, 0 instáveis, 28 ignorados. Execução de 14 de dezembro de 2026, tempo total de 2,0 minutos.",
  },
  mobile: {
    en: "Albergue das Veigas home page on a phone",
    pt: "Página inicial do Albergue das Veigas num telemóvel",
  },
  portfolio: {
    en: "This portfolio's home page with the hooded ghost mascot",
    pt: "Página inicial deste portefólio, com a mascote do fantasma encapuzado",
  },
} satisfies Record<string, Record<Lang, string>>;

export const albergueScreenshots = (lang: Lang) => ({
  desktop: {
    src: "/projects/albergue-desktop.jpg",
    alt: ALTS.desktop[lang],
    width: 1280,
    height: 800,
  },
  /**
   * Only the summary bar of the albergue's own Playwright report. Its test names
   * describe the back office's access rules, so the rest of the report stays private.
   */
  report: {
    src: "/projects/albergue-playwright-summary.png",
    alt: ALTS.report[lang],
    width: 1180,
    height: 152,
  },
  mobile: {
    src: "/projects/albergue-mobile.jpg",
    alt: ALTS.mobile[lang],
    width: 824,
    height: 1678,
  },
}) satisfies Record<string, Screenshot>;

const en = {
  meta: {
    title: "Projects",
    description:
      "Products Afonso Rodrigues built with Claude Code, with the product decisions, QA and test strategy owned by him.",
  },
  kicker: "SELECT A CARTRIDGE",
  title: "Projects",
  intro:
    "Products I built with Claude Code. I own the product decisions, the QA and the test strategy for each one.",
  tagsLabel: "Tags",
  bubble: "Pick a cartridge to open its case study.",
  live: "LIVE",
  loading: "LOADING…",
  comingSoon: "COMING SOON",
  albergueBlurb:
    "Booking site and phone-first back office for my family's albergue on the Camino, with email verification codes.",
  portfolioTitle: "This portfolio",
  portfolioBlurb: "The site you're on. Deployed by GitHub Actions only when its Playwright suite passes.",
  nextTitle: "Next project",
  nextBlurb: "The next cartridge is still in development. It lands here once it's live.",
};

const pt: typeof en = {
  meta: {
    title: "Projetos",
    description:
      "Produtos que Afonso Rodrigues criou com Claude Code, com as decisões de produto, o QA e a estratégia de testes a seu cargo.",
  },
  kicker: "ESCOLHA UM CARTUCHO",
  title: "Projetos",
  intro:
    "Produtos que criei com Claude Code. As decisões de produto, o QA e a estratégia de testes de cada um são meus.",
  tagsLabel: "Etiquetas",
  bubble: "Escolha um cartucho para abrir o caso de estudo.",
  live: "ONLINE",
  loading: "A CARREGAR…",
  comingSoon: "EM BREVE",
  albergueBlurb:
    "Site de reservas e back office pensado primeiro para o telemóvel, para o albergue da minha família no Caminho de Santiago, com códigos de verificação por email.",
  portfolioTitle: "Este portefólio",
  portfolioBlurb: "O site onde está agora. O GitHub Actions só o publica quando todos os testes Playwright passam.",
  nextTitle: "Próximo projeto",
  nextBlurb: "O próximo cartucho ainda está em desenvolvimento. Aparece aqui quando estiver online.",
};

export const PROJECTS_PAGE: Record<Lang, typeof en> = { en, pt };

export function projects(lang: Lang): Project[] {
  const t = PROJECTS_PAGE[lang];
  return [
    {
      id: "albergue",
      title: "Albergue das Veigas",
      live: true,
      status: t.live,
      blurb: t.albergueBlurb,
      tags: ["NEXT.JS", "SUPABASE", "PLAYWRIGHT"],
      href: "/projects/albergue/",
      screenshot: albergueScreenshots(lang).desktop,
    },
    {
      id: "portfolio",
      title: t.portfolioTitle,
      live: true,
      status: t.live,
      blurb: t.portfolioBlurb,
      tags: ["NEXT.JS", "GITHUB PAGES", "CI"],
      href: "/quality/",
      screenshot: {
        src: "/projects/portfolio-desktop.jpg",
        alt: ALTS.portfolio[lang],
        width: 1280,
        height: 800,
        position: "left top",
      },
    },
    {
      id: "next",
      title: t.nextTitle,
      live: false,
      status: t.loading,
      blurb: t.nextBlurb,
      tags: [t.comingSoon],
      href: null,
      screenshot: null,
    },
  ];
}

const albergueEn = {
  meta: {
    description:
      "Case study: a booking site and phone-first back office for a family albergue on the Camino de Santiago, built with Next.js and Supabase, tested with Playwright.",
  },
  labels: {
    back: "BACK TO PROJECTS",
    kicker: "CASE STUDY · WORLD 1",
    visit: "VISIT LIVE SITE",
    results: "SEE TEST RESULTS",
    facts: "Project facts",
    role: "MY ROLE",
    status: "STATUS",
    timeline: "TIMELINE",
    brief: "THE BRIEF",
    built: "WHAT I BUILT",
    stack: "STACK",
    testing: "HOW I TESTED IT",
    gallery: "More screenshots",
    reportCaption: "The albergue's own Playwright suite, at desktop and phone size: every test green.",
    clear: "World 1 clear",
  },
  /** The report image's numbers, shown as text on phones, where the image is too small to read. */
  report: [
    { value: "271", label: "passed" },
    { value: "0", label: "failed" },
    { value: "0", label: "flaky" },
    { value: "28", label: "skipped" },
  ],
  summary:
    "A booking website for my family's albergue (hostel) on the Camino de Santiago. Guests request a bed or a guided walk and confirm it with a code sent by email; the family runs the albergue from a phone-first back office.",
  role: "Product owner, QA and test strategy. Code written with Claude Code.",
  status: "Live on Vercel, and the family already runs the albergue from its back office. Moving to its own domain.",
  timeline: "Sep 2026 – ongoing",
  brief:
    "Since she opened the albergue, my mother had taken every request by phone or WhatsApp and written it by hand in a paper diary. I built this to make her life easier, and to put my skills with Claude Code to the test. She runs the albergue with her business partner, so the main job was managing stays, with both of them seeing the same up-to-date information in real time.",
  built: [
    "A Next.js app on Supabase with two sides. Guests get a landing page and a booking flow in English, Portuguese and Spanish: they ask for a stay or a guided activity and confirm the request with a one-time code sent by email through Resend.",
    "Staff get a back office built phone-first, because that's where they use it: stays, bookings, availability, guests and statistics, with roles that decide who can see and change what, and privacy tools to export or anonymise a guest's data. SMS codes are planned.",
  ],
  stack: [
    "Next.js",
    "Supabase",
    "Resend",
    "Tailwind",
    "Vitest",
    "Playwright",
    "Vercel",
    "Twilio (planned)",
    "Cloudflare (planned)",
  ],
  testing: [
    {
      title: "Automated suite on every change",
      text: "One command runs everything before a change ships: lint, Vitest unit tests with coverage minimums, the production build, Playwright at desktop and phone size, and read-only database checks. It stops at the first failure.",
    },
    {
      title: "Hand-written tests against the live deploy",
      text: "I write my own Playwright tests against the Vercel deploy to sharpen my automation skills.",
    },
    {
      title: "Verification flows",
      text: "The email-code flows are tested end to end: a guest asks for a stay or an activity, confirms it with the code, and staff take it from request to confirmed. Roles and access, refused double bookings and the language switch are covered too.",
    },
    {
      title: "Exploratory testing",
      text: "In the early phases, after every change, I walked through the normal user flows around it by hand on my local server, on top of the unit and Playwright tests that ran for each release.",
    },
  ],
  clear: "WORLD 1 CLEAR! I got much better at instructing Claude efficiently.",
};

const alberguePt: typeof albergueEn = {
  meta: {
    description:
      "Caso de estudo: site de reservas e back office para um albergue familiar no Caminho de Santiago, feito com Next.js e Supabase e testado com Playwright.",
  },
  labels: {
    back: "VOLTAR AOS PROJETOS",
    kicker: "CASO DE ESTUDO · MUNDO 1",
    visit: "VISITAR O SITE",
    results: "VER RESULTADOS DOS TESTES",
    facts: "Dados do projeto",
    role: "O MEU PAPEL",
    status: "ESTADO",
    timeline: "CRONOLOGIA",
    brief: "O DESAFIO",
    built: "O QUE CONSTRUÍ",
    stack: "TECNOLOGIAS",
    testing: "COMO TESTEI",
    gallery: "Mais capturas de ecrã",
    reportCaption: "Os testes Playwright do próprio albergue, em tamanho de computador e de telemóvel: todos verdes.",
    clear: "Mundo 1 concluído",
  },
  report: [
    { value: "271", label: "passaram" },
    { value: "0", label: "falharam" },
    { value: "0", label: "instáveis" },
    { value: "28", label: "ignorados" },
  ],
  summary:
    "Um site de reservas para o albergue da minha família no Caminho de Santiago. Os hóspedes pedem uma cama ou uma caminhada guiada e confirmam com um código enviado por email; a família gere o albergue num back office pensado primeiro para o telemóvel.",
  role: "Product owner, QA e estratégia de testes. Código escrito com Claude Code.",
  status: "Online na Vercel, e a família já gere o albergue a partir do back office. Em mudança para um domínio próprio.",
  timeline: "set. 2026 – em curso",
  brief:
    "Desde que abriu o albergue, a minha mãe recebia todos os pedidos por telefone ou WhatsApp e apontava-os à mão numa agenda de papel. Criei este projeto para lhe facilitar a vida e para pôr à prova as minhas competências com Claude Code. Ela gere o albergue em sociedade com outra pessoa, por isso o essencial era gerir as estadias com as duas a ver a mesma informação, atualizada em tempo real.",
  built: [
    "Uma aplicação Next.js sobre Supabase, com dois lados. Os hóspedes têm uma página de apresentação e um fluxo de reserva em inglês, português e espanhol: pedem uma estadia ou uma atividade guiada e confirmam o pedido com um código de utilização única enviado por email através do Resend.",
    "A equipa tem um back office pensado primeiro para o telemóvel, porque é aí que o usa: estadias, reservas, disponibilidade, hóspedes e estatísticas, com perfis que definem quem pode ver e alterar o quê, e ferramentas de privacidade para exportar ou anonimizar os dados de um hóspede. Os códigos por SMS estão planeados.",
  ],
  stack: [
    "Next.js",
    "Supabase",
    "Resend",
    "Tailwind",
    "Vitest",
    "Playwright",
    "Vercel",
    "Twilio (planeado)",
    "Cloudflare (planeado)",
  ],
  testing: [
    {
      title: "Testes automáticos em cada alteração",
      text: "Um único comando corre tudo antes de uma alteração ser publicada: lint, testes unitários em Vitest com mínimos de cobertura, o build de produção, Playwright em tamanho de computador e de telemóvel, e verificações só de leitura à base de dados. Para à primeira falha.",
    },
    {
      title: "Testes escritos à mão contra o site publicado",
      text: "Escrevo os meus próprios testes Playwright contra a versão publicada na Vercel, para aperfeiçoar as minhas competências de automação.",
    },
    {
      title: "Fluxos de verificação",
      text: "Os fluxos com código por email são testados de ponta a ponta: um hóspede pede uma estadia ou uma atividade, confirma com o código, e a equipa leva o pedido até confirmado. Os perfis e acessos, a recusa de reservas duplicadas e a troca de idioma também estão cobertos.",
    },
    {
      title: "Testes exploratórios",
      text: "Nas primeiras fases, depois de cada alteração, percorri à mão os fluxos normais de utilização à volta dela no meu servidor local, além dos testes unitários e Playwright que corriam em cada versão.",
    },
  ],
  clear: "MUNDO 1 CONCLUÍDO! Aprendi a dar instruções ao Claude com muito mais eficiência.",
};

export const ALBERGUE: Record<Lang, typeof albergueEn> = { en: albergueEn, pt: alberguePt };
