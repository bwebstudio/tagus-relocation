"use client";

import Script from "next/script";

type CalendlyEmbedProps = {
  url?: string;
  fallbackLocale: "en" | "es";
};

const fallback = {
  en: {
    title: "Calendar not configured",
    body: "Set NEXT_PUBLIC_CALENDLY_PT in your environment to enable booking here.",
  },
  es: {
    title: "Calendario no configurado",
    body: "Definí NEXT_PUBLIC_CALENDLY_ES en tu entorno para habilitar las reservas.",
  },
} as const;

export function CalendlyEmbed({ url, fallbackLocale }: CalendlyEmbedProps) {
  if (!url) {
    const t = fallback[fallbackLocale];
    return (
      <div className="border border-dashed border-stone/30 bg-mist/50 p-10 text-center">
        <p className="font-serif text-2xl text-deep">{t.title}</p>
        <p className="mt-3 text-sm text-stone/70 max-w-md mx-auto">{t.body}</p>
      </div>
    );
  }

  return (
    <>
      <div
        className="calendly-inline-widget bg-ivory"
        data-url={url}
        style={{ minWidth: 320, height: 720 }}
      />
      <Script
        src="https://assets.calendly.com/assets/external/widget.js"
        strategy="afterInteractive"
      />
    </>
  );
}
