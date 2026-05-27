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
        description="Open to internships, research, collaborations, and product work around practical ML systems."
      />
      <div className="grid gap-4 md:grid-cols-2">
        <Link
          href={`mailto:${siteData.contact.email}`}
          className="surface-card node-hover p-5"
        >
          <Mail size={18} className="text-[#c8f6f9]" />
          <h2 className="mt-3 font-medium text-white">Email</h2>
          <p className="mt-1 text-sm text-[#b9bac3]">{siteData.contact.email}</p>
        </Link>
        {siteData.contact.linkedin ? (
          <Link
            href={siteData.contact.linkedin}
            className="surface-card node-hover p-5"
          >
            <UserRound size={18} className="text-[#c8f6f9]" />
            <h2 className="mt-3 font-medium text-white">LinkedIn</h2>
            <p className="mt-1 text-sm text-[#b9bac3]">View profile</p>
          </Link>
        ) : (
          <div className="rounded border border-dashed border-white/12 bg-[#010120]/40 p-5">
            <UserRound size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-medium text-zinc-400">LinkedIn</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
        {siteData.contact.github ? (
          <Link
            href={siteData.contact.github}
            className="surface-card node-hover p-5"
          >
            <FolderGit2 size={18} className="text-[#c8f6f9]" />
            <h2 className="mt-3 font-medium text-white">GitHub</h2>
            <p className="mt-1 text-sm text-[#b9bac3]">View repositories</p>
          </Link>
        ) : (
          <div className="rounded border border-dashed border-white/12 bg-[#010120]/40 p-5">
            <FolderGit2 size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-medium text-zinc-400">GitHub</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
        {siteData.person.resume ? (
          <Link href={siteData.person.resume} className="surface-card node-hover p-5">
            <FileText size={18} className="text-[#c8f6f9]" />
            <h2 className="mt-3 font-medium text-white">Resume</h2>
            <p className="mt-1 text-sm text-[#b9bac3]">Open resume</p>
          </Link>
        ) : (
          <div className="rounded border border-dashed border-white/12 bg-[#010120]/40 p-5">
            <FileText size={18} className="text-zinc-500" />
            <h2 className="mt-3 font-medium text-zinc-400">Resume</h2>
            <p className="mt-1 text-sm text-zinc-500">Coming soon</p>
          </div>
        )}
      </div>
    </div>
  );
}
