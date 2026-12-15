/**
 * Contact page content (CLAUDE.md §5).
 * The form posts to Formspree: GitHub Pages can't send email itself.
 */
import type { Lang } from "./i18n";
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
  external?: boolean;
  download?: boolean;
};

/** Form limits, mirrored in the inputs and the validation messages. */
export const MESSAGE_MIN = 10;
export const MESSAGE_MAX = 5000;
export const NAME_MAX = 100;

const en = {
  meta: {
    title: "Contact",
    description:
      "Get in touch with Afonso Rodrigues, QA Analyst in Porto: send a message, or find him by email, LinkedIn or GitHub.",
  },
  kicker: "GAME OVER? NOT YET.",
  title: "CONTINUE?",
  intro: "Looking for a QA Analyst who also understands how products get built? Let's talk.",
  asideLabel: "Other ways to reach me",
  bubble: "I'll float your message straight to Afonso's inbox.",
  cvValue: "Download PDF",
  form: {
    title: "SEND A MESSAGE",
    name: "YOUR NAME",
    namePlaceholder: "Jane Doe",
    email: "YOUR EMAIL",
    emailPlaceholder: "jane@company.com",
    message: "MESSAGE",
    messagePlaceholder: "Hi Afonso, …",
    send: "SEND MESSAGE",
    sending: "SENDING…",
    sentTitle: "MESSAGE SENT ✓",
    sentText: "Thanks! I'll get back to you soon.",
    failedTitle: "MESSAGE NOT SENT.",
    /** Goes around the email link. */
    failedText: ["Something went wrong on the way. Please email me at ", " instead."],
  },
  errors: {
    nameMissing: "Please enter your name.",
    nameLong: `Please keep your name under ${NAME_MAX} characters.`,
    emailMissing: "Please enter your email.",
    emailInvalid: "Please enter a valid email, like jane@company.com.",
    messageMissing: "Please write a message.",
    messageShort: `Please write at least ${MESSAGE_MIN} characters.`,
    messageLong: `Please keep your message under ${MESSAGE_MAX} characters.`,
  },
};

const pt: typeof en = {
  meta: {
    title: "Contacto",
    description:
      "Fale com Afonso Rodrigues, QA Analyst no Porto: envie uma mensagem ou encontre-o por email, no LinkedIn ou no GitHub.",
  },
  kicker: "GAME OVER? AINDA NÃO.",
  title: "CONTINUAR?",
  intro: "Procura um QA Analyst que também perceba como se constroem produtos? Vamos falar.",
  asideLabel: "Outras formas de contacto",
  bubble: "Levo a sua mensagem a flutuar até à caixa de entrada do Afonso.",
  cvValue: "Descarregar PDF (em inglês)",
  form: {
    title: "ENVIAR MENSAGEM",
    name: "NOME",
    namePlaceholder: "Maria Silva",
    email: "EMAIL",
    emailPlaceholder: "maria@empresa.pt",
    message: "MENSAGEM",
    messagePlaceholder: "Olá Afonso, …",
    send: "ENVIAR",
    sending: "A ENVIAR…",
    sentTitle: "MENSAGEM ENVIADA ✓",
    sentText: "Obrigado! Respondo em breve.",
    failedTitle: "A MENSAGEM NÃO FOI ENVIADA.",
    failedText: ["Algo correu mal pelo caminho. Em alternativa, escreva-me para ", "."],
  },
  errors: {
    nameMissing: "Indique o seu nome.",
    nameLong: `O nome deve ter menos de ${NAME_MAX} caracteres.`,
    emailMissing: "Indique o seu email.",
    emailInvalid: "Indique um email válido, como maria@empresa.pt.",
    messageMissing: "Escreva uma mensagem.",
    messageShort: `Escreva pelo menos ${MESSAGE_MIN} caracteres.`,
    messageLong: `A mensagem deve ter menos de ${MESSAGE_MAX} caracteres.`,
  },
};

export const CONTACT: Record<Lang, typeof en> = { en, pt };

export function contactLinks(lang: Lang): ContactLink[] {
  return [
    { label: "EMAIL", value: EMAIL, href: `mailto:${EMAIL}` },
    { label: "LINKEDIN", value: "Afonso Rodrigues", href: LINKEDIN_URL, external: true },
    { label: "GITHUB", value: "hpafonso", href: GITHUB_URL, external: true },
    ...(CV_URL ? [{ label: "CV", value: CONTACT[lang].cvValue, href: CV_URL, download: true }] : []),
  ];
}
