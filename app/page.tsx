import Link from "next/link";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import styles from "./home.module.css";

const STATS = [
  { value: "6+ YRS", label: "Hands-on QA experience" },
  { value: "E2E · BDD", label: "Regression, acceptance, smoke & Gherkin scenarios" },
  { value: "CI ✓", label: "This site runs Playwright tests before every deploy" },
];

const FEATURED_STACK = ["NEXT.JS", "SUPABASE", "PLAYWRIGHT"];

export default function Home() {
  return (
    <main id="main" className={`page ${styles.home}`}>
      <section className={styles.hero} aria-labelledby="hero-title">
        <div className={styles.heroText}>
          <p className={`kicker ${styles.heroKicker}`}>
            PLAYER 1 · PORTO, PORTUGAL{" "}
            <span className="blink" aria-hidden="true">
              _
            </span>
          </p>
          <h1 id="hero-title" className={styles.heroTitle}>
            Hi, I&apos;m Rui.
            <br />
            <span className={styles.accent}>I find bugs</span>
            <br />
            before users do.
          </h1>
          <p className={styles.intro}>
            QA Analyst since 2020. I test web and retail systems for a living, and I build my own
            products with AI-assisted development, then test them properly.
          </p>
          <div className={styles.actions}>
            <Link href="/projects/" className="btn">
              <span aria-hidden="true">▶&nbsp;</span>PRESS START
            </Link>
            <Link href="/resume/" className="btn btn--outline">
              VIEW RESUME
            </Link>
          </div>
        </div>

        <div className={styles.heroArt}>
          <SpeechBubble className={styles.heroBubble}>Bugs, beware.</SpeechBubble>
          <PixelSprite
            pose="net"
            scale={6}
            alt="Hooded ghost mascot holding a bug net"
            bob
            className={styles.heroSprite}
          />
          <div className={styles.heroShadow} aria-hidden="true" />
        </div>
      </section>

      <section className={styles.stats} aria-label="At a glance">
        {STATS.map(({ value, label }) => (
          <div key={value} className={`panel ${styles.stat}`}>
            <p className={styles.statValue}>{value}</p>
            <p className={styles.statLabel}>{label}</p>
          </div>
        ))}
      </section>

      <section className={styles.featured} aria-labelledby="featured-title">
        <div className={styles.featuredHeading}>
          <p className="kicker">FEATURED PROJECT</p>
          <h2 id="featured-title" className={styles.featuredTitle}>
            Albergue das Veigas
          </h2>
        </div>
        <Link
          href="/projects/albergue/"
          className={`panel card ${styles.featuredCard}`}
          aria-label="Albergue das Veigas: play case study"
        >
          {/* Placeholder until Rui provides the real screenshot (Phase 6 / Phase 9). */}
          <div className={styles.screenshot} data-picture-slot>
            Albergue site screenshot
          </div>
          <div className={styles.featuredBody}>
            <p className={styles.featuredBlurb}>
              Website for my family&apos;s albergue (hostel), with email verification codes and a
              database behind it. Built with Claude Code, tested with Playwright.
            </p>
            <ul className={styles.chips} aria-label="Stack">
              {FEATURED_STACK.map((tech) => (
                <li key={tech} className="chip">
                  {tech}
                </li>
              ))}
            </ul>
            <span className={styles.featuredCta}>PLAY CASE STUDY ▶</span>
          </div>
        </Link>
      </section>

      <section className={`mascot-row ${styles.tip}`} aria-label="Tip">
        <PixelSprite pose="mischievous" alt="" bob />
        <SpeechBubble className={styles.tipBubble}>
          Psst… every page on this site is covered by automated tests.{" "}
          <Link href="/quality/">Check the Quality Log ▶</Link>
        </SpeechBubble>
      </section>
    </main>
  );
}
