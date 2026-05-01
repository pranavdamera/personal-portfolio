import Link from "next/link";
import { FileText, FolderGit2, Mail, UserRound } from "lucide-react";
import { SectionHeader } from "@/components/SectionHeader";
import { siteData } from "@/data/site";

export default function ContactPage() {
  return (
    <div>
      <SectionHeader
        eyebrow="Contact"
        title="Let's connect"
        description="Open to internships, research, collaborations, and systems-focused ML work."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href={`mailto:${siteData.contact.email}`}
          className="surface-card node-hover rounded-2xl p-5"
        >
          <Mail size={18} className="text-[#4AA38A]" />
          <h2 className="mt-3 font-semibold text-zinc-50">Email</h2>
          <p className="mt-1 text-sm text-zinc-400">{siteData.contact.email}</p>
        </Link>
        {siteData.contact.linkedin ? (
          <Link
            href={siteData.contact.linkedin}
            className="surface-card node-hover rounded-2xl p-5"
          >
            <UserRound size={18} className="text-[#4AA38A]" />
            <h2 className="mt-3 font-semibold text-zinc-50">LinkedIn</h2>
            <p className="mt-1 text-sm text-zinc-400">View profile</p>
          </Link>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/12 bg-zinc-950/40 p-5">
            <UserRound size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-semibold text-zinc-400">LinkedIn</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
        {siteData.contact.github ? (
          <Link
            href={siteData.contact.github}
            className="surface-card node-hover rounded-2xl p-5"
          >
            <FolderGit2 size={18} className="text-[#4AA38A]" />
            <h2 className="mt-3 font-semibold text-zinc-50">GitHub</h2>
            <p className="mt-1 text-sm text-zinc-400">View repositories</p>
          </Link>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/12 bg-zinc-950/40 p-5">
            <FolderGit2 size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-semibold text-zinc-400">GitHub</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
        {siteData.person.resume ? (
          <Link href={siteData.person.resume} className="surface-card node-hover rounded-2xl p-5">
            <FileText size={18} className="text-[#4AA38A]" />
            <h2 className="mt-3 font-semibold text-zinc-50">Resume</h2>
            <p className="mt-1 text-sm text-zinc-400">Open resume</p>
          </Link>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/12 bg-zinc-950/40 p-5">
            <FileText size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-semibold text-zinc-400">Resume</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}
