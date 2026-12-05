import React, { useEffect, useRef } from "react";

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

function ScrollTrack({
  items,
  direction = "left",
  speed = 0.45,
}: {
  items: string[];
  direction?: "left" | "right";
  speed?: number;
}) {
  const trackRef = useRef<HTMLDivElement | null>(null);
  const groupRef = useRef<HTMLDivElement | null>(null);
  const repeated = [...items, ...items];

  useEffect(() => {
    const trackEl = trackRef.current;
    const groupEl = groupRef.current;
    if (!trackEl || !groupEl) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      trackEl.style.transform = "translate3d(0, 0, 0)";
      return;
    }

    let groupWidth = Math.max(1, groupEl.offsetWidth);
    let currentScroll = window.scrollY;
    let targetScroll = window.scrollY;
    let rafId = 0;
    let running = false;

    const applyTransform = (scrollPos: number) => {
      const responsiveSpeed = window.innerWidth < 640 ? speed * 0.82 : speed;
      const dist = scrollPos * responsiveSpeed;
      const wrapped = ((dist % groupWidth) + groupWidth) % groupWidth;
      const x = direction === "left" ? -wrapped : -(groupWidth - wrapped);
      trackEl.style.transform = `translate3d(${x.toFixed(2)}px, 0, 0)`;
    };

    const tick = () => {
      const diff = targetScroll - currentScroll;
      if (Math.abs(diff) < 0.25) {
        currentScroll = targetScroll;
        applyTransform(currentScroll);
        running = false;
        return;
      }
      currentScroll += diff * 0.14;
      applyTransform(currentScroll);
      rafId = requestAnimationFrame(tick);
    };

    const onScroll = () => {
      targetScroll = window.scrollY;
      if (!running) {
        running = true;
        rafId = requestAnimationFrame(tick);
      }
    };

    const updateWidth = () => {
      groupWidth = Math.max(1, groupEl.offsetWidth);
      applyTransform(currentScroll);
    };

    applyTransform(currentScroll);

    window.addEventListener("scroll", onScroll, { passive: true });

    let ro: ResizeObserver | null = null;
    if (typeof ResizeObserver !== "undefined") {
      ro = new ResizeObserver(updateWidth);
      ro.observe(groupEl);
    } else {
      window.addEventListener("resize", updateWidth);
    }

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", onScroll);
      if (ro) ro.disconnect();
      else window.removeEventListener("resize", updateWidth);
    };
  }, [direction, speed]);

  return (
    <div className="moving-banner-row" aria-hidden="true">
      <div ref={trackRef} className="moving-banner-track">
        {[0, 1].map((copyIdx) => (
          <div
            ref={copyIdx === 0 ? groupRef : undefined}
            className="moving-banner-group"
            key={copyIdx}
          >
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
        <ScrollTrack items={TOP_TRACK_ITEMS} direction="left" speed={0.48} />
        <ScrollTrack items={BOTTOM_TRACK_ITEMS} direction="right" speed={0.44} />
      </div>
    </section>
  );
}
