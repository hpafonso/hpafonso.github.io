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
];

/** LV 02 is selected when the page loads. */
export const DEFAULT_LEVEL = "lv-02";

export const SKILL_GROUPS = [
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
];

export const LANGUAGES = [
  "Portuguese · native",
  "English · C1 proficient",
  "Spanish · B2 listening & reading · B1 speaking · A2 writing",
];

export const EDUCATION = {
  degree: "Bachelor's Degree in Computer Engineering",
  detail: "Universidade Fernando Pessoa · started 2018 (on hold)",
};

/**
 * Public web copy of the CV (no phone number, date of birth or client end date).
 * Rui's private files in docs/cv/ are never committed; check any replacement
 * for those details before copying it here.
 */
export const CV_URL: string | null = "/cv-rui-rodrigues.pdf";
