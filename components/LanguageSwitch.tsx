import { HTML_LANG, LANGS, localePath, type Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import styles from "./LanguageSwitch.module.css";

const NAMES: Record<Lang, string> = { en: "English", pt: "Português" };

/**
 * EN / PT links to the same page in each language. Plain <a>: each language has
 * its own root layout, so changing it is a full page load.
 */
export default function LanguageSwitch({ lang, path }: { lang: Lang; path: string }) {
  return (
    <nav aria-label={LAYOUT[lang].languageLabel}>
      <ul className={styles.list}>
        {LANGS.map((code) => (
          <li key={code}>
            <a
              href={localePath(code, path)}
              lang={HTML_LANG[code]}
              hrefLang={HTML_LANG[code]}
              className={code === lang ? `${styles.link} ${styles.active}` : styles.link}
              aria-current={code === lang ? "true" : undefined}
            >
              {code.toUpperCase()}
              <span className="sr-only"> {NAMES[code]}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
