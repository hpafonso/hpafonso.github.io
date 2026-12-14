"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { NAV_LINKS, isActive } from "./nav-links";
import styles from "./SiteNav.module.css";

export default function SiteNav() {
  const pathname = usePathname() ?? "/";

  return (
    <header className={styles.header}>
      <Link href="/" className={styles.brand} aria-label="Rui Rodrigues, QA Analyst: home">
        <img src="/logo_hpafonso.png" alt="" width={48} height={48} className={styles.logo} />
        <span className={styles.name}>
          RUI RODRIGUES
          <br />
          <span className={styles.role}>QA ANALYST</span>
        </span>
      </Link>
      <nav aria-label="Main">
        <ul className={styles.links}>
          {NAV_LINKS.map(({ href, label }) => {
            const active = isActive(href, pathname);
            return (
              <li key={href}>
                <Link
                  href={href}
                  className={active ? `${styles.link} ${styles.active}` : styles.link}
                  aria-current={active ? "page" : undefined}
                >
                  {active && <span aria-hidden="true">▶&nbsp;</span>}
                  {label}
                </Link>
              </li>
            );
          })}
        </ul>
      </nav>
    </header>
  );
}
