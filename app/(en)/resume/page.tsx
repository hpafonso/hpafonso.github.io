import ResumePage, { resumeMetadata } from "@/views/resume/ResumePage";

export const metadata = resumeMetadata("en");

export default function Page() {
  return <ResumePage lang="en" />;
}
