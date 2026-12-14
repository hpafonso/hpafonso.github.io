import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Projects" };

// Placeholder. The real page is built in Phase 6 (#6).
export default function Page() {
  return <ComingSoon kicker="SELECT A CARTRIDGE" title="Projects" phase={6} />;
}
