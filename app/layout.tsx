import type { Metadata } from "next";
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
      <body className="min-h-dvh bg-background text-foreground">
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
