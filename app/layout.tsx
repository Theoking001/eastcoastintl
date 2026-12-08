import type { Metadata } from "next";
import "./globals.css";
import { journey } from "@/lib/journey";

export const metadata: Metadata = {
  title: `${journey.meta.title} · East Coast Intl.`,
  description: journey.intro.lead,
  robots: { index: false, follow: false },
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-GB">
      <body>{children}</body>
    </html>
  );
}
