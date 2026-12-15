import ContactPage, { contactMetadata } from "@/views/contact/ContactPage";

export const metadata = contactMetadata("en");

export default function Page() {
  return <ContactPage lang="en" />;
}
