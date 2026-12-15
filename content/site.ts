import type { Metadata } from "next";
import { HTML_LANG, localePath, type Lang } from "./i18n";

/** Site-wide facts used in metadata (CLAUDE.md §2). */
export const SITE_URL = "https://hpafonso.github.io";
export const SITE_NAME = "Afonso Rodrigues · QA Analyst";

/** Shared Open Graph / Twitter card image: 1200×630, made by scripts/capture-og-image.mjs. */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
};

const OG_ALT: Record<Lang, string> = {
  en: "Afonso Rodrigues, QA Analyst: “I find bugs before users do.” beside the hooded ghost mascot holding a bug net",
  pt: "Afonso Rodrigues, QA Analyst: “I find bugs before users do.” ao lado da mascote, um fantasma encapuzado com uma rede de apanhar bugs",
};
const OG_LOCALE: Record<Lang, string> = { en: "en_GB", pt: "pt_PT" };

/** hreflang links: the same page in each language. English is the default. */
export function languageAlternates(path: string, base = ""): Record<string, string> {
  return {
    [HTML_LANG.en]: `${base}${localePath("en", path)}`,
    [HTML_LANG.pt]: `${base}${localePath("pt", path)}`,
    "x-default": `${base}${localePath("en", path)}`,
  };
}

type PageMeta = {
  lang: Lang;
  /** Page title; the layout adds " · Afonso Rodrigues". Omit for the home page. */
  title?: string;
  description: string;
  /** Path with trailing slash and no language, e.g. "/resume/". */
  path: string;
};

/**
 * Title, description, canonical URL and Open Graph / Twitter tags for one page.
 * Next.js replaces (not merges) a parent's openGraph in each page, so every page
 * builds the full set here.
 */
export function pageMetadata({ lang, title, description, path }: PageMeta): Metadata {
  const fullTitle = title ? `${title} · Afonso Rodrigues` : SITE_NAME;
  const url = localePath(lang, path);
  const image = { ...OG_IMAGE, alt: OG_ALT[lang] };
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: url, languages: languageAlternates(path) },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: OG_LOCALE[lang],
      alternateLocale: OG_LOCALE[lang === "en" ? "pt" : "en"],
      url,
      title: fullTitle,
      description,
      images: [image],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
