import ContactPage, { contactMetadata } from "@/views/contact/ContactPage";

export const metadata = contactMetadata("pt");

export default function Page() {
  return <ContactPage lang="pt" />;
}
