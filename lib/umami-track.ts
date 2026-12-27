/**
 * Browser helper around window.umami.track. Never throws: missing, blocked,
 * or not-yet-loaded Umami is a no-op (with a short retry so a fast form
 * submit still records once the tag arrives).
 */

export type UmamiEventName = "lead_submitted" | "phone_click" | "email_click";

type UmamiTracker = {
  track: (event: string, data?: Record<string, string>) => void;
};

declare global {
  interface Window {
    umami?: UmamiTracker;
  }
}

function send(name: UmamiEventName, data?: Record<string, string>): boolean {
  try {
    const track = window.umami?.track;
    if (typeof track !== "function") return false;
    track(name, data);
    return true;
  } catch {
    return true;
  }
}

export function trackUmamiEvent(
  name: UmamiEventName,
  data?: Record<string, string>,
): void {
  if (typeof window === "undefined") return;
  if (send(name, data)) return;

  let attempts = 0;
  const timer = window.setInterval(() => {
    attempts += 1;
    if (send(name, data) || attempts >= 20) {
      window.clearInterval(timer);
    }
  }, 500);
}

/** Page region for click events — never the phone number or address. */
export function umamiClickLocation(el: Element): string {
  for (let node: Element | null = el; node && node !== document.body; node = node.parentElement) {
    const tag = node.tagName;
    const role = node.getAttribute("role");
    if (tag === "HEADER" || role === "banner") return "header";
    if (tag === "FOOTER" || role === "contentinfo") return "footer";
    if (tag === "MAIN" || role === "main") return "main";
  }
  return "other";
}
