import { LAYOUT } from "@/content/layout";
import type { Lang } from "@/content/i18n";
import SiteFooter from "./SiteFooter";
import SiteNav from "./SiteNav";

type Props = {
  lang: Lang;
  /** On the 404 page no nav item is active, and the language links lead to the home pages. */
  notFound?: boolean;
  children: React.ReactNode;
};

/** Skip link, nav and footer around a page. */
export default function SiteFrame({ lang, notFound, children }: Props) {
  return (
    <>
      <a href="#main" className="skip-link">
        {LAYOUT[lang].skip}
      </a>
      <SiteNav lang={lang} notFound={notFound} />
      {children}
      <SiteFooter lang={lang} />
    </>
  );
}
