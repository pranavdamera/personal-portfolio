import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import { PageShell } from "@/components/PageShell";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const jetbrainsMono = JetBrains_Mono({
  subsets: ["latin"],
  variable: "--font-jetbrains",
});

export const metadata: Metadata = {
  title: "Pranav Damera",
  description:
    "Computer Engineering student at George Mason University. Founder of GoldenFlow Labs. Building AI at the intersection of sensors, geospatial data, and physical-world intelligence.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${jetbrainsMono.variable}`}>
      <body>
        <PageShell>{children}</PageShell>
      </body>
    </html>
  );
}
