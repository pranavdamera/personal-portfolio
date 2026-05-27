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
    <section className="grid min-h-[calc(100dvh-11rem)] items-center gap-10 py-8 md:grid-cols-[1.05fr_0.95fr] md:py-12">
      <div className="space-y-7">
        <div className="gradient-chrome h-2 w-44 rounded-full" />
        <div className="space-y-4">
          <p className="mono-label text-[#c8f6f9]">Field systems / model interfaces</p>
          <h1 className="max-w-3xl text-5xl font-medium leading-[0.98] text-white md:text-7xl">
            {siteData.person.name}
          </h1>
          <p className="max-w-2xl text-xl leading-8 text-zinc-200 md:text-2xl">
            Building decision layers for signals from farms, sensors, clinics, and sound.
          </p>
        </div>
        <p className="max-w-2xl text-base leading-8 text-[#b9bac3]">
          I turn messy physical-world data into product surfaces people can inspect, trust,
          and act on.
        </p>
        <div className="light-card inline-grid max-w-full grid-cols-[auto_1fr] gap-3 px-4 py-3">
          <span className="mt-1 h-2 w-2 rounded-full bg-[#fc4c02]" />
          <p className="text-sm leading-6 text-black">{siteData.person.currentlyBuilding}</p>
        </div>
        <div className="flex flex-wrap gap-3 pt-1">
          {quickLinks.map((item) => (
            <NavButton key={item.label} label={item.label} href={item.href} />
          ))}
        </div>
      </div>

      <div className="surface-card-elevated relative min-h-[420px] overflow-hidden p-5">
        <div className="terrain-grid absolute inset-0 opacity-60" />
        <div className="absolute inset-x-5 top-5 flex items-center justify-between border-b border-white/10 pb-3">
          <span className="mono-label text-zinc-300">site-readiness layer</span>
          <span className="mono-label text-[#c8f6f9]">38.83N / 77.31W</span>
        </div>
        <div className="absolute left-[14%] top-[28%] h-40 w-56 rounded-[48%] border border-[#bdbbff]/50" />
        <div className="absolute left-[20%] top-[34%] h-28 w-44 rounded-[48%] border border-[#bdbbff]/35" />
        <div className="absolute left-[28%] top-[42%] h-16 w-28 rounded-[48%] border border-[#bdbbff]/30" />
        <div className="absolute right-[12%] top-[22%] h-56 w-px bg-white/12" />
        <div className="absolute bottom-[20%] left-[16%] h-px w-[68%] bg-white/12" />
        {[
          ["left-[31%] top-[45%]", "farm block", "#c8f6f9"],
          ["left-[59%] top-[34%]", "grid access", "#fc4c02"],
          ["left-[66%] top-[66%]", "load proxy", "#ef2cc1"],
        ].map(([position, label, color]) => (
          <div key={label} className={`absolute ${position}`}>
            <span
              className="block h-3 w-3 rounded-full ring-4 ring-white/10"
              style={{ backgroundColor: color }}
            />
            <span className="mono-label mt-2 block whitespace-nowrap text-zinc-300">{label}</span>
          </div>
        ))}
        <div className="absolute bottom-5 left-5 right-5 grid gap-3 sm:grid-cols-3">
          {[
            ["evidence", "field"],
            ["model", "scoring"],
            ["output", "planner"],
          ].map(([label, value]) => (
            <div key={label} className="rounded bg-[#010120]/80 p-3 ring-1 ring-white/10">
              <p className="mono-label text-zinc-500">{label}</p>
              <p className="mt-2 text-sm font-medium text-white">{value}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
