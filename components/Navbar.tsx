"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { siteData } from "@/data/site";

export function Navbar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="border-b border-white/10 bg-background/95 backdrop-blur">
      <nav className="mx-auto flex w-full max-w-4xl items-center justify-between px-5 py-4 md:px-8">
        <Link href="/" className="text-sm font-medium text-white">
          {siteData.person.name}
        </Link>
        <div className="hidden items-center gap-5 md:flex">
          {siteData.navigation.map((item) => {
            const isActive =
              pathname === item.href ||
              (item.href !== "/" && pathname.startsWith(`${item.href}/`));

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`text-sm transition ${isActive ? "text-white" : "quiet-link"}`}
              >
                {item.label}
              </Link>
            );
          })}
        </div>
        <button
          type="button"
          aria-label="Toggle navigation menu"
          className="rounded border border-white/10 p-2 text-white md:hidden"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>
      {open ? (
        <div className="border-t border-white/10 md:hidden">
          <div className="mx-auto flex w-full max-w-4xl flex-col px-5 py-3">
            {siteData.navigation.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setOpen(false)}
                className="quiet-link py-2 text-sm"
              >
                {item.label}
              </Link>
            ))}
          </div>
        </div>
      ) : null}
    </header>
  );
}
