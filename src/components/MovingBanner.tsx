import React from "react";

const TOP_TRACK_ITEMS = [
  "THE FASHION LIBRARY",
  "LIVING ARCHIVE",
  "FOUNDER FILMS",
  "CURATED COUTURE",
  "HERITAGE TEXTILES",
  "EIGHT CITIES",
];

const BOTTOM_TRACK_ITEMS = [
  "ARCHIVE ACCESS OPEN",
  "TIMELESS SILHOUETTES",
  "INDEPENDENT VOICES",
  "PRINT & CINEMA",
  "ATELIER STORIES",
  "EST. 2019",
];

function MarqueeTrack({
  items,
  direction = "left",
}: {
  items: string[];
  direction?: "left" | "right";
}) {
  const repeated = [...items, ...items];

  return (
    <div className="moving-banner-row" aria-hidden="true">
      <div
        className={`moving-banner-track ${
          direction === "left" ? "marquee-left" : "marquee-right"
        }`}
      >
        {[0, 1].map((copyIdx) => (
          <div className="moving-banner-group" key={copyIdx}>
            {repeated.map((label, idx) => (
              <span className="moving-banner-item" key={`${copyIdx}-${idx}`}>
                <span className="moving-banner-text">{label}</span>
                <span className="moving-banner-dot">•</span>
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

export default function MovingBanner() {
  return (
    <section
      className="moving-banner-section"
      aria-label="The Fashion Library Highlights"
    >
      {/* Drifting atmospheric smoke layers */}
      <div className="moving-banner-smoke moving-banner-smoke-a" aria-hidden="true" />
      <div className="moving-banner-smoke moving-banner-smoke-b" aria-hidden="true" />
      <div className="moving-banner-vignette" aria-hidden="true" />

      <div className="moving-banner-inner">
        <MarqueeTrack items={TOP_TRACK_ITEMS} direction="left" />
        <MarqueeTrack items={BOTTOM_TRACK_ITEMS} direction="right" />
      </div>
    </section>
  );
}
