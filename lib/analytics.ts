type GtagFn = (...args: unknown[]) => void;
type FbqFn = (...args: unknown[]) => void;

type WindowWithTrackers = Window & {
  gtag?: GtagFn;
  fbq?: FbqFn;
};

export type Locale = "en" | "es";

export function trackCTA(label: string, locale: Locale = "en") {
  if (typeof window === "undefined") return;
  const w = window as WindowWithTrackers;

  w.gtag?.("event", "cta_click", { label, locale });
  w.fbq?.("trackCustom", "CTAClick", { label, locale });
}
