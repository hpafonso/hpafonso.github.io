import type { Metadata } from "next";

/** Site-wide facts used in metadata (CLAUDE.md §2). */
export const SITE_URL = "https://hpafonso.github.io";
export const SITE_NAME = "Rui Rodrigues · QA Analyst";

/** Shared Open Graph / Twitter card image: 1200×630, made by scripts/capture-og-image.mjs. */
export const OG_IMAGE = {
  url: "/og-image.png",
  width: 1200,
  height: 630,
  alt: "Rui Rodrigues, QA Analyst: “I find bugs before users do.” beside the hooded ghost mascot holding a bug net",
};

type PageMeta = {
  /** Page title; the layout adds " · Rui Rodrigues". Omit for the home page. */
  title?: string;
  description: string;
  /** Path with trailing slash, e.g. "/resume/". */
  path: string;
};

/**
 * Title, description, canonical URL and Open Graph / Twitter tags for one page.
 * Next.js replaces (not merges) a parent's openGraph in each page, so every page
 * builds the full set here.
 */
export function pageMetadata({ title, description, path }: PageMeta): Metadata {
  const fullTitle = title ? `${title} · Rui Rodrigues` : SITE_NAME;
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: path },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      locale: "en_GB",
      url: path,
      title: fullTitle,
      description,
      images: [OG_IMAGE],
    },
    twitter: {
      card: "summary_large_image",
      title: fullTitle,
      description,
      images: [OG_IMAGE.url],
    },
  };
}
