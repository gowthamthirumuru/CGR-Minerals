import Link from "next/link";
import { ArrowLeft, ArrowUpRight } from "lucide-react";

export default function NotFound() {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#050A14] px-5 py-24 text-[#F2F4F8] md:px-10">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DF8448]">
          Error 404 • Route Not Found
        </p>
        <h1 className="mt-4 font-display text-4xl font-semibold tracking-tight text-[#F2F4F8] sm:text-5xl">
          Mineral page{" "}
          <span className="text-copper-gradient font-serif font-normal italic">
            unavailable.
          </span>
        </h1>
        <p className="mt-4 text-sm leading-relaxed text-[#9CA9BE] sm:text-base">
          The requested specification or resource could not be located. Return to
          our home catalog or request a custom bulk Sericite quote directly.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href="/"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#0B1426] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C] sm:w-auto"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            <span>Back to Home</span>
          </Link>
          <Link
            href="/quote"
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#050A14] transition-colors hover:bg-[#EA8E54] sm:w-auto"
          >
            <span>Request Quote</span>
            <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </main>
  );
}
