import Script from "next/script";
import { getUmamiConfig } from "@/lib/umami";
import { ContactClickTracker } from "@/components/contact-click-tracker";

/**
 * Polar Umami tags. Renders nothing when UMAMI_WEBSITE_ID is unset.
 * Recorder is the heatmap helper used on other Polar sites: inert until
 * heatmaps are enabled for the website in Umami; session replay stays off.
 */
export function Analytics() {
  const umami = getUmamiConfig();

  return (
    <>
      {umami ? (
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
      ) : null}
      <ContactClickTracker />
    </>
  );
}
