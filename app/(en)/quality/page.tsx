import QualityPage, { qualityMetadata } from "@/views/quality/QualityPage";

export const metadata = qualityMetadata("en");

export default function Page() {
  return <QualityPage lang="en" />;
}
