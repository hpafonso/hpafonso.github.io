import ResumePage, { resumeMetadata } from "@/views/resume/ResumePage";

export const metadata = resumeMetadata("pt");

export default function Page() {
  return <ResumePage lang="pt" />;
}
