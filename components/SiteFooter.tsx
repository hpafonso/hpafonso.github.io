import styles from "./SiteFooter.module.css";

export default function SiteFooter() {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>© 2026 RUI RODRIGUES · HPAFONSO.GITHUB.IO</p>
      <p className={styles.credits}>
        Built with Next.js &amp; Claude Code · Tested with Playwright on every deploy
      </p>
    </footer>
  );
}
