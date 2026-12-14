import type { QualitySummary } from "../content/quality";

export function summarise(report: unknown, env?: Record<string, string | undefined>): QualitySummary;
