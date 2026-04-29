import Link from "next/link";
import { Mail } from "lucide-react";
import { siteData } from "@/data/site";
import { Container } from "@/components/ui/container";
import { Reveal } from "@/components/ui/reveal";

export function HeroSection() {
  return (
    <section className="border-b border-zinc-800/80 py-20 md:py-28">
      <Container>
        <Reveal className="space-y-8">
          <div className="space-y-5">
            <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
              Portfolio
            </p>
            <h1 className="max-w-4xl text-4xl font-semibold leading-tight tracking-tight text-zinc-100 md:text-6xl">
              {siteData.person.name}
            </h1>
            <p className="max-w-3xl text-lg leading-8 text-zinc-300 md:text-xl">
              {siteData.person.tagline}
            </p>
            <p className="max-w-3xl text-sm leading-7 text-zinc-400 md:text-base">
              {siteData.person.intro}
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            {siteData.person.ctaLinks.map((link) =>
              link.href ? (
                <Link
                  key={link.label}
                  href={link.href}
                  className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-200 transition hover:border-zinc-500 hover:bg-zinc-800"
                >
                  {link.label === "Email" ? <Mail size={15} /> : null}
                  {link.label}
                </Link>
              ) : (
                <span
                  key={link.label}
                  className="inline-flex cursor-not-allowed items-center rounded-full border border-dashed border-zinc-700 px-4 py-2 text-sm text-zinc-500"
                >
                  {link.label} (Add link)
                </span>
              ),
            )}
          </div>
        </Reveal>
      </Container>
    </section>
  );
}
