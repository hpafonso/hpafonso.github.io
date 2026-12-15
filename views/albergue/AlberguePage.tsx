import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import Link from "next/link";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import { localePath, type Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import { ALBERGUE, ALBERGUE_LIVE_URL, albergueScreenshots } from "@/content/projects";
import styles from "./albergue.module.css";

export const albergueMetadata = (lang: Lang): Metadata =>
  pageMetadata({ lang, title: "Albergue das Veigas", ...ALBERGUE[lang].meta, path: "/projects/albergue/" });

export default function AlberguePage({ lang }: { lang: Lang }) {
  const t = ALBERGUE[lang];
  const { labels } = t;
  const { desktop, mobile, report } = albergueScreenshots(lang);

  return (
    <main id="main" className={`page page--narrow ${styles.study}`}>
      <Link href={localePath(lang, "/projects/")} className={styles.back}>
        <span aria-hidden="true">◀&nbsp;</span>
        {labels.back}
      </Link>

      <section className={styles.header}>
        <p className="kicker">{labels.kicker}</p>
        <h1 className={styles.title}>Albergue das Veigas</h1>
        <p className={styles.summary}>{t.summary}</p>
        <div className={styles.actions}>
          <a href={ALBERGUE_LIVE_URL} className="btn" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">▶&nbsp;</span>
            {labels.visit}
            <span className="sr-only"> {LAYOUT[lang].newTab}</span>
          </a>
          <Link href={localePath(lang, "/quality/")} className="btn btn--outline">
            {labels.results}
          </Link>
        </div>
      </section>

      <div className={styles.mainShot}>
        <img src={desktop.src} alt={desktop.alt} width={desktop.width} height={desktop.height} />
      </div>

      <section className={styles.facts} aria-label={labels.facts}>
        <div className={`panel ${styles.fact}`}>
          <h2 className={styles.factLabel}>{labels.role}</h2>
          <p>{t.role}</p>
        </div>
        <div className={`panel ${styles.fact}`}>
          <h2 className={styles.factLabel}>{labels.status}</h2>
          <p>{t.status}</p>
        </div>
        <div className={`panel ${styles.fact}`}>
          <h2 className={styles.factLabel}>{labels.timeline}</h2>
          <p>{t.timeline}</p>
        </div>
      </section>

      <div className={styles.columns}>
        <section className={styles.column} aria-labelledby="brief-title">
          <h2 id="brief-title" className={styles.sectionTitle}>
            {labels.brief}
          </h2>
          <p className={styles.prose}>{t.brief}</p>
        </section>
        <section className={styles.column} aria-labelledby="built-title">
          <h2 id="built-title" className={styles.sectionTitle}>
            {labels.built}
          </h2>
          {t.built.map((paragraph) => (
            <p key={paragraph} className={styles.prose}>
              {paragraph}
            </p>
          ))}
        </section>
      </div>

      <section className={styles.stack} aria-labelledby="stack-title">
        <h2 id="stack-title" className={styles.sectionTitle}>
          {labels.stack}
        </h2>
        <ul className={styles.stackList}>
          {t.stack.map((tech) => (
            <li key={tech} className={styles.stackChip}>
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section className={`panel ${styles.testing}`} aria-labelledby="testing-title">
        <h2 id="testing-title" className={styles.sectionTitle}>
          {labels.testing}
        </h2>
        <ol className={styles.steps}>
          {t.testing.map((step, i) => (
            <li key={step.title} className={styles.step}>
              <span className={styles.stepNumber} aria-hidden="true">
                {i + 1}
              </span>
              <div className={styles.stepText}>
                <h3 className={styles.stepTitle}>{step.title}</h3>
                <p>{step.text}</p>
              </div>
            </li>
          ))}
        </ol>
      </section>

      <section className={styles.gallery} aria-label={labels.gallery}>
        <div className={styles.shot}>
          <img
            src={mobile.src}
            alt={mobile.alt}
            width={mobile.width}
            height={mobile.height}
            loading="lazy"
            className={styles.phoneShot}
          />
        </div>
        <figure className={`${styles.shot} ${styles.reportFigure}`}>
          <img
            src={report.src}
            alt={report.alt}
            width={report.width}
            height={report.height}
            loading="lazy"
            className={styles.reportShot}
          />
          <dl className={styles.reportStats}>
            {t.report.map(({ value, label }) => (
              <div key={label}>
                <dt>{label}</dt>
                <dd>{value}</dd>
              </div>
            ))}
          </dl>
          <figcaption className={styles.reportCaption}>
            {labels.reportCaption}
          </figcaption>
        </figure>
      </section>

      <section className="mascot-row" aria-label={labels.clear}>
        <PixelSprite pose="net" alt="" bob />
        <SpeechBubble className={styles.bubble}>{t.clear}</SpeechBubble>
      </section>
    </main>
  );
}
