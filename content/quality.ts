/**
 * Quality Log (CLAUDE.md §5). The numbers are not stored here: CI writes them to
 * /quality/results.json after the Playwright suite passes (scripts/quality-summary.mjs),
 * and the page loads that file when it opens.
 */

import type { Lang } from "./i18n";

export const RESULTS_URL = "/quality/results.json";
/** The full Playwright HTML report, deployed next to the site by CI. */
export const REPORT_URL = "/report/";

export type SuiteResult = {
  file: string;
  tests: number;
  passed: number;
  flaky: number;
  failed: number;
  skipped: number;
};

export type QualitySummary = {
  schema: 1;
  result: "pass" | "fail";
  tests: number;
  passed: number;
  flaky: number;
  failed: number;
  skipped: number;
  durationMs: number;
  startedAt: string;
  projects: string[];
  commit: { sha: string; url: string } | null;
  run: { id: string; number: string | null; url: string } | null;
  suites: SuiteResult[];
};

const en = {
  meta: {
    title: "Quality Log",
    description:
      "Live results of this site's Playwright suite: every push runs it in GitHub Actions, and the site only deploys when everything passes.",
  },
  kicker: "SAVE DATA",
  title: "Quality log",
  intro: "Every push runs this site's Playwright suite in GitHub Actions. It only deploys if everything passes.",
  latestRun: "Latest test run",
  tiles: { result: "RESULT", tests: "TESTS", duration: "DURATION", lastRun: "LAST RUN" },
  green: "ALL GREEN",
  red: "RED",
  noData: "NO DATA",
  caption: "Playwright suites in the latest run",
  columns: { suite: "SUITE", file: "SPEC FILE", tests: "TESTS", status: "STATUS" },
  pass: "PASS",
  fail: "FAIL",
  tableLoading: "Loading the latest run…",
  tableMissing: "No test run is recorded in this build. CI adds the results when it deploys.",
  widths: "Each test runs at desktop and phone width",
  skipped: (n: number) => `; ${n} checks only apply to one width and are skipped on the other`,
  /** Note under the table: "From <run> on commit <sha>." */
  from: "From",
  run: (number: string | null) => `GitHub Actions run${number ? ` #${number}` : ""}`,
  onCommit: "on commit",
  fromCommit: "From commit",
  bubbleGreen: "All green! Deploy unlocked.",
  bubbleRed: "Bugs found! Deploy locked.",
  bubbleLoading: "Loading save data…",
  bubbleMissing: "No save data yet.",
  report: "OPEN FULL REPORT",
  months: ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"],
  /** Table rows, in display order. Spec files not listed here are shown after these, by file name. */
  suites: {
    "home.spec.ts": "Home page",
    "navigation.spec.ts": "Navigation",
    "resume.spec.ts": "Resume level select",
    "projects.spec.ts": "Projects & case studies",
    "contact.spec.ts": "Contact page",
    "quality.spec.ts": "Quality Log",
    "design-system.spec.ts": "Design system",
    "mascot.spec.ts": "Mascot animation",
    "i18n.spec.ts": "Languages (EN / PT)",
    "accessibility.spec.ts": "Accessibility",
    "meta.spec.ts": "Metadata & 404 page",
  },
};

const pt: typeof en = {
  meta: {
    title: "Registo de Qualidade",
    description:
      "Resultados reais dos testes Playwright deste site: cada push corre-os no GitHub Actions e o site só é publicado quando todos passam.",
  },
  kicker: "DADOS GUARDADOS",
  title: "Registo de qualidade",
  intro: "Cada push corre os testes Playwright deste site no GitHub Actions. Só é publicado se todos passarem.",
  latestRun: "Última execução dos testes",
  tiles: { result: "RESULTADO", tests: "TESTES", duration: "DURAÇÃO", lastRun: "ÚLTIMA VEZ" },
  green: "TUDO VERDE",
  red: "VERMELHO",
  noData: "SEM DADOS",
  caption: "Suites Playwright da última execução",
  columns: { suite: "SUITE", file: "FICHEIRO", tests: "TESTES", status: "ESTADO" },
  pass: "PASSOU",
  fail: "FALHOU",
  tableLoading: "A carregar a última execução…",
  tableMissing: "Esta versão não tem nenhuma execução registada. A CI acrescenta os resultados quando publica o site.",
  widths: "Cada teste corre em largura de computador e de telemóvel",
  skipped: (n) => `; ${n} verificações só se aplicam a uma das larguras e são ignoradas na outra`,
  from: "Dados da",
  run: (number) => `execução${number ? ` #${number}` : ""} do GitHub Actions`,
  onCommit: "no commit",
  fromCommit: "Dados do commit",
  bubbleGreen: "Tudo verde! Deploy desbloqueado.",
  bubbleRed: "Há bugs! Deploy bloqueado.",
  bubbleLoading: "A carregar os dados…",
  bubbleMissing: "Ainda não há dados guardados.",
  report: "ABRIR RELATÓRIO COMPLETO",
  months: ["JAN", "FEV", "MAR", "ABR", "MAI", "JUN", "JUL", "AGO", "SET", "OUT", "NOV", "DEZ"],
  suites: {
    "home.spec.ts": "Página inicial",
    "navigation.spec.ts": "Navegação",
    "resume.spec.ts": "Níveis do currículo",
    "projects.spec.ts": "Projetos e casos de estudo",
    "contact.spec.ts": "Página de contacto",
    "quality.spec.ts": "Registo de Qualidade",
    "design-system.spec.ts": "Sistema de design",
    "mascot.spec.ts": "Animação da mascote",
    "i18n.spec.ts": "Idiomas (EN / PT)",
    "accessibility.spec.ts": "Acessibilidade",
    "meta.spec.ts": "Metadados e página 404",
  },
};

export const QUALITY: Record<Lang, typeof en> = { en, pt };

export function sortSuites(suites: SuiteResult[]): SuiteResult[] {
  const order = Object.keys(en.suites);
  const rank = (file: string) => {
    const i = order.indexOf(file);
    return i === -1 ? order.length : i;
  };
  return [...suites].sort((a, b) => rank(a.file) - rank(b.file) || a.file.localeCompare(b.file));
}

export function suiteName(file: string, lang: Lang): string {
  const names: Record<string, string> = QUALITY[lang].suites;
  return names[file] ?? file.replace(/\.spec\.ts$/, "");
}

/** 11.2s → "11S", 75s → "1M 15S". */
export function formatDuration(ms: number): string {
  const seconds = Math.max(1, Math.round(ms / 1000));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (!minutes) return `${seconds}S`;
  return rest ? `${minutes}M ${rest}S` : `${minutes}M`;
}

/** "2026-12-14T11:45:17Z" → { day: "14 DEC", detail: "2026 · 11:45 UTC" }. Always UTC, so it reads the same everywhere. */
export function formatRunDate(iso: string, lang: Lang): { day: string; detail: string } {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    day: `${d.getUTCDate()} ${QUALITY[lang].months[d.getUTCMonth()]}`,
    detail: `${d.getUTCFullYear()} · ${pad(d.getUTCHours())}:${pad(d.getUTCMinutes())} UTC`,
  };
}

/** Light shape check, so a malformed file shows the "no data" state instead of breaking the page. */
export function isQualitySummary(value: unknown): value is QualitySummary {
  const v = value as QualitySummary;
  return (
    !!v &&
    v.schema === 1 &&
    (v.result === "pass" || v.result === "fail") &&
    typeof v.tests === "number" &&
    typeof v.durationMs === "number" &&
    typeof v.startedAt === "string" &&
    !Number.isNaN(Date.parse(v.startedAt)) &&
    Array.isArray(v.suites)
  );
}
