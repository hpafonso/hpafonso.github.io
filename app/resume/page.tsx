import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Resume" };

// Placeholder. The real page is built in Phase 5 (#5).
export default function Page() {
  return <ComingSoon kicker="WORLD MAP · LEVEL SELECT" title="Resume" phase={5} />;
}
