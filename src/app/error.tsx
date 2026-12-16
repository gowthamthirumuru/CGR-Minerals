"use client";

import Link from "next/link";
import { RotateCcw } from "lucide-react";

export default function GlobalError({
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <main className="flex min-h-[75vh] items-center justify-center bg-[#050A14] px-5 py-24 text-[#F2F4F8] md:px-10">
      <div className="mx-auto max-w-xl text-center">
        <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#DF8448]">
          Runtime Recovery
        </p>
        <h1 className="mt-4 font-display text-3xl font-semibold tracking-tight text-[#F2F4F8] sm:text-4xl">
          Something went wrong loading this view.
        </h1>
        <p className="mt-3 text-sm leading-relaxed text-[#9CA9BE]">
          Please retry rendering the page, or return to the CGR Minerals home
          overview.
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <button
            type="button"
            onClick={reset}
            className="inline-flex min-h-[46px] w-full items-center justify-center gap-2 rounded-sm bg-[#DF8448] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#050A14] transition-colors hover:bg-[#EA8E54] sm:w-auto"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" />
            <span>Try Again</span>
          </button>
          <Link
            href="/"
            className="inline-flex min-h-[46px] w-full items-center justify-center rounded-sm border border-[rgba(218,228,245,0.2)] bg-[#0B1426] px-6 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#F2F4F8] transition-colors hover:border-[#DF8448] hover:text-[#F5AE7C] sm:w-auto"
          >
            Return Home
          </Link>
        </div>
      </div>
    </main>
  );
}
