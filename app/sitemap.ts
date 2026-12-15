import type { MetadataRoute } from "next";
import { LANGS, localePath } from "@/content/i18n";
import { SITE_URL, languageAlternates } from "@/content/site";

export const dynamic = "force-static";

const PATHS = ["/", "/resume/", "/projects/", "/projects/albergue/", "/quality/", "/contact/"];

export default function sitemap(): MetadataRoute.Sitemap {
  return PATHS.flatMap((path) =>
    LANGS.map((lang) => ({
      url: `${SITE_URL}${localePath(lang, path)}`,
      alternates: { languages: languageAlternates(path, SITE_URL) },
    })),
  );
}
