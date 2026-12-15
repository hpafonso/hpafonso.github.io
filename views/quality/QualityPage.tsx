import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import type { Lang } from "@/content/i18n";
import { QUALITY } from "@/content/quality";
import QualityResults from "./QualityResults";
import styles from "./quality.module.css";

export const qualityMetadata = (lang: Lang): Metadata =>
  pageMetadata({ lang, ...QUALITY[lang].meta, path: "/quality/" });

export default function QualityPage({ lang }: { lang: Lang }) {
  const t = QUALITY[lang];

  return (
    <main id="main" className={`page page--narrow ${styles.quality}`}>
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">{t.kicker}</p>
          <h1 className={styles.heading}>{t.title}</h1>
        </div>
        <p className={styles.introText}>
          {t.intro}
        </p>
      </section>

      <QualityResults lang={lang} />
    </main>
  );
}
