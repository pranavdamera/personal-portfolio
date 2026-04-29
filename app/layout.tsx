import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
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
        <div className="pointer-events-none fixed inset-0 bg-[linear-gradient(to_right,rgba(110,231,183,0.08)_1px,transparent_1px),linear-gradient(to_bottom,rgba(110,231,183,0.08)_1px,transparent_1px)] bg-[size:34px_34px] opacity-25" />
        <div className="relative flex min-h-full flex-col">
          <PageShell>{children}</PageShell>
        </div>
      </body>
    </html>
  );
}
