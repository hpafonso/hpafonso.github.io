import HomePage, { homeMetadata } from "@/views/home/HomePage";

export const metadata = homeMetadata("pt");

export default function Page() {
  return <HomePage lang="pt" />;
}
