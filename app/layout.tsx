import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { LivingMapBackground } from "@/components/LivingMapBackground";
import { PageShell } from "@/components/PageShell";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Grounded Intelligence Systems Portfolio",
  description:
    "Computer Engineering student portfolio across AI systems, full-stack ML products, healthcare AI, climate/energy tech, and physical-world verification.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[var(--background)] text-[var(--foreground)]">
        <LivingMapBackground />
        <div className="relative flex min-h-full flex-col">
          <PageShell>{children}</PageShell>
        </div>
      </body>
    </html>
  );
}
