/**
 * Resume content (CLAUDE.md §5 · Resume).
 * Text in [brackets] is a placeholder Afonso still has to provide. Never invent it.
 */
import type { Lang } from "./i18n";

export type Level = {
  id: string;
  number: string;
  company: string;
  role: string;
  when: string;
  status: string;
  locked?: boolean;
  lines: string[];
};

type ResumeText = {
  meta: { title: string; description: string };
  kicker: string;
  title: string;
  intro: string;
  mapLabel: string;
  dialogLabel: string;
  selected: string;
  levels: Level[];
  skillsTitle: string;
  skillGroups: { name: string; skills: string[] }[];
  languagesTitle: string;
  languages: string[];
  educationTitle: string;
  education: { degree: string; detail: string };
  cvButton: string;
  cvSoon: string;
};

const en: ResumeText = {
  meta: {
    title: "Resume",
    description:
      "Afonso Rodrigues' career as a level select: QA Analyst at QAValue, QA Consultant at Noesis, plus skills, languages, education and a downloadable CV.",
  },
  kicker: "WORLD MAP",
  title: "Career · level select",
  intro: "Click a level to see what happened there.",
  mapLabel: "Career levels",
  dialogLabel: "Level details",
  selected: "SELECTED",
  levels: [
    {
      id: "lv-01",
      number: "LV 01",
      company: "QAValue",
      role: "QA Analyst",
      when: "Sep 2020 – Oct 2024",
      status: "CLEARED ✓",
      lines: [
        "Manual testing of a web application for an international client, in direct contact with the client",
        "Designed test cases, wrote BDD scenarios in Gherkin and reported defects, using Cucumber Studio",
        "Developed automated tests for an internal e-commerce web application with Selenium and PHP",
        "Worked in Agile (Scrum) and Kanban teams, tracking tasks in Trello",
      ],
    },
    {
      id: "lv-02",
      number: "LV 02",
      company: "Noesis",
      role: "QA Consultant · client MC Digital",
      when: "Jan 2025 – present",
      status: "IN PROGRESS",
      lines: [
        "Regression, acceptance, end-to-end and smoke testing of in-store checkout on the POS systems of a major electronics retailer, mostly manual with some automation",
        "Certified new POS software versions for release",
        "Designed test cases and organized them in Xray into test plans, test sets and test executions; maintained the project's test repository",
        "POS contingency scenarios: sales and returns when the main tool is down",
        "Reported defects and followed them up directly with the developers",
        "API testing with Postman and Bruno; SQL queries in DBeaver to retrieve data for the automated tests",
        "Worked in an Agile (Scrum) team",
      ],
    },
    {
      id: "lv-next",
      number: "LV ??",
      company: "???",
      role: "Next level",
      when: "Coming soon",
      status: "LOCKED",
      locked: true,
      lines: ["This level unlocks soon."],
    },
  ],
  skillsTitle: "INVENTORY · SKILLS",
  skillGroups: [
    {
      name: "TESTING",
      skills: ["Regression", "Acceptance", "E2E", "Smoke", "Functional", "API testing", "Release certification"],
    },
    {
      name: "METHODS",
      skills: ["BDD / Gherkin", "Test case design", "Test batteries", "Agile (Scrum, Kanban)"],
    },
    {
      name: "TOOLS",
      skills: [
        "JIRA",
        "Xray",
        "Cucumber Studio",
        "Postman",
        "Bruno",
        "Selenium",
        "PHP",
        "Playwright",
        "SQL (DBeaver)",
        "Trello",
        "Git & GitHub",
        "Claude Code",
      ],
    },
    { name: "I BUILD WITH", skills: ["Next.js", "Supabase", "Vercel"] },
  ],
  languagesTitle: "LANGUAGES",
  languages: [
    "Portuguese · native",
    "English · C1 proficient",
    "Spanish · B2 listening & reading · B1 speaking · A2 writing",
  ],
  educationTitle: "EDUCATION",
  education: {
    degree: "Bachelor's Degree in Computer Engineering",
    detail: "Universidade Fernando Pessoa · started 2018 (on hold)",
  },
  cvButton: "DOWNLOAD CV (PDF)",
  cvSoon: "CV coming soon",
};

const pt: ResumeText = {
  meta: {
    title: "Currículo",
    description:
      "A carreira de Afonso Rodrigues em níveis: QA Analyst na QAValue, QA Consultant na Noesis, e ainda competências, idiomas, formação e CV para descarregar.",
  },
  kicker: "MAPA DO MUNDO",
  title: "Carreira · escolha o nível",
  intro: "Clique num nível para ver o que lá aconteceu.",
  mapLabel: "Níveis da carreira",
  dialogLabel: "Detalhes do nível",
  selected: "SELECIONADO",
  levels: [
    {
      id: "lv-01",
      number: "NÍVEL 01",
      company: "QAValue",
      role: "QA Analyst",
      when: "set. 2020 – out. 2024",
      status: "CONCLUÍDO ✓",
      lines: [
        "Testes manuais de uma aplicação web para um cliente internacional, em contacto direto com o cliente",
        "Desenho de casos de teste, cenários BDD em Gherkin e reporte de defeitos no Cucumber Studio",
        "Desenvolvimento de testes automáticos para uma aplicação web interna de e-commerce, com Selenium e PHP",
        "Trabalho em equipas Agile (Scrum) e Kanban, com as tarefas geridas no Trello",
      ],
    },
    {
      id: "lv-02",
      number: "NÍVEL 02",
      company: "Noesis",
      role: "QA Consultant · cliente MC Digital",
      when: "jan. 2025 – presente",
      status: "EM CURSO",
      lines: [
        "Testes de regressão, aceitação, end-to-end e smoke ao checkout em loja nos sistemas POS de um grande retalhista de eletrónica, sobretudo manuais, com alguma automação",
        "Certificação de novas versões do software de POS para lançamento",
        "Desenho de casos de teste e organização no Xray em test plans, test sets e test executions; manutenção do repositório de testes do projeto",
        "Cenários de contingência em POS: vendas e devoluções quando a ferramenta principal está em baixo",
        "Reporte de defeitos e acompanhamento direto com os programadores",
        "Testes de API com Postman e Bruno; consultas SQL no DBeaver para obter dados para os testes automáticos",
        "Trabalho numa equipa Agile (Scrum)",
      ],
    },
    {
      id: "lv-next",
      number: "NÍVEL ??",
      company: "???",
      role: "Próximo nível",
      when: "Em breve",
      status: "BLOQUEADO",
      locked: true,
      lines: ["Este nível será desbloqueado em breve."],
    },
  ],
  skillsTitle: "INVENTÁRIO · COMPETÊNCIAS",
  skillGroups: [
    {
      name: "TESTES",
      skills: ["Regressão", "Aceitação", "E2E", "Smoke", "Funcionais", "Testes de API", "Certificação de versões"],
    },
    {
      name: "MÉTODOS",
      skills: ["BDD / Gherkin", "Desenho de casos de teste", "Baterias de testes", "Agile (Scrum, Kanban)"],
    },
    { name: "FERRAMENTAS", skills: en.skillGroups[2].skills },
    { name: "CRIO COM", skills: en.skillGroups[3].skills },
  ],
  languagesTitle: "IDIOMAS",
  languages: [
    "Português · língua materna",
    "Inglês · C1 proficiente",
    "Espanhol · B2 compreensão oral e leitura · B1 fala · A2 escrita",
  ],
  educationTitle: "FORMAÇÃO",
  education: {
    degree: "Licenciatura em Engenharia Informática",
    detail: "Universidade Fernando Pessoa · iniciada em 2018 (em pausa)",
  },
  cvButton: "DESCARREGAR CV (PDF, EM INGLÊS)",
  cvSoon: "CV disponível em breve",
};

export const RESUME: Record<Lang, ResumeText> = { en, pt };

/** LV 02 is selected when the page loads. */
export const DEFAULT_LEVEL = "lv-02";

/**
 * Public web copy of the CV, in English (no phone number, date of birth or client end date).
 * Afonso's private files in docs/cv/ are never committed; check any replacement
 * for those details before copying it here.
 */
export const CV_URL: string | null = "/cv-afonso-rodrigues.pdf";
