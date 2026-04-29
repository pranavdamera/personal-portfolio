import Link from "next/link";
import { ArrowUpRight, FileText } from "lucide-react";
import { Report } from "@/data/site";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";

type ResearchSectionProps = {
  reports: Report[];
};

export function ResearchSection({ reports }: ResearchSectionProps) {
  return (
    <section className="border-b border-zinc-800/80 py-16 md:py-24">
      <Container>
        <SectionHeading
          eyebrow="Research / Technical Reports"
          title="Publication-style technical writing"
          description="Use this section for technical reports, research notes, or preprints as work matures into formal publications."
        />
        <div className="space-y-4">
          {reports.map((report) => (
            <article
              key={report.title}
              className="rounded-2xl border border-zinc-800 bg-zinc-900/30 p-6"
            >
              <div className="mb-3 flex flex-wrap items-center gap-3">
                <span className="rounded-full border border-zinc-700 px-2.5 py-1 text-xs text-zinc-300">
                  {report.type}
                </span>
                <span className="text-xs text-zinc-500">{report.date}</span>
              </div>
              <h3 className="text-lg font-medium text-zinc-100">{report.title}</h3>
              <p className="mt-3 text-sm leading-7 text-zinc-400">
                {report.abstractPreview}
              </p>
              <div className="mt-4 flex flex-wrap gap-3 text-sm">
                {report.pdfLink ? (
                  <Link
                    href={report.pdfLink}
                    className="inline-flex items-center gap-2 text-zinc-200 hover:text-zinc-100"
                  >
                    <FileText size={14} />
                    PDF
                    <ArrowUpRight size={12} />
                  </Link>
                ) : (
                  <span className="text-zinc-500">PDF link pending</span>
                )}
                {report.projectLink ? (
                  <Link
                    href={report.projectLink}
                    className="inline-flex items-center gap-2 text-zinc-200 hover:text-zinc-100"
                  >
                    Related project
                    <ArrowUpRight size={12} />
                  </Link>
                ) : null}
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
