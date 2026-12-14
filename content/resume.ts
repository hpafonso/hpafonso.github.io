/**
 * Resume content (CLAUDE.md §5 · Resume).
 * Text in [brackets] is a placeholder Rui still has to provide. Never invent it.
 */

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

export const LEVELS: Level[] = [
  {
    id: "lv-01",
    number: "LV 01",
    company: "QAValue",
    role: "QA Analyst",
    when: "Sep 2020 – Oct 2024",
    status: "CLEARED ✓",
    lines: [
      "[What you worked on at QAValue: clients, domains, types of testing]",
      "[A highlight or result you are proud of]",
      "[Tools used there]",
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
      "Functional testing of Worten point-of-sale systems, In-Store Checkout scenarios",
      "Regression, acceptance, E2E and smoke testing",
      "BDD scenarios written in Gherkin; test batteries managed in JIRA",
      "POS contingency scenarios: sales and returns when the main tool is down",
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
];

/** LV 02 is selected when the page loads. */
export const DEFAULT_LEVEL = "lv-02";

export const SKILL_GROUPS = [
  { name: "TESTING", skills: ["Regression", "Acceptance", "E2E", "Smoke", "Functional"] },
  { name: "METHODS", skills: ["BDD / Gherkin", "Test case design", "Test batteries"] },
  { name: "TOOLS", skills: ["JIRA", "Playwright", "Git & GitHub", "Claude Code"] },
  { name: "I BUILD WITH", skills: ["Next.js", "Supabase", "Vercel"] },
];

export const LANGUAGES = [
  "Portuguese · native",
  "English · fluent",
  "Spanish · conversational",
];

export const EDUCATION = {
  degree: "Bachelor in Computer Engineering",
  detail: "Universidade Fernando Pessoa · started 2018 (paused)",
};

/** Path of the CV PDF in /public. null until Rui provides the file. */
export const CV_URL: string | null = null;
