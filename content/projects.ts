/**
 * Projects and the Albergue das Veigas case study (CLAUDE.md §5).
 * If Rui still has to provide a text, put it in [brackets]. Never invent it;
 * tests/meta.spec.ts fails while any bracketed placeholder is on a page.
 * The albergue repo is private: describe it only at this level, never its
 * security internals, and show it only through public screenshots and the live link.
 */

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
  status: "LIVE" | "LOADING…";
  blurb: string;
  tags: string[];
  /** Where the cartridge leads; null while the project doesn't exist yet. */
  href: string | null;
  screenshot: Screenshot | null;
  screenshotLabel: string;
};

export const ALBERGUE_LIVE_URL = "https://albergue-das-veigas.vercel.app";

export const ALBERGUE_SCREENSHOTS = {
  desktop: {
    src: "/projects/albergue-desktop.jpg",
    alt: "Albergue das Veigas home page: “Walk. Rest. Repeat.” over a photo of the stone albergue",
    width: 1280,
    height: 800,
  },
  /**
   * Only the summary bar of the albergue's own Playwright report. Its test names
   * describe the back office's access rules, so the rest of the report stays private.
   */
  report: {
    src: "/projects/albergue-playwright-summary.png",
    alt: "The albergue's Playwright report: 271 tests, 271 passed, 0 failed, 0 flaky, 28 skipped. Run on 14 December 2026, total time 2.0 minutes.",
    width: 1180,
    height: 152,
  },
  mobile: {
    src: "/projects/albergue-mobile.jpg",
    alt: "Albergue das Veigas home page on a phone",
    width: 824,
    height: 1678,
  },
} satisfies Record<string, Screenshot>;

export const PROJECTS: Project[] = [
  {
    id: "albergue",
    title: "Albergue das Veigas",
    status: "LIVE",
    blurb:
      "Booking site and phone-first back office for my family's albergue on the Camino, with email verification codes.",
    tags: ["NEXT.JS", "SUPABASE", "PLAYWRIGHT"],
    href: "/projects/albergue/",
    screenshot: ALBERGUE_SCREENSHOTS.desktop,
    screenshotLabel: "Albergue screenshot",
  },
  {
    id: "portfolio",
    title: "This portfolio",
    status: "LIVE",
    blurb: "The site you're on. Deployed by GitHub Actions only when its Playwright suite passes.",
    tags: ["NEXT.JS", "GITHUB PAGES", "CI"],
    href: "/quality/",
    screenshot: {
      src: "/projects/portfolio-desktop.jpg",
      alt: "This portfolio's home page with the hooded ghost mascot",
      width: 1280,
      height: 800,
      position: "left top",
    },
    screenshotLabel: "Portfolio screenshot",
  },
  {
    id: "next",
    title: "Next project",
    status: "LOADING…",
    blurb: "The next cartridge is still in development. It lands here once it's live.",
    tags: ["COMING SOON"],
    href: null,
    screenshot: null,
    screenshotLabel: "?",
  },
];

export const ALBERGUE = {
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
