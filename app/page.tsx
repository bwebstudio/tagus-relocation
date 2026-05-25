import type { Metadata } from "next";
import { Logo } from "@/components/brand";
import { SplashChoice } from "./_components/SplashChoice";

export const metadata: Metadata = {
  title: "Tagus Relocation — Where will your story continue?",
  description:
    "Boutique relocation services for Spain and Portugal. Choose your destination.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Tagus Relocation — Where will your story continue?",
    description:
      "Boutique relocation services for Spain and Portugal.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Tagus Relocation — Where will your story continue?",
    description:
      "Boutique relocation services for Spain and Portugal.",
  },
};

export default function Home() {
  return (
    <main className="flex flex-1 flex-col">
      <header className="pt-12 md:pt-16 pb-8 md:pb-12 px-6">
        <div className="flex justify-center">
          <Logo size="md" variant="default" />
        </div>
        <div className="mt-12 md:mt-16 max-w-3xl mx-auto text-center">
          <h1 className="font-serif text-4xl md:text-6xl lg:text-7xl leading-[1.05] text-deep">
            Where will your story continue?
          </h1>
          <p className="mt-6 text-base md:text-lg text-stone/70 max-w-xl mx-auto">
            Premium relocation services for Spain and Portugal.
          </p>
        </div>
      </header>

      <section className="flex-1 px-0 md:px-12 lg:px-20 pb-0 md:pb-12">
        <SplashChoice />
      </section>
    </main>
  );
}
