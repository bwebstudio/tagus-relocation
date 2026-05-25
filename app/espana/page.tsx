import type { Metadata } from "next";
import Image from "next/image";
import { NavBar } from "../_components/NavBar";
import { Footer } from "../_components/Footer";
import { CalendlyEmbed } from "../_components/CalendlyEmbed";
import { TrackedLink } from "../_components/TrackedLink";

export const metadata: Metadata = {
  title: "Mudarse a España — Tagus Relocation",
  description:
    "Acompañamiento boutique para argentinos que se mudan a España. Visados, NIE, vivienda, escolarización — todo de la mano de alguien que ya pasó por eso.",
  alternates: { canonical: "/espana" },
  openGraph: {
    title: "Mudarse a España — Tagus Relocation",
    description:
      "Acompañamiento boutique para argentinos que se mudan a España.",
    locale: "es_AR",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Mudarse a España — Tagus Relocation",
    description:
      "Acompañamiento boutique para argentinos que se mudan a España.",
  },
};

const services = [
  {
    title: "Visado y residencia",
    body: "Nómada digital, no lucrativo, arraigo, reagrupación. Te armamos la estrategia que te corresponde.",
    Icon: VisaIcon,
  },
  {
    title: "NIE, empadronamiento, banco",
    body: "Lo que nadie te explica bien: cita previa, padrón, cuenta sin residencia, sanidad pública.",
    Icon: PaperIcon,
  },
  {
    title: "Vivienda y escolarización",
    body: "Alquileres reales (no truchos), barrios que tienen sentido, colegios públicos, concertados o privados.",
    Icon: HomeIcon,
  },
  {
    title: "Nacionalidad española",
    body: "Camino a la nacionalidad después de 2 años. Te lo planificamos desde el día uno.",
    Icon: StarIcon,
  },
];

const packages = [
  {
    name: "Aterrizaje Esencial",
    price: "€1.800 – €2.800",
    audience: "Para quien ya llega con visado",
    body: "NIE, empadronamiento, banco, sanidad, primera semana orientada.",
  },
  {
    name: "Relocation Completo",
    price: "€5.000 – €7.500",
    audience: "Para familias y profesionales",
    body: "Todo lo anterior más visado, vivienda, escolarización, autónomo, asesor fiscal primer año.",
    featured: true,
  },
  {
    name: "VIP Concierge",
    price: "€12.000 – €18.000",
    audience: "A medida",
    body: "Full más estrategia patrimonial, homologación de título, acompañamiento 12 meses, camino a la nacionalidad.",
  },
];

const steps = [
  {
    n: "01",
    title: "Llamada diagnóstica",
    body: "20 minutos para entender tu situación. Gratis, sin compromiso.",
  },
  {
    n: "02",
    title: "Hoja de ruta personalizada",
    body: "Un plan con tiempos, costos y decisiones — adaptado a vos.",
  },
  {
    n: "03",
    title: "Ejecución de trámites",
    body: "Nos hacemos cargo de papeles, citas, gestores y logística.",
  },
  {
    n: "04",
    title: "Acompañamiento post-llegada",
    body: "Seguimos con vos cuando ya estás acá. No te soltamos en el aeropuerto.",
  },
];

const testimonials = [
  {
    initials: "ML",
    name: "Martina L.",
    origin: "Buenos Aires → Barcelona",
    quote:
      "[PLACEHOLDER] Sonia me ahorró meses de averiguar cosas mal. Llegué con el NIE, cuenta, alquiler y colegio del nene resuelto. Vale cada euro.",
  },
  {
    initials: "FG",
    name: "Federico G.",
    origin: "Rosario → Madrid",
    quote:
      "[PLACEHOLDER] Vinimos sin red. El visado de nómada digital lo armamos con ella en seis semanas. Lo que más valoro: te dice cuándo conviene esperar y cuándo no.",
  },
  {
    initials: "CR",
    name: "Carla & Diego",
    origin: "Mendoza → Valencia",
    quote:
      "[PLACEHOLDER] Nos trataron como personas, no como expediente. A los tres meses ya estábamos cocinando en nuestra casa nueva.",
  },
];

export default function EspanaPage() {
  const calendlyUrl = process.env.NEXT_PUBLIC_CALENDLY_ES;

  return (
    <div lang="es">
      <NavBar locale="es" />

      <main className="flex flex-1 flex-col">
        {/* HERO */}
        <section className="relative pt-32 md:pt-40 pb-20 md:pb-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            <div className="lg:col-span-7 order-2 lg:order-1">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-6">
                España · Acompañamiento boutique
              </p>
              <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl xl:text-7xl leading-[1.05] text-deep">
                Mudate a España sin perder un año averiguando cómo.
              </h1>
              <p className="mt-8 text-lg md:text-xl text-stone/75 max-w-xl leading-relaxed">
                Te acompañamos en todo el proceso — desde Argentina hasta tu
                primera cena en tu casa nueva en España.
              </p>
              <div className="mt-10">
                <TrackedLink
                  href="#consulta"
                  label="hero_consultation_es"
                  locale="es"
                  className="inline-flex items-center gap-3 bg-deep text-ivory px-8 py-4 text-sm uppercase tracking-[0.2em] hover:bg-river transition-colors"
                >
                  Reservá una consulta gratuita
                  <span aria-hidden>→</span>
                </TrackedLink>
              </div>
            </div>

            <div className="lg:col-span-5 order-1 lg:order-2">
              <div className="relative aspect-4/5 w-full max-w-md mx-auto lg:max-w-none lg:ml-auto overflow-hidden">
                <Image
                  src="/sonia.png"
                  alt="Sonia, Tagus Relocation España"
                  fill
                  sizes="(min-width: 1024px) 40vw, (min-width: 640px) 60vw, 90vw"
                  className="object-cover"
                  priority
                />
              </div>
              <p className="mt-4 text-sm text-stone/60 text-center lg:text-right">
                Sonia · Argentina en Barcelona
              </p>
            </div>
          </div>
        </section>

        {/* QUIÉNES SOMOS */}
        <section className="bg-mist/40 py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-4xl mx-auto">
            <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-6">
              Quiénes somos
            </p>
            <p className="font-serif text-2xl md:text-3xl lg:text-4xl leading-[1.3] text-deep">
              Soy Sonia, argentina, vivo en Barcelona hace casi dos años. Pasé
              por todo lo que te toca pasar a vos: visados, NIE, alquileres
              truchos, homologaciones eternas, días enteros perdidos en cita
              previa. Tagus Relocation nació para que no aprendas por las
              malas.
            </p>
          </div>
        </section>

        {/* QUÉ HACEMOS */}
        <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-5">
                Qué hacemos
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] text-deep">
                Todo lo que necesitás, sin tener que aprenderlo a los golpes.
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

        {/* PAQUETES */}
        <section className="bg-deep text-ivory py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">
                Paquetes
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1]">
                Tres formas de trabajar juntos.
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

        {/* CÓMO TRABAJAMOS */}
        <section className="py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-5">
                Cómo trabajamos
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] text-deep">
                Cuatro pasos. Sin sorpresas.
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

        {/* TESTIMONIOS */}
        <section className="bg-mist/40 py-20 md:py-28 px-6 md:px-10 lg:px-14">
          <div className="max-w-7xl mx-auto">
            <div className="max-w-2xl mb-16 md:mb-20">
              <p className="text-xs uppercase tracking-[0.3em] text-stone/60 mb-5">
                Clientes
              </p>
              <h2 className="font-serif text-3xl md:text-5xl leading-[1.1] text-deep">
                Historias reales de gente que aterrizó bien.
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
          id="consulta"
          className="py-20 md:py-28 px-6 md:px-10 lg:px-14 scroll-mt-24"
        >
          <div className="max-w-4xl mx-auto text-center mb-12 md:mb-16">
            <p className="text-xs uppercase tracking-[0.3em] text-gold mb-5">
              Empecemos
            </p>
            <h2 className="font-serif text-4xl md:text-5xl lg:text-6xl leading-[1.05] text-deep">
              Hablemos de tu mudanza.
            </h2>
            <p className="mt-6 text-lg text-stone/70">
              Gratis, sin compromiso. 20 minutos.
            </p>
          </div>
          <div className="max-w-4xl mx-auto">
            <CalendlyEmbed url={calendlyUrl} fallbackLocale="es" />
          </div>
        </section>
      </main>

      <Footer locale="es" />
    </div>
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

function PaperIcon() {
  return (
    <IconWrap>
      <path d="M9 4 H20 L24 8 V28 H9 Z" />
      <path d="M20 4 V8 H24" />
      <line x1="12" y1="14" x2="21" y2="14" />
      <line x1="12" y1="19" x2="21" y2="19" />
      <line x1="12" y1="24" x2="17" y2="24" />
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

function StarIcon() {
  return (
    <IconWrap>
      <path d="M16 5 L19 13 L27 13 L20.5 18 L23 26 L16 21 L9 26 L11.5 18 L5 13 L13 13 Z" />
    </IconWrap>
  );
}
