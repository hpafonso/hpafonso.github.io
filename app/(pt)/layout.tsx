import SiteDocument, { siteMetadata, siteViewport } from "@/components/SiteDocument";
import SiteFrame from "@/components/SiteFrame";

export const metadata = siteMetadata("pt");
export const viewport = siteViewport;

/** Root layout of the Portuguese site. Each language has its own, so <html lang> is right in the static HTML. */
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <SiteDocument lang="pt">
      <SiteFrame lang="pt">{children}</SiteFrame>
    </SiteDocument>
  );
}
