import { getUmamiConfig } from "@/lib/umami";
import { AnalyticsScripts } from "@/components/analytics-scripts";
import { ContactClickTracker } from "@/components/contact-click-tracker";

/**
 * Polar Umami tags. Renders nothing when UMAMI_WEBSITE_ID is unset, on Vercel
 * previews (branch builds must not count as visits) or under /admin.
 * Recorder is the heatmap helper used on other Polar sites: inert until
 * heatmaps are enabled for the website in Umami; session replay stays off.
 */
export function Analytics() {
  const umami = getUmamiConfig();
  if (!umami) return null;

  return (
    <>
      <AnalyticsScripts umami={umami} />
      <ContactClickTracker />
    </>
  );
}
