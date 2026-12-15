import type { Metadata } from "next";
import Link from "next/link";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import { FEATURED_STACK, HOME } from "@/content/home";
import { localePath, type Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import { albergueScreenshots } from "@/content/projects";
import { pageMetadata } from "@/content/site";
import styles from "./home.module.css";

export const homeMetadata = (lang: Lang): Metadata => pageMetadata({ lang, ...HOME[lang].meta, path: "/" });

export default function HomePage({ lang }: { lang: Lang }) {
  const t = HOME[lang];
  const screenshot = albergueScreenshots(lang).desktop;

  return (
    <main id="main" className={`page ${styles.home}`}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroText}>
          <p className={`kicker ${styles.heroKicker}`}>
            {t.kicker}{" "}
            <span className="blink" aria-hidden="true">
              _
            </span>
          </p>
          <h1 id="hero-title" className={styles.heroTitle}>
            {t.headline[0]}
            <br />
            <span className={styles.accent}>{t.headline[1]}</span>
            <br />
            {t.headline[2]}
          </h1>
          <p className={styles.intro}>
            {t.intro}
          </p>
          <div className={styles.actions}>
            <Link href={localePath(lang, "/projects/")} className="btn">
              <span aria-hidden="true">▶&nbsp;</span>
              {t.start}
            </Link>
            <Link href={localePath(lang, "/resume/")} className="btn btn--outline">
              {t.resume}
            </Link>
          </div>
        </div>

        <div className={styles.heroArt}>
          <SpeechBubble className={styles.heroBubble}>{t.heroBubble}</SpeechBubble>
          <PixelSprite
            pose="net"
            scale={6}
            alt={t.heroAlt}
            bob
            className={styles.heroSprite}
          />
          <div className={styles.heroShadow} aria-hidden="true" />
        </div>
      </section>

      <section className={styles.stats} aria-label={t.statsLabel}>
        {t.stats.map(({ value, label }) => (
          <div key={value} className={`panel ${styles.stat}`}>
            <p className={styles.statValue}>{value}</p>
            <p className={styles.statLabel}>{label}</p>
          </div>
        ))}
      </section>

      <section className={styles.featured} aria-labelledby="featured-title">
        <div className={styles.featuredHeading}>
          <p className="kicker">{t.featuredKicker}</p>
          <h2 id="featured-title" className={styles.featuredTitle}>
            Albergue das Veigas
          </h2>
        </div>
        {/* The CTA link stretches over the whole card (see .stretched-link in globals.css). */}
        <div className={`panel card ${styles.featuredCard}`}>
          <div className={styles.screenshot}>
            <img
              src={screenshot.src}
              alt={screenshot.alt}
              width={screenshot.width}
              height={screenshot.height}
              loading="lazy"
            />
          </div>
          <div className={styles.featuredBody}>
            <p className={styles.featuredBlurb}>
              {t.featuredBlurb}
            </p>
            <ul className={styles.chips} aria-label={t.stackLabel}>
              {FEATURED_STACK.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
            <Link href={localePath(lang, "/projects/albergue/")} className={`stretched-link ${styles.featuredCta}`}>
              {t.featuredCta}<span aria-hidden="true"> ▶</span>
              <span className="sr-only"> (Albergue das Veigas)</span>
            </Link>
          </div>
        </div>
      </section>

      <section className={`mascot-row ${styles.tip}`} aria-label={LAYOUT[lang].tipLabel}>
        <PixelSprite pose="mischievous" alt="" bob />
        <SpeechBubble className={styles.tipBubble}>
          {t.tip} <Link href={localePath(lang, "/quality/")}>{t.tipLink}</Link>
        </SpeechBubble>
      </section>
    </main>
  );
}
