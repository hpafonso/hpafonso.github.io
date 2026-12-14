import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Contact" };

// Placeholder. The real page is built in Phase 7 (#7).
export default function Page() {
  return <ComingSoon kicker="GAME OVER? NOT YET." title="Contact" phase={7} />;
}
