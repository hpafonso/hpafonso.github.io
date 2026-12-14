import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import Link from "next/link";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import { ALBERGUE, ALBERGUE_LIVE_URL, ALBERGUE_SCREENSHOTS } from "@/content/projects";
import styles from "./albergue.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Albergue das Veigas",
  description:
    "Case study: a booking site and phone-first back office for a family albergue on the Camino de Santiago, built with Next.js and Supabase, tested with Playwright.",
  path: "/projects/albergue/",
});

export default function AlbergueCaseStudy() {
  const { desktop, mobile, report } = ALBERGUE_SCREENSHOTS;

  return (
    <main id="main" className={`page page--narrow ${styles.study}`}>
      <Link href="/projects/" className={styles.back}>
        <span aria-hidden="true">◀&nbsp;</span>BACK TO PROJECTS
      </Link>

      <section className={styles.header}>
        <p className="kicker">CASE STUDY · WORLD 1</p>
        <h1 className={styles.title}>Albergue das Veigas</h1>
        <p className={styles.summary}>{ALBERGUE.summary}</p>
        <div className={styles.actions}>
          <a href={ALBERGUE_LIVE_URL} className="btn" target="_blank" rel="noopener noreferrer">
            <span aria-hidden="true">▶&nbsp;</span>VISIT LIVE SITE
            <span className="sr-only"> (opens in a new tab)</span>
          </a>
          <Link href="/quality/" className="btn btn--outline">
            SEE TEST RESULTS
          </Link>
        </div>
      </section>

      <div className={styles.mainShot}>
        <img src={desktop.src} alt={desktop.alt} width={desktop.width} height={desktop.height} />
      </div>

      <section className={styles.facts} aria-label="Project facts">
        <div className={`panel ${styles.fact}`}>
          <h2 className={styles.factLabel}>MY ROLE</h2>
          <p>{ALBERGUE.role}</p>
        </div>
        <div className={`panel ${styles.fact}`}>
          <h2 className={styles.factLabel}>STATUS</h2>
          <p>{ALBERGUE.status}</p>
        </div>
        <div className={`panel ${styles.fact}`}>
          <h2 className={styles.factLabel}>TIMELINE</h2>
          <p>{ALBERGUE.timeline}</p>
        </div>
      </section>

      <div className={styles.columns}>
        <section className={styles.column} aria-labelledby="brief-title">
          <h2 id="brief-title" className={styles.sectionTitle}>
            THE BRIEF
          </h2>
          <p className={styles.prose}>{ALBERGUE.brief}</p>
        </section>
        <section className={styles.column} aria-labelledby="built-title">
          <h2 id="built-title" className={styles.sectionTitle}>
            WHAT I BUILT
          </h2>
          {ALBERGUE.built.map((paragraph) => (
            <p key={paragraph} className={styles.prose}>
              {paragraph}
            </p>
          ))}
        </section>
      </div>

      <section className={styles.stack} aria-labelledby="stack-title">
        <h2 id="stack-title" className={styles.sectionTitle}>
          STACK
        </h2>
        <ul className={styles.stackList}>
          {ALBERGUE.stack.map((tech) => (
            <li key={tech} className={styles.stackChip}>
              {tech}
            </li>
          ))}
        </ul>
      </section>

      <section className={`panel ${styles.testing}`} aria-labelledby="testing-title">
        <h2 id="testing-title" className={styles.sectionTitle}>
          HOW I TESTED IT
        </h2>
        <ol className={styles.steps}>
          {ALBERGUE.testing.map((step, i) => (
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

      <section className={styles.gallery} aria-label="More screenshots">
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
          <figcaption className={styles.reportCaption}>
            The albergue&apos;s own Playwright suite, at desktop and phone size: every test green.
          </figcaption>
        </figure>
      </section>

      <section className="mascot-row" aria-label="World 1 clear">
        <PixelSprite pose="net" alt="" bob />
        <SpeechBubble className={styles.bubble}>{ALBERGUE.clear}</SpeechBubble>
      </section>
    </main>
  );
}
