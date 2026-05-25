import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Privacy",
  description: "Privacy policy for Tagus Relocation.",
  robots: { index: false, follow: true },
};

export default function PrivacyPage() {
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
          Privacy
        </h1>
        <div className="mt-10 space-y-6 text-stone/80 leading-relaxed">
          <p className="text-sm uppercase tracking-[0.2em] text-stone/50">
            [Placeholder — full policy to be drafted]
          </p>
          <p>
            Tagus Relocation respects your privacy. This page will detail how
            we collect, use, and protect personal data shared with us during
            consultation and engagement.
          </p>
          <p>
            We use cookies for analytics (Google Analytics, Meta Pixel, Vercel
            Analytics) only after explicit consent given through our cookie
            banner. You can change your choice at any time by clearing
            site data.
          </p>
          <p>
            For inquiries about your data, contact us through the consultation
            form on our country pages.
          </p>
        </div>
      </div>
    </main>
  );
}
