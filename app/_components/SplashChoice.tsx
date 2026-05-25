import Image from "next/image";
import { TrackedLink } from "./TrackedLink";

type Choice = {
  href: "/portugal" | "/espana";
  trackLabel: string;
  bg: string;
  alt: string;
  eyebrow: string;
  title: string;
  subtitle: string;
};

const choices: Choice[] = [
  {
    href: "/portugal",
    trackLabel: "splash_portugal",
    bg: "/portugal-bg.png",
    alt: "Portuguese coastline at dusk",
    eyebrow: "English",
    title: "Moving to Portugal",
    subtitle:
      "For families and individuals relocating from the US, UK and beyond",
  },
  {
    href: "/espana",
    trackLabel: "splash_espana",
    bg: "/espana-bg.png",
    alt: "Spanish landscape at golden hour",
    eyebrow: "Español",
    title: "Mudarse a España",
    subtitle: "Para argentinos listos para empezar de nuevo en Europa",
  },
];

export function SplashChoice() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-px bg-stone/10">
      {choices.map((c) => (
        <TrackedLink
          key={c.href}
          href={c.href}
          label={c.trackLabel}
          locale="en"
          className="group relative block aspect-4/5 md:aspect-3/4 overflow-hidden"
          aria-label={`${c.title} — ${c.subtitle}`}
        >
          <Image
            src={c.bg}
            alt={c.alt}
            fill
            sizes="(min-width: 768px) 50vw, 100vw"
            className="object-cover transition-transform duration-1200 ease-out group-hover:scale-[1.03]"
            priority
          />
          <div
            aria-hidden
            className="absolute inset-0 bg-linear-to-b from-deep/40 via-deep/55 to-deep/85 transition-opacity duration-700 group-hover:from-deep/30 group-hover:to-deep/80"
          />

          <div className="absolute inset-0 flex flex-col justify-end p-8 md:p-14 text-ivory">
            <span className="text-[0.7rem] uppercase tracking-[0.3em] text-ivory/70 mb-4">
              {c.eyebrow}
            </span>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05]">
              {c.title}
            </h2>
            <p className="mt-4 max-w-md text-base md:text-lg text-ivory/85 leading-relaxed">
              {c.subtitle}
            </p>
            <span className="mt-8 inline-flex items-center text-sm uppercase tracking-[0.25em] text-gold">
              Enter
              <span
                aria-hidden
                className="ml-3 inline-block transition-transform duration-500 group-hover:translate-x-1"
              >
                →
              </span>
            </span>
          </div>
        </TrackedLink>
      ))}
    </div>
  );
}
