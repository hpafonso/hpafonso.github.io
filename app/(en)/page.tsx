import HomePage, { homeMetadata } from "@/views/home/HomePage";

export const metadata = homeMetadata("en");

export default function Page() {
  return <HomePage lang="en" />;
}
