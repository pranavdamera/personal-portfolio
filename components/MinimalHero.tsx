import { NavButton } from "@/components/NavButton";
import { siteData } from "@/data/site";

export function MinimalHero() {
  const quickLinks = [
    { label: "Projects", href: "/projects" },
    { label: "Experience", href: "/experience" },
    { label: "Demos", href: "/demos" },
    { label: "Writing", href: "/writing" },
    { label: "Resume", href: siteData.person.resume },
    { label: "Contact", href: "/contact" },
  ];

  return (
    <section className="mx-auto w-full max-w-3xl py-10 md:py-16">
      <div className="space-y-6">
        <h1 className="text-4xl font-semibold tracking-tight text-[#E8F1ED] md:text-6xl">
          {siteData.person.name}
        </h1>
        <p className="text-lg text-[#E8F1ED] md:text-xl">{siteData.person.title}</p>
        <p className="max-w-2xl text-sm leading-7 text-[#9FB3AA] md:text-base">
          I build full-stack ML systems across geospatial intelligence, healthcare AI,
          physical-world verification, and creative audio tools.
        </p>
        <p className="inline-flex max-w-full rounded-full border border-[#4AA38A]/30 bg-[#101713] px-3 py-1.5 text-sm text-[#BEE9DA]">
          {siteData.person.currentlyBuilding}
        </p>
        <div className="flex flex-wrap gap-3 pt-1">
          {quickLinks.map((item) => (
            <NavButton key={item.label} label={item.label} href={item.href} />
          ))}
        </div>
      </div>
    </section>
  );
}
