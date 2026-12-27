"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";
import type { UmamiConfig } from "@/lib/umami";

/** Public pages only: /admin shows applicants' personal details and is never measured. */
export function AnalyticsScripts({ umami }: { umami: UmamiConfig }) {
  if (usePathname().startsWith("/admin")) return null;

  return (
    <>
      <Script
        src={umami.scriptSrc}
        data-website-id={umami.websiteId}
        data-performance="true"
        strategy="afterInteractive"
      />
      <Script
        src={umami.recorderSrc}
        data-website-id={umami.websiteId}
        strategy="afterInteractive"
      />
    </>
  );
}
