import Link from "next/link";
import { Globe, Mail, UserRound } from "lucide-react";
import { siteData } from "@/data/site";
import { Container } from "@/components/ui/container";

export function ContactSection() {
  const { email, github, linkedin } = siteData.contact;

  return (
    <section className="py-16 md:py-24">
      <Container>
        <div className="rounded-2xl border border-zinc-800 bg-zinc-900/40 p-8 text-center md:p-12">
          <p className="text-xs font-semibold uppercase tracking-[0.2em] text-zinc-500">
            Contact
          </p>
          <h2 className="mt-3 text-2xl font-semibold tracking-tight text-zinc-100 md:text-3xl">
            Building at the edge of AI systems and real-world deployment
          </h2>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-zinc-400 md:text-base">
            Open to collaborating on climate tech, healthcare AI, and systems that
            bridge sensing, data infrastructure, and product delivery.
          </p>
          <div className="mt-6 flex flex-wrap justify-center gap-3">
            <Link
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-full border border-zinc-700 bg-zinc-900 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
            >
              <Mail size={15} />
              {email}
            </Link>
            {linkedin ? (
              <Link
                href={linkedin}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
              >
                <UserRound size={15} />
                LinkedIn
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-zinc-700 px-4 py-2 text-sm text-zinc-500">
                <UserRound size={15} />
                LinkedIn link pending
              </span>
            )}
            {github ? (
              <Link
                href={github}
                className="inline-flex items-center gap-2 rounded-full border border-zinc-700 px-4 py-2 text-sm text-zinc-200 hover:border-zinc-500"
              >
                <Globe size={15} />
                GitHub
              </Link>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-full border border-dashed border-zinc-700 px-4 py-2 text-sm text-zinc-500">
                <Globe size={15} />
                GitHub link pending
              </span>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
