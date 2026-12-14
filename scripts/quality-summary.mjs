#!/usr/bin/env node
/**
 * node scripts/quality-summary.mjs <playwright-results.json> <summary.json>
 *
 * CI runs it after the suite passes, and the deploy job puts the summary at
 * /quality/results.json next to the very build that was tested. Commit and run
 * details come from GitHub Actions' environment, or from git when run locally.
 */
import { execSync } from "node:child_process";
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";
import { summarise } from "./quality-summary-lib.mjs";

function gitSha() {
  try {
    return execSync("git rev-parse HEAD", { encoding: "utf8", stdio: ["ignore", "pipe", "ignore"] }).trim();
  } catch {
    return null;
  }
}

{
  const [input, output] = process.argv.slice(2);
  if (!input || !output) {
    console.error("Usage: node scripts/quality-summary.mjs <playwright-results.json> <summary.json>");
    process.exit(2);
  }
  const report = JSON.parse(readFileSync(input, "utf8"));
  const env = { ...process.env };
  if (!env.GITHUB_SHA) env.LOCAL_SHA = gitSha() ?? undefined;
  const summary = summarise(report, env);
  mkdirSync(dirname(output), { recursive: true });
  writeFileSync(output, `${JSON.stringify(summary, null, 2)}\n`);
  console.log(
    `Quality summary: ${summary.result.toUpperCase()} · ${summary.passed + summary.flaky}/${summary.tests} passed · ${output}`,
  );
}
