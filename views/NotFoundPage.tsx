"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import PixelSprite from "@/components/PixelSprite";
import SiteFrame from "@/components/SiteFrame";
import SpeechBubble from "@/components/SpeechBubble";
import { HTML_LANG, localePath, splitPath, type Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";

/**
 * GitHub Pages serves one 404.html for every unknown path, so the file is in
 * English and switches to Portuguese in the browser under /pt/.
 */
export default function NotFoundPage() {
  const [lang, setLang] = useState<Lang>("en");
  const t = LAYOUT[lang].notFound;

  useEffect(() => {
    const { lang: wanted } = splitPath(window.location.pathname);
    if (wanted === "en") return;
    setLang(wanted);
    document.documentElement.lang = HTML_LANG[wanted];
  }, []);

  return (
    <SiteFrame lang={lang} notFound>
      {/* Not in the route's metadata, so it can change with the language. React moves it to <head>. */}
      <title>{t.documentTitle}</title>
      <main id="main" className="page page--narrow">
        <div className="not-found">
          <p className="kicker">{t.kicker}</p>
          <h1 className="title">{t.title}</h1>
          <p className="lead">{t.text}</p>
          <div className="not-found__actions">
            <Link href={localePath(lang, "/")} className="btn">
              <span aria-hidden="true">▶&nbsp;</span>
              {t.back}
            </Link>
            <Link href={localePath(lang, "/projects/")} className="btn btn--outline">
              {t.projects}
            </Link>
          </div>
        </div>
        <section className="mascot-row" aria-label={LAYOUT[lang].tipLabel}>
          <PixelSprite pose="curious" alt="" bob />
          <SpeechBubble>{t.bubble}</SpeechBubble>
        </section>
      </main>
    </SiteFrame>
  );
}
