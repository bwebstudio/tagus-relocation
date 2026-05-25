import type { Metadata } from "next";
import Image from "next/image";
import { NavBar } from "../_components/NavBar";
import { Footer } from "../_components/Footer";
import { CalendlyEmbed } from "../_components/CalendlyEmbed";
import { TrackedLink } from "../_components/TrackedLink";

export const metadata: Metadata = {
  title: "Moving to Portugal — Tagus Relocation",
  description:
    "Boutique relocation services for Portugal. Visas, residency, homes, taxes — handled personally by a Portuguese local.",
  alternates: { canonical: "/portugal" },
  openGraph: {
    title: "Moving to Portugal — Tagus Relocation",
    description:
      "Boutique relocation services for Portugal. Personal, premium, on the ground.",
    locale: "en_US",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Moving to Portugal — Tagus Relocation",
    description:
      "Boutique relocation services for Portugal. Personal, premium, on the ground.",
  },
};

const services = [
  {
    title: "Visa & Residency Strategy",
    body: "D7, D8, golden visa pathways, and the residency strategy that fits your situation.",
    Icon: VisaIcon,
  },
  {
    title: "Home Search & Setup",
    body: "Neighborhood matching, property tours, lease negotiation, utilities, schools.",
    Icon: HomeIcon,
  },
  {
    title: "Tax & Banking Structure",
    body: "NIF, Portuguese banking, fiscal residency planning, NHR alternatives, accountants.",
    Icon: TaxIcon,
  },
  {
    title: "Long-term Concierge",
    body: "Healthcare, legal, the trusted contacts you'd otherwise need a year to build.",
    Icon: ConciergeIcon,
  },
];

const packages = [
  {
    name: "Essential",
    price: "€5,000 – €8,000",
    audience: "For individuals and couples",
    body: "Visa, residency, banking, healthcare, neighborhood matching.",
  },
  {
    name: "Complete",
    price: "€10,000 – €14,000",
    audience: "For families",
    body: "Essential plus school search, home search with property tours, tax setup, first-year fiscal advisor.",
    featured: true,
  },
  {
    name: "Concierge",
    price: "€16,000 – €22,000",
    audience: "Bespoke",
    body: "Tax strategy, 12-month support, on-call access, citizenship pathway planning.",
  },
];

const steps = [
  {
    n: "01",
    title: "Discovery",
    body: "A free 30-minute call to understand your situation.",
  },
  {
    n: "02",
    title: "Strategy",
    body: "A personalized roadmap with timing, costs, and decisions.",
  },
  {
    n: "03",
    title: "Execution",
    body: "We handle paperwork, partners, logistics.",
  },
  {
    n: "04",
    title: "Arrival",
    body: "We're with you on the ground. Long after move-in day.",
  },
];

const testimonials = [
  {
    initials: "JM",
    name: "Jennifer M.",
    origin: "Boston → Cascais",
    quote:
      "[PLACEHOLDER] Domingos handled everything we couldn't even name. Our D7 came through in five months and we landed in a home that fit us, not a rental we'd regret.",
  },
  {
    initials: "RT",
    name: "Robert T.",
    origin: "Austin → Lisbon",
    quote:
      "[PLACEHOLDER] What you're paying for is the network. We tried to do it ourselves for three months. Tagus moved the same paperwork in three weeks.",
  },
  {
    initials: "SK",
    name: "Sarah & Kevin",
    origin: "London → Algarve",
    quote:
      "[PLACEHOLDER] Calm, precise, never overpromising. Six months in we still call them — and they still pick up.",
  },
];

export default function PortugalPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_PT;

  return (
    <>
      <NavBar locale="en" />

      <main className="flex flex-1 flex-col">
        {/* HERO */}
        <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-6">
                Portugal · Boutique relocation
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] text-deep">
                Make Portugal feel like home — without losing a year figuring it
                out.
              </h1>
              <p className="mt-8 text-lg md:text-xl text-stone/75 max-w-xl leading-relaxed">
                Boutique relocation services led by a Portuguese local. From
                your first call to your first dinner in your new home.
              </p>
              <div className="mt-10">
                <TrackedLink
                  href="#consultation"
                  label="hero_consultation_pt"
                  locale="en"
                  className="inline-flex items-center gap-3 bg-deep text-ivory px-8 py-4 text-sm uppercase tracking-[0.2em] hover:bg-river transition-colors"
                >
                  Book a 30-minute consultation
                  <span aria-hidden>→</span>
                </TrackedLink>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative aspect-4/5 w-full max-w-md mx-auto lg:max-w-none lg:ml-auto overflow-hidden">
                <Image
                  src="/domingos.png"
                  alt="Domingos, Tagus Relocation founder"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 90vw"
                  className="object-cover"
                  priority
                />
              </div>
              <p className="mt-4 text-sm text-stone/60 text-center lg:text-right">
                Domingos · Founder, Portugal
              </p>
            </div>
          </div>
        </section>

        {/* WHO WE ARE */}
        <section className="bg-mist/40 py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-6">
              Who we are
            </p>
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-[1.3] text-deep">
              Tagus Relocation is led by Domingos, a native Portuguese
              consultant with the language, the contacts, and the on-the-ground
              network that took generations to build. We work with serious
              clients moving to Portugal — Lisbon, Cascais, Porto, the Algarve.
              Every relocation is handled personally.
            </p>
          </div>
        </section>

        {/* WHAT WE HANDLE */}
        <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-5">
                What we handle
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] text-deep">
                Every part of your move, owned end-to-end.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-10">
              {services.map((s) => (
                <div key={s.title}>
                  <s.Icon />
                  <h3 className="mt-6 font-serif text-xl text-deep">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-stone/70 leading-relaxed">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* SERVICE PACKAGES */}
        <section className="bg-deep text-ivory py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">
                Service packages
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1]">
                Three ways we work together.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-px bg-ivory/10">
              {packages.map((p) => (
                <div
                  key={p.name}
                  className={`p-10 md:p-12 ${
                    p.featured ? "bg-river/30" : "bg-deep"
                  }`}
                >
                  <p className="text-xs uppercase tracking-[0.3em] text-gold mb-4">
                    {p.audience}
                  </p>
                  <h3 className="font-serif text-3xl md:text-4xl">{p.name}</h3>
                  <p className="mt-4 text-2xl font-serif text-ivory/90">
                    {p.price}
                  </p>
                  <p className="mt-6 text-sm text-ivory/75 leading-relaxed">
                    {p.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* HOW WE WORK */}
        <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-5">
                How we work
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] text-deep">
                Four steps. No surprises.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 md:gap-8">
              {steps.map((s) => (
                <div key={s.n} className="border-t border-stone/20 pt-6">
                  <p className="font-serif text-3xl text-gold">{s.n}</p>
                  <h3 className="mt-4 font-serif text-xl text-deep">
                    {s.title}
                  </h3>
                  <p className="mt-3 text-sm text-stone/70 leading-relaxed">
                    {s.body}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* TESTIMONIALS */}
        <section className="bg-mist/40 py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-5">
                Clients
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] text-deep">
                Quiet stories from people who landed well.
              </h2>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 md:gap-12">
              {testimonials.map((t) => (
                <figure key={t.name} className="flex flex-col">
                  <blockquote className="font-serif text-lg md:text-xl leading-[1.45] text-deep">
                    “{t.quote}”
                  </blockquote>
                  <figcaption className="mt-8 pt-6 border-t border-stone/20 flex items-center gap-4">
                    <div
                      aria-hidden
                      className="w-12 h-12 bg-mist border border-stone/15 flex items-center justify-center font-serif text-deep"
                    >
                      {t.initials}
                    </div>
                    <div>
                      <p className="text-sm font-medium text-deep">{t.name}</p>
                      <p className="text-xs text-stone/60">{t.origin}</p>
                    </div>
                  </figcaption>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* CTA + CALENDLY */}
        <section
          id="consultation"
          className="py-20 md:py-28 px-6 md:px-10 lg:px-14 scroll-mt-24"
        >
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">
              Begin
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-deep">
              Let&apos;s talk about your move.
            </h2>
            <p className="mt-6 text-lg text-stone/70">
              Free, no commitment. 30 minutes.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <CalendlyEmbed url={calendlyUrl} fallbackLocale="en" />
          </div>
        </section>
      </main>

      <Footer locale="en" />
    </>
  );
}

/* — Line-art icons — */

function IconWrap({ children }: { children: React.ReactNode }) {
  return (
    <svg
      width="32"
      height="32"
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.25"
      strokeLinecap="round"
      strokeLinejoin="round"
      className="text-deep"
      aria-hidden
    >
      {children}
    </svg>
  );
}

function VisaIcon() {
  return (
    <IconWrap>
      <rect x="6" y="4" width="20" height="24" rx="1" />
      <line x1="10" y1="9" x2="22" y2="9" />
      <circle cx="16" cy="17" r="3" />
      <line x1="10" y1="24" x2="22" y2="24" />
    </IconWrap>
  );
}

function HomeIcon() {
  return (
    <IconWrap>
      <path d="M5 14 L16 5 L27 14" />
      <path d="M8 12 V27 H24 V12" />
      <rect x="14" y="19" width="4" height="8" />
    </IconWrap>
  );
}

function TaxIcon() {
  return (
    <IconWrap>
      <circle cx="16" cy="16" r="11" />
      <path d="M19 11 H14 a3 3 0 0 0 0 6 h4 a3 3 0 0 1 0 6 H13" />
      <line x1="16" y1="8" x2="16" y2="11" />
      <line x1="16" y1="23" x2="16" y2="26" />
    </IconWrap>
  );
}

function ConciergeIcon() {
  return (
    <IconWrap>
      <path d="M5 24 H27" />
      <path d="M7 24 V20 a9 9 0 0 1 18 0 v4" />
      <line x1="16" y1="11" x2="16" y2="8" />
      <line x1="13" y1="8" x2="19" y2="8" />
    </IconWrap>
  );
}
