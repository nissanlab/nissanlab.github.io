"use client";

import Script from "next/script";

declare global {
  interface Window {
    _altmetric_embed_init?: () => void;
    __plumX?: { widgets?: { init?: () => void } };
  }
}

/*
 * Each vendor script renders its badges by itself on first load. Next.js loads
 * a script only once per visit, so when someone comes back to this page through
 * client-side navigation the new badge placeholders have to be wired up by hand.
 */
let altmetricLoaded = false;
let plumxLoaded = false;

/** Altmetric donut and PlumX plum print for one DOI. Hidden when there is no data. */
export function PublicationBadges({ doi }: { doi: string }) {
  return (
    <div className="flex shrink-0 items-center gap-3 md:flex-col md:gap-2">
      <div
        className="altmetric-embed"
        data-badge-type="donut"
        data-badge-popover="left"
        data-doi={doi}
        data-hide-no-mentions="true"
      />
      <a
        className="plumx-plum-print-popup"
        href={`https://plu.mx/plum/a/?doi=${doi}`}
        data-popup="left"
        data-size="medium"
        data-hide-when-empty="true"
        data-site="plum"
        aria-label="PlumX metrics"
      />
    </div>
  );
}

/** Loads the Altmetric and PlumX embed scripts. Render once per page. */
export default function PublicationMetricsScripts() {
  return (
    <>
      <Script
        src="https://d1bxh8uas1mnw7.cloudfront.net/assets/embed.js"
        onReady={() => {
          if (altmetricLoaded) window._altmetric_embed_init?.();
          altmetricLoaded = true;
        }}
      />
      <Script
        src="https://cdn.plu.mx/widget-popup.js"
        onReady={() => {
          if (plumxLoaded) window.__plumX?.widgets?.init?.();
          plumxLoaded = true;
        }}
      />
    </>
  );
}
