"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, splitPath, type Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import LanguageSwitch from "./LanguageSwitch";
import { NAV_LINKS, isActive } from "./nav-links";
import styles from "./SiteNav.module.css";

export default function SiteNav({ lang, notFound = false }: { lang: Lang; notFound?: boolean }) {
  const { path } = splitPath(usePathname() ?? "/");
  const t = LAYOUT[lang];

  return (
    <header className={styles.header}>
      <div className={styles.start}>
        <Link href={localePath(lang, "/")} className={styles.brand} aria-label={t.brandLabel}>
          <img src="/logo_hpafonso.png" alt="" width={48} height={48} className={styles.logo} />
          <span className={styles.name}>
            AFONSO RODRIGUES
            <br />
            <span className={styles.role}>QA ANALYST</span>
          </span>
        </Link>
        <LanguageSwitch lang={lang} path={notFound ? "/" : path} />
      </div>
      <nav aria-label={t.navLabel}>
        <ul className={styles.links}>
          {NAV_LINKS.map(({ href, key }) => {
            const active = !notFound && isActive(href, path);
            return (
              <li key={href}>
                <Link
                  href={localePath(lang, href)}
                  className={active ? `${styles.link} ${styles.active}` : styles.link}
                  aria-current={active ? "page" : undefined}
                >
                  {active && <span aria-hidden="true">▶&nbsp;</span>}
                  {t.nav[key]}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
