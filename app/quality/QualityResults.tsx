"use client";

import { useEffect, useState } from "react";
import PixelSprite from "@/components/PixelSprite";
import SpeechBubble from "@/components/SpeechBubble";
import {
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
export default function QualityResults() {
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
  const date = data ? formatRunDate(data.startedAt) : null;

  const tiles = [
    { label: "RESULT", value: data ? (green ? "ALL GREEN" : "RED") : state.kind === "loading" ? "…" : "NO DATA" },
    { label: "TESTS", value: data ? String(data.tests) : placeholder },
    { label: "DURATION", value: data ? formatDuration(data.durationMs) : placeholder },
    { label: "LAST RUN", value: date ? date.day : placeholder, detail: date?.detail },
  ];

  return (
    <div className={styles.results} aria-busy={state.kind === "loading"}>
      <section aria-label="Latest test run">
        <ul className={styles.tiles}>
          {tiles.map((tile) => (
            <li key={tile.label} className={`panel ${styles.tile}`} data-tile={tile.label}>
              <p className={styles.tileLabel}>{tile.label}</p>
              <p className={`${styles.tileValue} ${tile.label === "RESULT" && data && !green ? styles.red : ""}`}>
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
            <caption className="sr-only">Playwright suites in the latest run</caption>
            <thead>
              <tr>
                <th scope="col" className={styles.colSuite}>SUITE</th>
                <th scope="col" className={styles.colFile}>SPEC FILE</th>
                <th scope="col" className={styles.colTests}>TESTS</th>
                <th scope="col" className={styles.colStatus}>STATUS</th>
              </tr>
            </thead>
            <tbody>
              {data ? (
                sortSuites(data.suites).map((suite) => {
                  const pass = suite.failed === 0;
                  return (
                    <tr key={suite.file}>
                      <th scope="row">
                        {suiteName(suite.file)}
                        {/* Phone width: the file sits under the suite name instead of in its own column. */}
                        <span className={styles.fileInline} aria-hidden="true">
                          {suite.file}
                        </span>
                      </th>
                      <td className={styles.file}>{suite.file}</td>
                      <td className={styles.num}>{suite.tests}</td>
                      <td className={styles.num}>
                        <span className={`chip chip--pass ${pass ? "" : styles.failChip}`}>
                          {pass ? "PASS" : "FAIL"}
                        </span>
                      </td>
                    </tr>
                  );
                })
              ) : (
                <tr>
                  <td colSpan={4} className={styles.empty}>
                    {state.kind === "loading"
                      ? "Loading the latest run…"
                      : "No test run is recorded in this build. CI adds the results when it deploys."}
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
        {data && (
          <p className={styles.note}>
            Each test runs at desktop and phone width
            {data.skipped ? `; ${data.skipped} checks only apply to one width and are skipped on the other` : ""}.
            {data.run || data.commit ? " From " : ""}
            {data.run && (
              <a href={data.run.url} target="_blank" rel="noopener noreferrer">
                GitHub Actions run{data.run.number ? ` #${data.run.number}` : ""}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            )}
            {data.run && data.commit ? " on commit " : data.commit ? "commit " : ""}
            {data.commit && (
              <a href={data.commit.url} target="_blank" rel="noopener noreferrer">
                <code>{data.commit.sha.slice(0, 7)}</code>
                <span className="sr-only"> (opens in a new tab)</span>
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
                ? "All green! Deploy unlocked."
                : "Bugs found! Deploy locked."
              : state.kind === "loading"
                ? "Loading save data…"
                : "No save data yet."}
          </SpeechBubble>
        </div>
        {data && (
          <a href={REPORT_URL} className="btn">
            OPEN FULL REPORT<span aria-hidden="true">&nbsp;▶</span>
          </a>
        )}
      </section>
    </div>
  );
}
