"use client";

import { useCallback, useSyncExternalStore } from "react";
import Script from "next/script";
import { usePathname } from "next/navigation";

type Status = "init" | "accepted" | "rejected" | "pending";
const STORAGE_KEY = "tagus_consent";
const CHANGE_EVENT = "tagus:consent-changed";

const copy = {
  en: {
    body: "We use cookies to measure how people use the site. You can change your choice anytime.",
    accept: "Accept",
    decline: "Decline",
  },
  es: {
    body: "Usamos cookies para medir el uso del sitio. Podés cambiar tu elección cuando quieras.",
    accept: "Aceptar",
    decline: "Rechazar",
  },
} as const;

function getStatus(): Status {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored === "accepted" || stored === "rejected") return stored;
    return "pending";
  } catch {
    return "pending";
  }
}

function subscribe(notify: () => void) {
  window.addEventListener("storage", notify);
  window.addEventListener(CHANGE_EVENT, notify);
  return () => {
    window.removeEventListener("storage", notify);
    window.removeEventListener(CHANGE_EVENT, notify);
  };
}

function writeStatus(value: "accepted" | "rejected") {
  try {
    localStorage.setItem(STORAGE_KEY, value);
  } catch {}
  window.dispatchEvent(new Event(CHANGE_EVENT));
}

type Props = {
  gaId?: string;
  pixelId?: string;
};

export function ClientAnalytics({ gaId, pixelId }: Props) {
  const status = useSyncExternalStore<Status>(
    subscribe,
    getStatus,
    () => "init"
  );
  const pathname = usePathname();

  const accept = useCallback(() => writeStatus("accepted"), []);
  const decline = useCallback(() => writeStatus("rejected"), []);

  const lang: "en" | "es" =
    pathname && pathname.startsWith("/espana") ? "es" : "en";
  const t = copy[lang];

  const showGA = status === "accepted" && Boolean(gaId);
  const showPixel = status === "accepted" && Boolean(pixelId);
  const showBanner = status === "pending";

  return (
    <>
      {showGA && (
        <>
          <Script
            src={`https://www.googletagmanager.com/gtag/js?id=${gaId}`}
            strategy="afterInteractive"
          />
          <Script id="ga4-init" strategy="afterInteractive">
            {`
              window.dataLayer = window.dataLayer || [];
              function gtag(){dataLayer.push(arguments);}
              window.gtag = gtag;
              gtag('js', new Date());
              gtag('config', '${gaId}', { anonymize_ip: true });
            `}
          </Script>
        </>
      )}

      {showPixel && (
        <Script id="meta-pixel-init" strategy="afterInteractive">
          {`
            !function(f,b,e,v,n,t,s)
            {if(f.fbq)return;n=f.fbq=function(){n.callMethod?
            n.callMethod.apply(n,arguments):n.queue.push(arguments)};
            if(!f._fbq)f._fbq=n;n.push=n;n.loaded=!0;n.version='2.0';
            n.queue=[];t=b.createElement(e);t.async=!0;
            t.src=v;s=b.getElementsByTagName(e)[0];
            s.parentNode.insertBefore(t,s)}(window,document,'script',
            'https://connect.facebook.net/en_US/fbevents.js');
            fbq('init', '${pixelId}');
            fbq('track', 'PageView');
          `}
        </Script>
      )}

      {showBanner && (
        <div
          role="dialog"
          aria-label="Cookie consent"
          className="fixed bottom-4 left-4 right-4 md:left-auto md:right-6 md:bottom-6 md:max-w-md z-50 bg-deep text-ivory p-6 shadow-[0_10px_40px_rgba(15,42,68,0.2)]"
        >
          <p className="text-sm leading-relaxed">{t.body}</p>
          <div className="mt-5 flex gap-3">
            <button
              type="button"
              onClick={accept}
              className="bg-gold text-deep px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-ivory transition-colors"
            >
              {t.accept}
            </button>
            <button
              type="button"
              onClick={decline}
              className="border border-ivory/30 text-ivory px-5 py-2.5 text-xs uppercase tracking-[0.2em] hover:bg-ivory/10 transition-colors"
            >
              {t.decline}
            </button>
          </div>
        </div>
      )}
    </>
  );
}
