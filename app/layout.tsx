import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Rui Rodrigues · QA Analyst",
  description: "Portfolio and interactive resume of Rui Rodrigues, QA Analyst in Porto, Portugal.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body style={{ margin: 0 }}>{children}</body>
    </html>
  );
}
