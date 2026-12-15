"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { localePath, splitPath, type Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import LanguageSwitch from "./LanguageSwitch";
import { NAV_LINKS, isActive } from "./nav-links";
import styles from "./SiteNav.module.css";

/**
 * Logo, language switch and main nav. At phone width the links sit in a panel that
 * the menu button opens over the page; on wider screens they're always visible.
 */
export default function SiteNav({ lang, notFound = false }: { lang: Lang; notFound?: boolean }) {
  const { path } = splitPath(usePathname() ?? "/");
  const t = LAYOUT[lang];
  const [open, setOpen] = useState(false);
  const header = useRef<HTMLElement>(null);
  const button = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      setOpen(false);
      button.current?.focus();
    };
    // A tap outside, or tabbing past the last link, closes the menu.
    const onLeave = (event: Event) => {
      if (!header.current?.contains(event.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("pointerdown", onLeave);
    document.addEventListener("focusin", onLeave);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("pointerdown", onLeave);
      document.removeEventListener("focusin", onLeave);
    };
  }, [open]);

  return (
    <header ref={header} className={styles.header}>
      {/* Without JavaScript the menu button can't work, so the links stay visible. */}
      <noscript>
        <style>{"#main-nav{display:block!important;position:static!important}#menu-button{display:none!important}"}</style>
      </noscript>
      <div className={styles.start}>
        <Link href={localePath(lang, "/")} className={styles.brand} aria-label={t.brandLabel}>
          <img src="/logo_hpafonso.png" alt="" width={48} height={48} className={styles.logo} />
          <span className={styles.name}>
            <span className={styles.firstName}>AFONSO</span> RODRIGUES
            <br />
            <span className={styles.role}>QA ANALYST</span>
          </span>
        </Link>
        <LanguageSwitch lang={lang} path={notFound ? "/" : path} />
        <button
          ref={button}
          id="menu-button"
          type="button"
          className={styles.menuButton}
          aria-label={t.menuLabel}
          aria-expanded={open}
          aria-controls="main-nav"
          onClick={() => setOpen(!open)}
        >
          <span className={styles.bars} aria-hidden="true" />
        </button>
      </div>
      <nav id="main-nav" aria-label={t.navLabel} className={open ? `${styles.nav} ${styles.open}` : styles.nav}>
        <ul className={styles.links}>
          {NAV_LINKS.map(({ href, key }) => {
            const active = !notFound && isActive(href, path);
            return (
              <li key={href}>
                <Link
                  href={localePath(lang, href)}
                  className={active ? `${styles.link} ${styles.active}` : styles.link}
                  aria-current={active ? "page" : undefined}
                  onClick={() => setOpen(false)}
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
