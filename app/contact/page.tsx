import Link from "next/link";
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
      <div className="divide-y divide-white/10 border-y border-white/10">
        <Link
          href={`mailto:${siteData.contact.email}`}
          className="flex items-center justify-between gap-4 py-5"
        >
          <span className="font-medium text-white">Email</span>
          <span className="quiet-link text-sm">{siteData.contact.email}</span>
        </Link>
        {siteData.contact.linkedin ? (
          <Link
            href={siteData.contact.linkedin}
            className="flex items-center justify-between gap-4 py-5"
          >
            <span className="font-medium text-white">LinkedIn</span>
            <span className="quiet-link text-sm">View profile</span>
          </Link>
        ) : (
          <div className="flex items-center justify-between gap-4 py-5">
            <span className="font-medium text-zinc-400">LinkedIn</span>
            <span className="text-sm text-zinc-600">Coming soon</span>
          </div>
        )}
        {siteData.contact.github ? (
          <Link
            href={siteData.contact.github}
            className="flex items-center justify-between gap-4 py-5"
          >
            <span className="font-medium text-white">GitHub</span>
            <span className="quiet-link text-sm">View repositories</span>
          </Link>
        ) : (
          <div className="flex items-center justify-between gap-4 py-5">
            <span className="font-medium text-zinc-400">GitHub</span>
            <span className="text-sm text-zinc-600">Coming soon</span>
          </div>
        )}
        {siteData.person.resume ? (
          <Link
            href={siteData.person.resume}
            className="flex items-center justify-between gap-4 py-5"
          >
            <span className="font-medium text-white">Resume</span>
            <span className="quiet-link text-sm">Open resume</span>
          </Link>
        ) : (
          <div className="flex items-center justify-between gap-4 py-5">
            <span className="font-medium text-zinc-400">Resume</span>
            <span className="text-sm text-zinc-600">Coming soon</span>
          </div>
        )}
      </div>
    </div>
  );
}
