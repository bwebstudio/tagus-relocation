import Link from "next/link";
import { Logo } from "@/components/brand";
import { TrackedLink } from "./TrackedLink";

type FooterProps = {
  locale: "en" | "es";
};

const copy = {
  en: {
    crossLink: "Moving to Spain →",
    crossHref: "/espana",
    privacy: "Privacy",
    terms: "Terms",
    rights: "All rights reserved.",
    tagline: "Boutique relocation across Iberia.",
  },
  es: {
    crossLink: "Moving to Portugal →",
    crossHref: "/portugal",
    privacy: "Privacidad",
    terms: "Términos",
    rights: "Todos los derechos reservados.",
    tagline: "Relocation boutique en Iberia.",
  },
} as const;

export function Footer({ locale }: FooterProps) {
  const t = copy[locale];
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone/10 bg-ivory">
      <div className="max-w-7xl mx-auto px-6 md:px-10 lg:px-14 py-12 md:py-16">
        <div className="flex flex-col md:flex-row md:items-end md:justify-between gap-10">
          <div>
            <Link href="/" aria-label="Tagus Relocation home" className="block">
              <Logo size="md" variant="default" />
            </Link>
            <p className="mt-5 text-sm text-stone/60 max-w-xs">{t.tagline}</p>
          </div>

          <div className="flex flex-col md:items-end gap-5">
            <TrackedLink
              href={t.crossHref}
              label="footer_cross_link"
              locale={locale}
              className="text-sm uppercase tracking-[0.2em] text-stone/70 hover:text-deep transition-colors"
            >
              {t.crossLink}
            </TrackedLink>
            <div className="flex gap-6 text-xs text-stone/60">
              <Link href="/privacy" className="hover:text-deep transition-colors">
                {t.privacy}
              </Link>
              <Link href="/terms" className="hover:text-deep transition-colors">
                {t.terms}
              </Link>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-stone/10 text-xs text-stone/50">
          © {year} Tagus Relocation. {t.rights}
        </div>
      </div>
    </footer>
  );
}
