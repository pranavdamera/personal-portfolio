import Link from "next/link";
import { siteData } from "@/data/site";

export default function Home() {
  const links = [
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Writing", href: "/writing" },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <section className="flex min-h-[calc(100dvh-14rem)] flex-col justify-center">
      <p className="text-sm text-zinc-500">{siteData.person.title}</p>
      <h1 className="mt-5 max-w-3xl text-5xl font-medium leading-none text-white md:text-7xl">
        {siteData.person.name}
      </h1>
      <p className="mt-6 max-w-2xl text-xl leading-8 text-zinc-300">
        I build practical AI systems for physical-world data: geospatial planning,
        healthcare signals, verification workflows, and music feedback.
      </p>
      <p className="mt-6 max-w-2xl leading-8 text-zinc-500">
        {siteData.person.currentlyBuilding}
      </p>
      <div className="mt-10 flex flex-wrap gap-x-6 gap-y-3">
        {links.map((link) => (
          <Link key={link.href} href={link.href} className="quiet-link text-sm">
            {link.label}
          </Link>
        ))}
      </div>
    </section>
  );
}
