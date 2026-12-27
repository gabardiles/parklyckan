/**
 * Polar Umami (self-hosted, cookieless). Server-only config: values are read
 * in the root layout and written into HTML, so no NEXT_PUBLIC_ prefix is
 * required. NEXT_PUBLIC_* aliases are accepted as a fallback.
 *
 *   UMAMI_WEBSITE_ID  this site's id in the Umami instance (required to load)
 *   UMAMI_URL         instance origin; defaults to Polar Umami
 */

export const DEFAULT_UMAMI_URL = "https://polar-umami.vercel.app";

export type UmamiConfig = {
  origin: string;
  websiteId: string;
  scriptSrc: string;
  recorderSrc: string;
};

function firstNonEmpty(...values: Array<string | undefined>): string {
  for (const value of values) {
    const trimmed = value?.trim();
    if (trimmed) return trimmed;
  }
  return "";
}

/** Null when the website id is unset or on a Vercel preview, so the layout can skip the tags. */
export function getUmamiConfig(
  env: Record<string, string | undefined> = process.env,
): UmamiConfig | null {
  const websiteId = firstNonEmpty(
    env.UMAMI_WEBSITE_ID,
    env.NEXT_PUBLIC_UMAMI_WEBSITE_ID,
  );
  if (!websiteId || env.VERCEL_ENV === "preview") return null;

  const origin = (
    firstNonEmpty(env.UMAMI_URL, env.NEXT_PUBLIC_UMAMI_URL) || DEFAULT_UMAMI_URL
  ).replace(/\/+$/, "");

  return {
    origin,
    websiteId,
    scriptSrc: `${origin}/script.js`,
    recorderSrc: `${origin}/recorder.js`,
  };
}
