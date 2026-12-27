"use client";

import { useEffect } from "react";
import { trackUmamiEvent, umamiClickLocation } from "@/lib/umami-track";

/** Delegated tel:/mailto: tracking for the public site. Admin is ignored. */
export function ContactClickTracker() {
  useEffect(() => {
    const onClick = (event: MouseEvent) => {
      try {
        if (window.location.pathname.startsWith("/admin")) return;
        const target = event.target;
        if (!(target instanceof Element)) return;
        const link = target.closest("a[href]");
        if (!link) return;
        const href = (link.getAttribute("href") ?? "").trim();
        const location = umamiClickLocation(link);
        if (/^tel:/i.test(href)) {
          trackUmamiEvent("phone_click", { location });
        } else if (/^mailto:/i.test(href)) {
          trackUmamiEvent("email_click", { location });
        }
      } catch {
        /* tracking must never break navigation */
      }
    };

    document.addEventListener("click", onClick, true);
    return () => document.removeEventListener("click", onClick, true);
  }, []);

  return null;
}
