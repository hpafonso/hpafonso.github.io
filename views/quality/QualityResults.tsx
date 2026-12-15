"use client";

import { useEffect, useState } from "react";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import type { Lang } from "@/content/i18n";
import { LAYOUT } from "@/content/layout";
import {
  QUALITY,
  REPORT_URL,
  RESULTS_URL,
  formatDuration,
  formatRunDate,
  isQualitySummary,
  sortSuites,
  suiteName,
  type QualitySummary,
} from "@/content/quality";
import styles from "./quality.module.css";

type State = { kind: "loading" } | { kind: "missing" } | { kind: "ready"; data: QualitySummary };

/**
 * Loads the summary CI wrote for this deploy and renders the tiles, the suite
 * table and the ghost. The file is added after the tests pass, so the page that
 * was tested is exactly the page that ships.
 */
export default function QualityResults({ lang }: { lang: Lang }) {
  const t = QUALITY[lang];
  const { newTab } = LAYOUT[lang];
  const [state, setState] = useState<State>({ kind: "loading" });

  useEffect(() => {
    let active = true;
    fetch(RESULTS_URL, { cache: "no-store" })
      .then((response) => (response.ok ? response.json() : null))
      .then((data: unknown) => {
        if (active) setState(isQualitySummary(data) ? { kind: "ready", data } : { kind: "missing" });
      })
      .catch(() => active && setState({ kind: "missing" }));
    return () => {
      active = false;
    };
  }, []);

  const data = state.kind === "ready" ? state.data : null;
  const green = data?.result === "pass";
  const placeholder = state.kind === "loading" ? "…" : "—";
  const date = data ? formatRunDate(data.startedAt, lang) : null;

  const tiles = [
    { id: "RESULT", label: t.tiles.result, value: data ? (green ? t.green : t.red) : state.kind === "loading" ? "…" : t.noData },
    { id: "TESTS", label: t.tiles.tests, value: data ? String(data.tests) : placeholder },
    { id: "DURATION", label: t.tiles.duration, value: data ? formatDuration(data.durationMs) : placeholder },
    { id: "LAST RUN", label: t.tiles.lastRun, value: date ? date.day : placeholder, detail: date?.detail },
  ];

  return (
    <div className={styles.results} aria-busy={state.kind === "loading"}>
      <section aria-label={t.latestRun}>
        <ul className={styles.tiles}>
          {tiles.map((tile) => (
            <li key={tile.id} className={`panel ${styles.tile}`} data-tile={tile.id}>
              <p className={styles.tileLabel}>{tile.label}</p>
              <p className={`${styles.tileValue} ${tile.id === "RESULT" && data && !green ? styles.red : ""}`}>
                {tile.value}
              </p>
              {tile.detail && <p className={styles.tileDetail}>{tile.detail}</p>}
            </li>
          ))}
        </ul>
      </section>

      <div className={styles.tableBlock}>
        <div className={styles.tableFrame}>
          <table className={styles.table}>
            <caption className="sr-only">{t.caption}</caption>
            <thead>
              <tr>
                <th scope="col" className={styles.colSuite}>{t.columns.suite}</th>
                <th scope="col" className={styles.colFile}>{t.columns.file}</th>
                <th scope="col" className={styles.colTests}>{t.columns.tests}</th>
                <th scope="col" className={styles.colStatus}>{t.columns.status}</th>
              </tr>
            </thead>
            <tbody>
              {data ? (
                sortSuites(data.suites).map((suite) => {
                  const pass = suite.failed === 0;
                  return (
                    <tr key={suite.file}>
                      <th scope="row">
                        {suiteName(suite.file, lang)}
                        {/* Phone width: the file sits under the suite name instead of in its own column. */}
                        <span className={styles.fileInline} aria-hidden="true">
                          {suite.file}
                        </span>
                      </th>
                      <td className={styles.file}>{suite.file}</td>
                      <td className={styles.num}>{suite.tests}</td>
                      <td className={styles.num}>
                        <span className={`chip chip--pass ${pass ? "" : styles.failChip}`}>
                          {pass ? t.pass : t.fail}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className={styles.empty}>
                    {state.kind === "loading"
                      ? t.tableLoading
                      : t.tableMissing}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {data && (
          <p className={styles.note}>
            {t.widths}
            {data.skipped ? t.skipped(data.skipped) : ""}.
            {data.run ? ` ${t.from} ` : data.commit ? ` ${t.fromCommit} ` : ""}
            {data.run && (
              <a href={data.run.url} target="_blank" rel="noopener noreferrer">
                {t.run(data.run.number)}
                <span className="sr-only"> {newTab}</span>
              </a>
            )}
            {data.run && data.commit ? ` ${t.onCommit} ` : ""}
            {data.commit && (
              <a href={data.commit.url} target="_blank" rel="noopener noreferrer">
                <code>{data.commit.sha.slice(0, 7)}</code>
                <span className="sr-only"> {newTab}</span>
              </a>
            )}
            {data.run || data.commit ? "." : ""}
          </p>
        )}
      </div>

      <section className={styles.footerRow}>
        <div className={styles.mascot}>
          <PixelSprite pose={data && !green ? "mischievous" : data ? "happy" : "curious"} alt="" bob />
          <SpeechBubble className={styles.bubble}>
            {data
              ? green
                ? t.bubbleGreen
                : t.bubbleRed
              : state.kind === "loading"
                ? t.bubbleLoading
                : t.bubbleMissing}
          </SpeechBubble>
        </div>
        {data && (
          <a href={REPORT_URL} className="btn">
            {t.report}<span aria-hidden="true">&nbsp;▶</span>
          </a>
        )}
      </section>
    </div>
  );
}
