import AlberguePage, { albergueMetadata } from "@/views/albergue/AlberguePage";

export const metadata = albergueMetadata("en");

export default function Page() {
  return <AlberguePage lang="en" />;
}
