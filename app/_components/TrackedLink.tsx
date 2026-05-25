"use client";

import Link from "next/link";
import { trackCTA, type Locale } from "@/lib/analytics";

type TrackedLinkProps = {
  href: string;
  label: string;
  locale?: Locale;
  className?: string;
  children: React.ReactNode;
  "aria-label"?: string;
};

export function TrackedLink({
  href,
  label,
  locale = "en",
  className,
  children,
  "aria-label": ariaLabel,
}: TrackedLinkProps) {
  const handler = () => trackCTA(label, locale);

  if (href.startsWith("#") || /^https?:\/\//.test(href)) {
    return (
      <a
        href={href}
        className={className}
        onClick={handler}
        aria-label={ariaLabel}
      >
        {children}
      </a>
    );
  }

  return (
    <Link
      href={href}
      className={className}
      onClick={handler}
      aria-label={ariaLabel}
    >
      {children}
    </Link>
  );
}
