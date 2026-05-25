import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Terms",
  description: "Terms of service for Tagus Relocation.",
  robots: { index: false, follow: true },
};

export default function TermsPage() {
  return (
    <main className="flex flex-1 flex-col px-6 md:px-10 lg:px-14 py-20 md:py-28">
      <div className="max-w-3xl mx-auto w-full">
        <Link
          href="/"
          className="text-xs uppercase tracking-[0.2em] text-stone/60 hover:text-deep transition-colors"
        >
          ← Tagus Relocation
        </Link>
        <h1 className="mt-10 font-serif text-4xl md:text-5xl text-deep">
          Terms
        </h1>
        <div className="mt-10 space-y-6 text-stone/80 leading-relaxed">
          <p className="text-sm uppercase tracking-[0.2em] text-stone/50">
            [Placeholder — full terms to be drafted]
          </p>
          <p>
            This page will outline the terms of engagement for Tagus Relocation
            services. Scope of work, payment terms, timelines, and
            cancellation policies will be defined here prior to launch.
          </p>
          <p>
            Tagus Relocation provides advisory and concierge services. We do
            not provide legal or tax advice; we coordinate with licensed
            partners on your behalf.
          </p>
        </div>
      </div>
    </main>
  );
}
