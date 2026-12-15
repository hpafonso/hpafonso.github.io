import type { Metadata } from "next";
import SiteDocument, { siteViewport } from "@/components/SiteDocument";
import { SITE_URL } from "@/content/site";
import NotFoundPage from "@/views/NotFoundPage";

// Next.js already marks the 404 page noindex. NotFoundPage sets the title.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
};
export const viewport = siteViewport;

/** 404: the static export writes it to out/404.html, which GitHub Pages serves for unknown paths. */
export default function GlobalNotFound() {
  return (
    <SiteDocument lang="en">
      <NotFoundPage />
    </SiteDocument>
  );
}
