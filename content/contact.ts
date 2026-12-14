/**
 * Contact page content (CLAUDE.md §5).
 * The form posts to Formspree: GitHub Pages can't send email itself.
 */
import { CV_URL } from "./resume";

export const EMAIL = "ruiafonsor@outlook.com";
export const LINKEDIN_URL = "https://www.linkedin.com/in/rui-afonso-rodrigues-0a0225168/";
export const GITHUB_URL = "https://github.com/hpafonso";

/**
 * Formspree form ID (the part after /f/ in the form's endpoint).
 * While it's null the form still validates, but sending falls back to "email me instead".
 */
export const FORMSPREE_FORM_ID: string | null = "xnpvdwzk";

export const FORMSPREE_ENDPOINT = FORMSPREE_FORM_ID
  ? `https://formspree.io/f/${FORMSPREE_FORM_ID}`
  : null;

export type ContactLink = {
  label: string;
  value: string;
  href: string;
  /** Accessible name; the visible label + value when omitted. */
  ariaLabel: string;
  external?: boolean;
  download?: boolean;
};

export const CONTACT_LINKS: ContactLink[] = [
  { label: "EMAIL", value: EMAIL, href: `mailto:${EMAIL}`, ariaLabel: `Email: ${EMAIL}` },
  {
    label: "LINKEDIN",
    value: "Rui Afonso Rodrigues",
    href: LINKEDIN_URL,
    ariaLabel: "LinkedIn: Rui Afonso Rodrigues",
    external: true,
  },
  { label: "GITHUB", value: "hpafonso", href: GITHUB_URL, ariaLabel: "GitHub: hpafonso", external: true },
  ...(CV_URL
    ? [{ label: "CV", value: "Download PDF ⬇", href: CV_URL, ariaLabel: "CV: Download PDF", download: true }]
    : []),
];

/** Form limits, mirrored in the inputs and the validation messages. */
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;
export const NAME_MAX = 100;
