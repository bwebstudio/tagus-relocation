import Link from "next/link";
import { LogoWordmark } from "@/components/brand";
import { TrackedLink } from "./TrackedLink";

type NavBarProps = {
  locale: "en" | "es";
  ctaHref?: string;
};

const copy = {
  en: { cta: "Book a call", other: "Mudarse a España" },
  es: { cta: "Reservar llamada", other: "Moving to Portugal" },
} as const;

export function NavBar({ locale, ctaHref = "#consultation" }: NavBarProps) {
  const t = copy[locale];
  const otherHref = locale === "en" ? "/espana" : "/portugal";

  return (
    <header className="absolute top-0 left-0 right-0 z-30">
      <nav className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-6 md:py-7 flex items-center justify-between">
        <Link href="/" aria-label="Tagus Relocation home" className="block">
          <LogoWordmark size="sm" variant="default" />
        </Link>

        <div className="flex items-center gap-6 md:gap-10">
          <TrackedLink
            href={otherHref}
            label="nav_cross_link"
            locale={locale}
            className="hidden sm:inline text-xs md:text-sm uppercase tracking-[0.2em] text-stone/70 hover:text-deep transition-colors"
          >
            {t.other}
          </TrackedLink>
          <TrackedLink
            href={ctaHref}
            label="nav_consultation"
            locale={locale}
            className="text-xs md:text-sm uppercase tracking-[0.2em] border-b border-gold pb-1 text-deep hover:text-gold transition-colors"
          >
            {t.cta}
          </TrackedLink>
        </div>
      </nav>
    </header>
  );
}
