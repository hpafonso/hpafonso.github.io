import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Quality Log" };

// Placeholder. The real page is built in Phase 8 (#8).
export default function Page() {
  return <ComingSoon kicker="SAVE DATA" title="Quality Log" phase={8} />;
}
