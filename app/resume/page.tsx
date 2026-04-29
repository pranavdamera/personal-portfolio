import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { Container } from "@/components/ui/container";

export default function ResumePage() {
  return (
    <main className="py-16 md:py-24">
      <Container className="max-w-3xl">
        <Link
          href="/"
          className="mb-8 inline-flex items-center gap-2 text-sm text-zinc-400 hover:text-zinc-200"
        >
          <ArrowLeft size={14} />
          Back to home
        </Link>
        <div className="rounded-2xl border border-dashed border-zinc-700 bg-zinc-900/40 p-10">
          <h1 className="text-3xl font-semibold tracking-tight text-zinc-100">
            Resume
          </h1>
          <p className="mt-4 text-sm leading-7 text-zinc-400 md:text-base">
            Add a hosted PDF link or embed your resume here.
          </p>
        </div>
      </Container>
    </main>
  );
}
