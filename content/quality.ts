/**
 * Quality Log (CLAUDE.md §5). The numbers are not stored here: CI writes them to
 * /quality/results.json after the Playwright suite passes (scripts/quality-summary.mjs),
 * and the page loads that file when it opens.
 */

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

/** Table rows, in display order. Spec files not listed here are shown after these, by file name. */
export const SUITE_NAMES: Record<string, string> = {
  "home.spec.ts": "Home page",
  "navigation.spec.ts": "Navigation",
  "resume.spec.ts": "Resume level select",
  "projects.spec.ts": "Projects & case studies",
  "contact.spec.ts": "Contact page",
  "quality.spec.ts": "Quality Log",
  "design-system.spec.ts": "Design system",
  "mascot.spec.ts": "Mascot animation",
};

export function sortSuites(suites: SuiteResult[]): SuiteResult[] {
  const order = Object.keys(SUITE_NAMES);
  const rank = (file: string) => {
    const i = order.indexOf(file);
    return i === -1 ? order.length : i;
  };
  return [...suites].sort((a, b) => rank(a.file) - rank(b.file) || a.file.localeCompare(b.file));
}

export function suiteName(file: string): string {
  return SUITE_NAMES[file] ?? file.replace(/\.spec\.ts$/, "");
}

/** 11.2s → "11S", 75s → "1M 15S". */
export function formatDuration(ms: number): string {
  const seconds = Math.max(1, Math.round(ms / 1000));
  const minutes = Math.floor(seconds / 60);
  const rest = seconds % 60;
  if (!minutes) return `${seconds}S`;
  return rest ? `${minutes}M ${rest}S` : `${minutes}M`;
}

const MONTHS = ["JAN", "FEB", "MAR", "APR", "MAY", "JUN", "JUL", "AUG", "SEP", "OCT", "NOV", "DEC"];

/** "2026-12-14T11:45:17Z" → { day: "14 DEC", detail: "2026 · 11:45 UTC" }. Always UTC, so it reads the same everywhere. */
export function formatRunDate(iso: string): { day: string; detail: string } {
  const d = new Date(iso);
  const pad = (n: number) => String(n).padStart(2, "0");
  return {
    day: `${d.getUTCDate()} ${MONTHS[d.getUTCMonth()]}`,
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
