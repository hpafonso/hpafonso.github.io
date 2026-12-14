import type { Metadata } from "next";
import ComingSoon from "@/components/ComingSoon";

export const metadata: Metadata = { title: "Albergue das Veigas" };

// Placeholder. The real page is built in Phase 6 (#6).
export default function Page() {
  return <ComingSoon kicker="CASE STUDY · WORLD 1" title="Albergue das Veigas" phase={6} />;
}
