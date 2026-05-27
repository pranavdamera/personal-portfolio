import type { Metadata } from "next";
import { AppStarsBackground } from "@/components/AppStarsBackground";
import { PageShell } from "@/components/PageShell";
import "./globals.css";

export const metadata: Metadata = {
  title: "Pranav Damera",
  description:
    "Computer Engineering student building AI for the physical world — full-stack ML, geospatial intelligence, healthcare AI, and verification systems.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-dvh bg-[#010120] text-white">
        <AppStarsBackground>
          <PageShell>{children}</PageShell>
        </AppStarsBackground>
      </body>
    </html>
  );
}
