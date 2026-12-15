import AlberguePage, { albergueMetadata } from "@/views/albergue/AlberguePage";

export const metadata = albergueMetadata("pt");

export default function Page() {
  return <AlberguePage lang="pt" />;
}
