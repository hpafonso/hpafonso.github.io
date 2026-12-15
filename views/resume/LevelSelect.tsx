"use client";

import { useLayoutEffect, useRef, useState, type CSSProperties } from "react";
import PixelSprite from "@/components/PixelSprite";
import type { Lang } from "@/content/i18n";
import { DEFAULT_LEVEL, RESUME } from "@/content/resume";
import styles from "./resume.module.css";

/** Same width as the stacked layout in resume.module.css. */
const STACKED = "(max-width: 900px)";
/** How much of the dialog must be on screen after a tap. */
const DIALOG_PEEK = 200;

const order = (n: number) => ({ "--order": n }) as CSSProperties;

/**
 * World-map level select: picking a level card updates the RPG dialog box.
 * The dialog sits below the row of cards or, once they stack, right under the
 * selected one (CSS `order`, so the markup is the same at every width).
 */
export default function LevelSelect({ lang }: { lang: Lang }) {
  const t = RESUME[lang];
  const levels = t.levels;
  const [selectedId, setSelectedId] = useState(DEFAULT_LEVEL);
  const tapped = useRef<{ card: HTMLElement; top: number } | null>(null);
  const dialog = useRef<HTMLDivElement>(null);

  function select(id: string, card: HTMLElement) {
    if (id !== selectedId) tapped.current = { card, top: card.getBoundingClientRect().top };
    setSelectedId(id);
  }

  // Stacked cards only: the dialog moving away can shift the tapped card, so put it
  // back where it was, then scroll if the dialog would open off screen.
  useLayoutEffect(() => {
    const tap = tapped.current;
    tapped.current = null;
    if (!tap || !dialog.current || !window.matchMedia(STACKED).matches) return;
    window.scrollBy({ top: tap.card.getBoundingClientRect().top - tap.top, behavior: "instant" });
    const box = dialog.current.getBoundingClientRect();
    if (box.top + Math.min(box.height, DIALOG_PEEK) > window.innerHeight) {
      const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
      window.scrollBy({
        top: tap.card.getBoundingClientRect().top - 16,
        behavior: reduced ? "instant" : "smooth",
      });
    }
  }, [selectedId]);

  const current = levels.find((level) => level.id === selectedId) ?? levels[0];

  return (
    <section className={styles.map} aria-label={t.mapLabel}>
      <div className={styles.path} aria-hidden="true" />
      <ul className={styles.levels}>
        {levels.map((level, i) => {
          const selected = level.id === selectedId;
          const classes = [
            styles.level,
            level.locked && styles.locked,
            selected && styles.selected,
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <li key={level.id} style={order(2 * i + 1)}>
              <button
                type="button"
                className={classes}
                aria-pressed={selected}
                aria-controls="level-dialog"
                onClick={(event) => select(level.id, event.currentTarget)}
              >
                <span className={styles.levelNumber}>{level.number}</span>
                <span className={styles.levelCompany}>{level.company}</span>
                <span className={styles.levelWhen}>{level.when}</span>
                <span className={styles.levelStatus}>
                  {selected ? (
                    <>
                      <span className={styles.levelArrow} aria-hidden="true">
                        ▼
                      </span>{" "}
                      {t.selected}
                    </>
                  ) : (
                    level.status
                  )}
                </span>
              </button>
            </li>
          );
        })}
      </ul>

      <div className={styles.dialogRow}>
        <PixelSprite pose="mischievous" alt="" bob className={styles.ghost} />
        <div
          id="level-dialog"
          ref={dialog}
          style={order(2 * levels.indexOf(current) + 2)}
          className={styles.dialog}
          role="region"
          aria-label={t.dialogLabel}
          aria-live="polite"
        >
          <p className={styles.dialogTitle}>
            {current.company} — {current.role}
          </p>
          <ul className={styles.dialogLines}>
            {current.lines.map((line) => (
              <li key={line}>
                <span aria-hidden="true">▸ </span>
                {line}
              </li>
            ))}
          </ul>
          <p className={`blink ${styles.dialogMore}`} aria-hidden="true">
            ▼
          </p>
        </div>
      </div>
    </section>
  );
}
