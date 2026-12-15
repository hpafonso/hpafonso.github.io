import SiteDocument, { siteMetadata, siteViewport } from "@/components/SiteDocument";
import SiteFrame from "@/components/SiteFrame";

export const metadata = siteMetadata("en");
export const viewport = siteViewport;

/** Root layout of the English site. Each language has its own, so <html lang> is right in the static HTML. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument lang="en">
      <SiteFrame lang="en">{children}</SiteFrame>
    </SiteDocument>
  );
}
