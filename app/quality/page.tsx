import type { Metadata } from "next";
import { pageMetadata } from "@/content/site";
import QualityResults from "./QualityResults";
import styles from "./quality.module.css";

export const metadata: Metadata = pageMetadata({
  title: "Quality Log",
  description:
    "Live results of this site's Playwright suite: every push runs it in GitHub Actions, and the site only deploys when everything passes.",
  path: "/quality/",
});

export default function QualityPage() {
  return (
    <main id="main" className={`page page--narrow ${styles.quality}`}>
      <section className={styles.intro}>
        <div className={styles.introHeading}>
          <p className="kicker">SAVE DATA</p>
          <h1 className={styles.heading}>Quality log</h1>
        </div>
        <p className={styles.introText}>
          Every push runs this site&apos;s Playwright suite in GitHub Actions. It only deploys if everything
          passes.
        </p>
      </section>

      <QualityResults />
    </main>
  );
}
