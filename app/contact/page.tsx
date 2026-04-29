import Link from "next/link";
import { Mail, UserRound, FolderGit2 } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ContactPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Contact"
        title="Let's build systems that connect software, intelligence, and the real world."
        description="Open to collaboration across AI systems, full-stack ML products, healthcare tech, and climate/energy intelligence."
      />
      <div className="grid gap-4 md:grid-cols-3">
        <Link
          href={`mailto:${siteData.contact.email}`}
          className="rounded-2xl border border-zinc-800 bg-zinc-900/35 p-5 hover:border-emerald-700/40"
        >
          <Mail size={18} className="text-emerald-300" />
          <h2 className="mt-3 font-semibold text-zinc-100">Email</h2>
          <p className="mt-1 text-sm text-zinc-300">{siteData.contact.email}</p>
        </Link>
        {siteData.contact.linkedin ? (
          <Link
            href={siteData.contact.linkedin}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/35 p-5 hover:border-emerald-700/40"
          >
            <UserRound size={18} className="text-emerald-300" />
            <h2 className="mt-3 font-semibold text-zinc-100">LinkedIn</h2>
            <p className="mt-1 text-sm text-zinc-300">View profile</p>
          </Link>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/20 p-5">
            <UserRound size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-semibold text-zinc-300">LinkedIn</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
        {siteData.contact.github ? (
          <Link
            href={siteData.contact.github}
            className="rounded-2xl border border-zinc-800 bg-zinc-900/35 p-5 hover:border-emerald-700/40"
          >
            <FolderGit2 size={18} className="text-emerald-300" />
            <h2 className="mt-3 font-semibold text-zinc-100">GitHub</h2>
            <p className="mt-1 text-sm text-zinc-300">View repositories</p>
          </Link>
        ) : (
          <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/20 p-5">
            <FolderGit2 size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-semibold text-zinc-300">GitHub</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}
