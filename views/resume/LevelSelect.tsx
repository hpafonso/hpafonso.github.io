"use client";

import { useState } from "react";
import PixelSprite from "@/components/PixelSprite";
import type { Lang } from "@/content/i18n";
import { DEFAULT_LEVEL, RESUME } from "@/content/resume";
import styles from "./resume.module.css";

/** World-map level select: picking a level card updates the RPG dialog box below it. */
export default function LevelSelect({ lang }: { lang: Lang }) {
  const t = RESUME[lang];
  const levels = t.levels;
  const [selectedId, setSelectedId] = useState(DEFAULT_LEVEL);
  const current = levels.find((level) => level.id === selectedId) ?? levels[0];

  return (
    <section className={styles.map} aria-label={t.mapLabel}>
      <div className={styles.path} aria-hidden="true" />
      <ul className={styles.levels}>
        {levels.map((level) => {
          const selected = level.id === selectedId;
          const classes = [
            styles.level,
            level.locked && styles.locked,
            selected && styles.selected,
          ]
            .filter(Boolean)
            .join(" ");
          return (
            <li key={level.id}>
              <button
                type="button"
                className={classes}
                aria-pressed={selected}
                aria-controls="level-dialog"
                onClick={() => setSelectedId(level.id)}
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
        <PixelSprite pose="mischievous" alt="" bob />
        <div
          id="level-dialog"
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
