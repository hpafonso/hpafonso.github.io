/**
 * Turns Playwright's JSON report into the small summary the Quality Log page shows
 * (served at /quality/results.json). Pure functions only, so the tests can import it;
 * the command-line entry point is scripts/quality-summary.mjs.
 */

/** Collects every test run (one per spec × project) under a file's suite tree. */
function collectTests(suite, into = []) {
  for (const spec of suite.specs ?? []) into.push(...spec.tests);
  for (const child of suite.suites ?? []) collectTests(child, into);
  return into;
}

function count(tests) {
  const ran = tests.filter((t) => t.status !== "skipped");
  return {
    tests: ran.length,
    passed: ran.filter((t) => t.status === "expected").length,
    flaky: ran.filter((t) => t.status === "flaky").length,
    failed: ran.filter((t) => t.status === "unexpected").length,
    skipped: tests.length - ran.length,
  };
}

/** @param {any} report Playwright JSON report. @param {Record<string, string | undefined>} env */
export function summarise(report, env = {}) {
  const suites = report.suites.map((suite) => ({ file: suite.file, ...count(collectTests(suite)) }));
  const totals = count(report.suites.flatMap((suite) => collectTests(suite)));
  const failed = totals.failed > 0 || (report.errors?.length ?? 0) > 0;

  const server = env.GITHUB_SERVER_URL ?? "https://github.com";
  const repo = env.GITHUB_REPOSITORY ?? "hpafonso/hpafonso.github.io";
  const sha = env.GITHUB_SHA ?? env.LOCAL_SHA ?? null;
  const runId = env.GITHUB_RUN_ID ?? null;

  return {
    schema: 1,
    result: failed ? "fail" : "pass",
    ...totals,
    durationMs: Math.round(report.stats.duration),
    startedAt: report.stats.startTime,
    projects: report.config.projects.map((project) => project.name),
    commit: sha ? { sha, url: `${server}/${repo}/commit/${sha}` } : null,
    run: runId
      ? { id: runId, number: env.GITHUB_RUN_NUMBER ?? null, url: `${server}/${repo}/actions/runs/${runId}` }
      : null,
    suites,
  };
}
