import type { Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import styles from "./SiteFooter.module.css";

export default function SiteFooter({ lang }: { lang: Lang }) {
  return (
    <footer className={styles.footer}>
      <p className={styles.copy}>© 2026 AFONSO RODRIGUES · HPAFONSO.GITHUB.IO</p>
      <p className={styles.credits}>{LAYOUT[lang].footer}</p>
    </footer>
  );
}
