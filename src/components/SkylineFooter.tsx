import React, { useEffect, useRef, useState } from "react";
import { ArrowUp } from "lucide-react";
import { navigateTo } from "../utils/navigation";

interface FooterLink {
  label: string;
  href: string;
  external?: boolean;
}

interface FooterColumn {
  title: string;
  links: FooterLink[];
}

interface SkylineLandmark {
  id: string;
  name: string;
  city: string;
  points: string;
  baseX: number;
  baseY: number;
  labelX: number;
  labelY: number;
}

const SKYLINE_WIDTH = 2688;
const SKYLINE_HEIGHT = 970;

const MOBILE_SKYLINE_WIDTH = 2160;
const MOBILE_SKYLINE_HEIGHT = 1848;

const MOBILE_SKYLINE_LANDMARKS: SkylineLandmark[] = [
  {
    id: "m-burj-khalifa",
    name: "Burj Khalifa",
    city: "Dubai",
    points: "80,1040 80,620 100,480 116,280 139,104 162,280 176,480 198,660 198,1040",
    baseX: 139,
    baseY: 1040,
    labelX: 320,
    labelY: 90,
  },
  {
    id: "m-dubai-skyline",
    name: "Museum of the Future",
    city: "Dubai",
    points: "210,1040 210,690 250,586 290,620 350,690 420,760 420,1040",
    baseX: 300,
    baseY: 1040,
    labelX: 310,
    labelY: 560,
  },
  {
    id: "m-duomo-di-milano",
    name: "Duomo di Milano",
    city: "Milan",
    points: "680,1040 680,740 740,660 800,590 860,520 920,586 980,650 1080,760 1080,1040",
    baseX: 880,
    baseY: 1040,
    labelX: 860,
    labelY: 500,
  },
  {
    id: "m-ulun-danu-beratan",
    name: "Ulun Danu Beratan",
    city: "Bali",
    points: "1450,1040 1450,720 1490,620 1525,580 1560,630 1600,720 1600,1040",
    baseX: 1525,
    baseY: 1040,
    labelX: 1525,
    labelY: 556,
  },
  {
    id: "m-mount-agung",
    name: "Mount Agung",
    city: "Bali",
    points: "1610,1040 1610,720 1680,665 1780,645 1880,665 1960,720 1960,1040",
    baseX: 1785,
    baseY: 1040,
    labelX: 1785,
    labelY: 622,
  },
];

const SKYLINE_LANDMARKS: SkylineLandmark[] = [
  {
    id: "big-ben",
    name: "Big Ben",
    city: "London",
    points: "392,810 392,630 400,530 412,520 422,492 432,458 441,428 451,472 462,488 472,524 478,708 478,810",
    baseX: 438,
    baseY: 810,
    labelX: 441,
    labelY: 416,
  },
  {
    id: "tower-bridge",
    name: "Tower Bridge",
    city: "London",
    points: "486,810 486,700 508,680 518,620 530,614 542,596 558,606 574,616 582,658 618,658 634,638 634,810",
    baseX: 558,
    baseY: 810,
    labelX: 556,
    labelY: 584,
  },
  {
    id: "london-eye",
    name: "London Eye",
    city: "London",
    points: "636,810 636,632 652,596 672,570 700,554 732,548 762,554 790,576 814,612 826,642 826,810",
    baseX: 731,
    baseY: 810,
    labelX: 731,
    labelY: 536,
  },
  {
    id: "wat-arun",
    name: "Wat Arun",
    city: "Bangkok",
    points: "842,810 842,704 852,620 864,610 876,626 884,668 906,642 932,690 956,648 972,590 986,518 1002,456 1012,422 1024,438 1036,464 1046,534 1058,606 1072,658 1094,698 1112,642 1134,622 1146,610 1158,634 1158,810",
    baseX: 1004,
    baseY: 810,
    labelX: 1012,
    labelY: 408,
  },
  {
    id: "burj-al-arab",
    name: "Burj Al Arab",
    city: "Dubai",
    points: "1168,810 1168,648 1192,652 1202,602 1214,570 1222,552 1236,578 1246,608 1264,622 1278,658 1278,810",
    baseX: 1224,
    baseY: 810,
    labelX: 1224,
    labelY: 538,
  },
  {
    id: "burj-khalifa",
    name: "Burj Khalifa",
    city: "Dubai",
    points: "1286,810 1286,704 1300,670 1310,502 1320,392 1332,248 1344,190 1354,262 1364,436 1374,536 1384,686 1384,810",
    baseX: 1342,
    baseY: 810,
    labelX: 1344,
    labelY: 176,
  },
  {
    id: "museum-of-the-future",
    name: "Museum of the Future",
    city: "Dubai",
    points: "1406,810 1406,670 1420,582 1432,516 1442,478 1456,522 1482,552 1512,568 1528,646 1546,668 1546,810",
    baseX: 1474,
    baseY: 810,
    labelX: 1468,
    labelY: 464,
  },
  {
    id: "duomo-di-milano",
    name: "Duomo di Milano",
    city: "Milan",
    points: "1628,810 1628,684 1642,598 1662,574 1678,582 1692,596 1702,540 1722,580 1742,494 1764,500 1786,458 1806,498 1832,498 1852,574 1874,538 1894,618 1922,572 1948,638 1974,610 2002,554 2024,618 2044,648 2044,810",
    baseX: 1836,
    baseY: 810,
    labelX: 1796,
    labelY: 444,
  },
  {
    id: "ulun-danu-beratan",
    name: "Ulun Danu Beratan",
    city: "Bali",
    points: "2168,810 2168,622 2184,610 2196,562 2206,512 2224,486 2242,498 2258,538 2268,576 2292,586 2292,810",
    baseX: 2228,
    baseY: 810,
    labelX: 2226,
    labelY: 472,
  },
  {
    id: "mount-agung",
    name: "Mount Agung",
    city: "Bali",
    points: "2298,810 2298,574 2334,552 2368,532 2394,520 2428,522 2456,526 2486,544 2524,568 2556,592 2556,810",
    baseX: 2424,
    baseY: 810,
    labelX: 2418,
    labelY: 506,
  },
];

const FOOTER_COLUMNS: FooterColumn[] = [
  {
    title: "THE INDEX",
    links: [
      { label: "The Founder Films", href: "#/founder-films" },
      { label: "Brands A–Z", href: "#/brands" },
      { label: "Cities", href: "#/cities/seoul" },
      { label: "Craft Notes", href: "#/craft" },
      { label: "People of Cities", href: "#/people" },
      { label: "Shopping Guides", href: "#/shopping-guides" },
      { label: "The Journal", href: "#/journal" },
    ],
  },
  {
    title: "THE LIBRARY",
    links: [
      { label: "About Us", href: "#/about" },
      { label: "Media", href: "#/media" },
      { label: "Social", href: "#/social" },
      { label: "Contact", href: "#/contact" },
    ],
  },
  {
    title: "FOLLOW",
    links: [
      { label: "YouTube", href: "https://www.youtube.com/@TheFashionLibrary26", external: true },
      { label: "Instagram", href: "https://www.instagram.com/shalika_consult/", external: true },
      { label: "Apple Podcasts", href: "https://podcasts.apple.com", external: true },
      { label: "Substack", href: "https://substack.com", external: true },
      { label: "LinkedIn", href: "https://linkedin.com", external: true },
      { label: "Facebook", href: "https://facebook.com", external: true },
    ],
  },
  {
    title: "WRITE TO US",
    links: [
      { label: "contact@the-fashion-library.com", href: "mailto:contact@the-fashion-library.com" },
      { label: "Compose an enquiry ↗", href: "#/contact" },
    ],
  },
];

const BARCODE_WIDTHS = [
  2, 1, 3, 1, 1, 2, 1, 3, 2, 1, 1, 2, 3, 1, 1, 2, 1, 1, 3, 2, 1, 2, 1, 3, 1, 1, 2, 1, 2, 1,
];

function Barcode({ code = "2019082025" }: { code?: string }) {
  let cursor = 0;
  const rects = BARCODE_WIDTHS.map((w, i) => {
    const x = cursor;
    cursor += w + (i % 2 === 0 ? 1.5 : 2);
    return <rect key={i} x={x} y={0} width={w} height={28} fill="#3B0A10" />;
  });

  return (
    <div className="flex flex-col items-end gap-1">
      <svg
        viewBox={`0 0 ${cursor} 28`}
        className="w-[88px] sm:w-[116px] md:w-[132px] h-6 sm:h-7 md:h-8 block"
        aria-hidden="true"
      >
        {rects}
      </svg>
      <span className="font-sans text-[9px] sm:text-[10px] tracking-[0.2em] text-[#3B0A10] tabular-nums">
        {code}
      </span>
    </div>
  );
}

export interface SkylineFooterProps {
  foundingYear?: string;
}

export default function SkylineFooter({ foundingYear = "2018" }: SkylineFooterProps) {
  const [hoveredId, setHoveredId] = useState<string | null>(null);
  const [focusedId, setFocusedId] = useState<string | null>(null);
  const [tappedId, setTappedId] = useState<string | null>(null);
  const stageRef = useRef<HTMLDivElement>(null);

  const activeId = hoveredId ?? focusedId ?? tappedId;

  useEffect(() => {
    const handleOutside = (e: PointerEvent) => {
      if (stageRef.current && !stageRef.current.contains(e.target as Node)) {
        setTappedId(null);
      }
    };
    document.addEventListener("pointerdown", handleOutside);
    return () => document.removeEventListener("pointerdown", handleOutside);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative z-10 w-full overflow-hidden bg-[#3B0A10] text-[#ebe9ce]">
      <style>{`
        .skyline-landmark-layer {
          transform-box: view-box;
          transform: translateY(0px) scale(1);
          filter: drop-shadow(0 0 0 rgba(59, 10, 16, 0));
          transition: transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1),
                      filter 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
          will-change: transform, filter;
        }
        .skyline-landmark-layer.is-active {
          transform: translateY(-10px) scale(1.06);
          filter: drop-shadow(0 14px 18px rgba(59, 10, 16, 0.28));
        }
        .skyline-landmark-backing {
          opacity: 0;
          transition: opacity 0.28s ease;
        }
        .skyline-landmark-backing.is-active {
          opacity: 1;
        }
        .skyline-landmark-hit {
          cursor: pointer;
          outline: none;
        }
        .skyline-landmark-label {
          opacity: 0;
          transform: translate(-50%, calc(-100% + 6px));
          transition: opacity 0.28s ease, transform 0.35s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .skyline-landmark-label.is-active {
          opacity: 1;
          transform: translate(-50%, -100%);
        }
        @media (prefers-reduced-motion: reduce) {
          .skyline-landmark-layer,
          .skyline-landmark-backing,
          .skyline-landmark-label {
            transition: none !important;
          }
          .skyline-landmark-layer.is-active {
            transform: none;
            filter: drop-shadow(0 8px 12px rgba(59, 10, 16, 0.22));
          }
          .skyline-landmark-label.is-active {
            transform: translate(-50%, -100%);
          }
        }
      `}</style>

      {/* Panoramic Skyline Illustration Trimmed Cleanly to the Sky Line Above the Buildings */}
      <div ref={stageRef} className="relative w-full overflow-hidden bg-[#ebe9ce] leading-none pt-20 md:pt-0">
        <div className="absolute inset-x-0 top-0 z-20 grid grid-cols-3 items-center px-5 sm:px-8 md:px-12 pt-5 sm:pt-7 md:pt-9 pointer-events-none">
          {/* Left: Official Oxblood FL Logo */}
          <div className="flex justify-start">
            <img
              src="/brand-logo-official.png"
              alt="The Fashion Library"
              className="h-8 sm:h-11 md:h-14 w-auto object-contain select-none"
              draggable={false}
            />
          </div>

          {/* Center: EST. Year */}
          <div className="flex flex-col items-center text-center text-[#3B0A10] font-sans leading-tight">
            <span className="text-[9px] sm:text-[10px] md:text-[11px] font-medium uppercase tracking-[0.26em] opacity-80">
              EST.
            </span>
            <span className="text-sm sm:text-lg md:text-xl font-medium tracking-[0.18em] mt-0.5 tabular-nums">
              {foundingYear}
            </span>
          </div>

          {/* Right: Barcode */}
          <div className="flex justify-end">
            <Barcode code={`${foundingYear}082025`} />
          </div>
        </div>

        {/* Shared-viewBox interactive SVG skyline (Desktop) */}
        <div className="hidden md:block relative">
          <svg
            viewBox={`0 0 ${SKYLINE_WIDTH} ${SKYLINE_HEIGHT}`}
            className="block w-full h-auto select-none"
            role="img"
            aria-label="Interactive panoramic skyline of London, Bangkok, Dubai, Milan, and Bali"
          >
            <defs>
              {SKYLINE_LANDMARKS.map((lm) => (
                <clipPath key={lm.id} id={`skyline-clip-${lm.id}`}>
                  <polygon points={lm.points} />
                </clipPath>
              ))}
            </defs>

            {/* Unmodified base skyline artwork */}
            <image
              href="/images/footer-skyline.svg"
              x={0}
              y={0}
              width={SKYLINE_WIDTH}
              height={SKYLINE_HEIGHT}
              preserveAspectRatio="xMidYMid meet"
            />

            {/* Per-landmark cutout backing & lifted silhouette (active rendered last so it stays on top) */}
            {[...SKYLINE_LANDMARKS]
              .sort((a, b) => (a.id === activeId ? 1 : b.id === activeId ? -1 : 0))
              .map((lm) => {
                const isActive = activeId === lm.id;
                return (
                  <g key={`visual-${lm.id}`} pointerEvents="none">
                    <polygon
                      points={lm.points}
                      fill="#ebe9ce"
                      className={`skyline-landmark-backing${isActive ? " is-active" : ""}`}
                    />
                    <g
                      className={`skyline-landmark-layer${isActive ? " is-active" : ""}`}
                      style={{ transformOrigin: `${lm.baseX}px ${lm.baseY}px` }}
                    >
                      <image
                        href="/images/footer-skyline.svg"
                        x={0}
                        y={0}
                        width={SKYLINE_WIDTH}
                        height={SKYLINE_HEIGHT}
                        preserveAspectRatio="xMidYMid meet"
                        clipPath={`url(#skyline-clip-${lm.id})`}
                      />
                    </g>
                  </g>
                );
              })}

            {/* Tight polygon hit areas aligned via the same viewBox */}
            {SKYLINE_LANDMARKS.map((lm) => (
              <polygon
                key={`hit-${lm.id}`}
                points={lm.points}
                fill="transparent"
                role="button"
                tabIndex={0}
                aria-label={`${lm.name}, ${lm.city}`}
                aria-pressed={tappedId === lm.id}
                className="skyline-landmark-hit"
                onPointerEnter={(e) => {
                  if (e.pointerType === "mouse") setHoveredId(lm.id);
                }}
                onPointerLeave={(e) => {
                  if (e.pointerType === "mouse") {
                    setHoveredId((curr) => (curr === lm.id ? null : curr));
                  }
                }}
                onFocus={() => setFocusedId(lm.id)}
                onBlur={() => setFocusedId((curr) => (curr === lm.id ? null : curr))}
                onClick={() => setTappedId((curr) => (curr === lm.id ? null : lm.id))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setTappedId((curr) => (curr === lm.id ? null : lm.id));
                  } else if (e.key === "Escape") {
                    setTappedId(null);
                    setFocusedId(null);
                    setHoveredId(null);
                  }
                }}
              />
            ))}
          </svg>

          {/* Fade-in landmark labels aligned to the shared viewBox */}
          <div className="pointer-events-none absolute inset-0 z-10">
            {SKYLINE_LANDMARKS.map((lm) => {
              const isActive = activeId === lm.id;
              return (
                <div
                  key={`label-${lm.id}`}
                  aria-hidden={!isActive}
                  className={`skyline-landmark-label absolute whitespace-nowrap rounded-full bg-[#3B0A10] px-3 py-1 sm:px-3.5 sm:py-1.5 text-center shadow-[0_8px_20px_rgba(59,10,16,0.22)]${
                    isActive ? " is-active" : ""
                  }`}
                  style={{
                    left: `${(lm.labelX / SKYLINE_WIDTH) * 100}%`,
                    top: `${(lm.labelY / SKYLINE_HEIGHT) * 100}%`,
                  }}
                >
                  <span className="block font-serif text-[12px] sm:text-[13px] leading-tight text-[#ebe9ce]">
                    {lm.name}
                  </span>
                  <span className="block font-sans text-[9px] sm:text-[9.5px] uppercase tracking-[0.2em] text-[#ebe9ce]/75 leading-tight mt-0.5">
                    {lm.city}
                  </span>
                </div>
              );
            })}
          </div>
        </div>

        {/* Shared-viewBox interactive SVG skyline (Phone view only) */}
        <div className="block md:hidden relative">
          <svg
            viewBox={`0 0 ${MOBILE_SKYLINE_WIDTH} ${MOBILE_SKYLINE_HEIGHT}`}
            className="block w-full h-auto select-none"
            role="img"
            aria-label="Interactive panoramic skyline of Dubai, Milan, and Bali"
          >
            <defs>
              {MOBILE_SKYLINE_LANDMARKS.map((lm) => (
                <clipPath key={lm.id} id={`skyline-clip-${lm.id}`}>
                  <polygon points={lm.points} />
                </clipPath>
              ))}
            </defs>

            <image
              href="/images/footer-skyline-mobile.svg"
              x={0}
              y={0}
              width={MOBILE_SKYLINE_WIDTH}
              height={MOBILE_SKYLINE_HEIGHT}
              preserveAspectRatio="xMidYMid meet"
            />

            {[...MOBILE_SKYLINE_LANDMARKS]
              .sort((a, b) => (a.id === activeId ? 1 : b.id === activeId ? -1 : 0))
              .map((lm) => {
                const isActive = activeId === lm.id;
                return (
                  <g key={`visual-${lm.id}`} pointerEvents="none">
                    <polygon
                      points={lm.points}
                      fill="#ebe9ce"
                      className={`skyline-landmark-backing${isActive ? " is-active" : ""}`}
                    />
                    <g
                      className={`skyline-landmark-layer${isActive ? " is-active" : ""}`}
                      style={{ transformOrigin: `${lm.baseX}px ${lm.baseY}px` }}
                    >
                      <image
                        href="/images/footer-skyline-mobile.svg"
                        x={0}
                        y={0}
                        width={MOBILE_SKYLINE_WIDTH}
                        height={MOBILE_SKYLINE_HEIGHT}
                        preserveAspectRatio="xMidYMid meet"
                        clipPath={`url(#skyline-clip-${lm.id})`}
                      />
                    </g>
                  </g>
                );
              })}

            {MOBILE_SKYLINE_LANDMARKS.map((lm) => (
              <polygon
                key={`hit-${lm.id}`}
                points={lm.points}
                fill="transparent"
                role="button"
                tabIndex={0}
                aria-label={`${lm.name}, ${lm.city}`}
                aria-pressed={tappedId === lm.id}
                className="skyline-landmark-hit"
                onClick={() => setTappedId((curr) => (curr === lm.id ? null : lm.id))}
                onFocus={() => setFocusedId(lm.id)}
                onBlur={() => setFocusedId((curr) => (curr === lm.id ? null : curr))}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setTappedId((curr) => (curr === lm.id ? null : lm.id));
                  } else if (e.key === "Escape") {
                    setTappedId(null);
                    setFocusedId(null);
                    setHoveredId(null);
                  }
                }}
              />
            ))}
          </svg>

          <div className="pointer-events-none absolute inset-0 z-10">
            {MOBILE_SKYLINE_LANDMARKS.map((lm) => {
              const isActive = activeId === lm.id;
              return (
                <div
                  key={`label-${lm.id}`}
                  aria-hidden={!isActive}
                  className={`skyline-landmark-label absolute whitespace-nowrap rounded-full bg-[#3B0A10] px-2.5 py-1 text-center shadow-[0_8px_20px_rgba(59,10,16,0.22)]${
                    isActive ? " is-active" : ""
                  }`}
                  style={{
                    left: `${(lm.labelX / MOBILE_SKYLINE_WIDTH) * 100}%`,
                    top: `${(lm.labelY / MOBILE_SKYLINE_HEIGHT) * 100}%`,
                  }}
                >
                  <span className="block font-serif text-[11px] leading-tight text-[#ebe9ce]">
                    {lm.name}
                  </span>
                  <span className="block font-sans text-[8.5px] uppercase tracking-[0.2em] text-[#ebe9ce]/75 leading-tight mt-0.5">
                    {lm.city}
                  </span>
                </div>
              );
            })}
          </div>
        </div>
      </div>

      {/* Menu Columns Overlapping Seamlessly Into the Solid Oxblood Bottom Band */}
      <div className="relative z-10 -mt-6 sm:-mt-10 md:-mt-16 lg:-mt-[6%] bg-gradient-to-b from-transparent via-[#3B0A10]/95 to-[#3B0A10]">
        <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 pt-8 pb-10 sm:pt-10 md:pt-12 md:pb-12">
          <div className="grid grid-cols-2 sm:grid-cols-2 md:grid-cols-4 gap-x-8 gap-y-10">
            {FOOTER_COLUMNS.map((col) => (
              <div key={col.title} className="min-w-0">
                <h3 className="font-sans text-[11px] font-bold uppercase tracking-[0.22em] text-[#ebe9ce]/65 mb-4">
                  {col.title}
                </h3>
                <ul className="space-y-2.5">
                  {col.links.map((link) => {
                    const isInternal = link.href.startsWith("#/");
                    return (
                      <li key={link.label}>
                        <a
                          href={link.href}
                          target={link.external ? "_blank" : undefined}
                          rel={link.external ? "noreferrer" : undefined}
                          onClick={
                            isInternal
                              ? (e) => {
                                  e.preventDefault();
                                  navigateTo(link.href.slice(1));
                                }
                              : undefined
                          }
                          className="font-serif text-[16px] sm:text-[17px] leading-snug text-[#ebe9ce] hover:text-[#ebe9ce]/75 transition-colors inline-block"
                        >
                          {link.label}
                        </a>
                      </li>
                    );
                  })}
                </ul>
              </div>
            ))}
          </div>
        </div>

        {/* Bottom Legal & Back-to-Top Strip */}
        <div className="border-t border-[#ebe9ce]/18">
          <div className="max-w-7xl mx-auto px-6 sm:px-10 md:px-12 py-5 flex flex-col sm:flex-row items-center justify-between gap-4 text-[11px] tracking-[0.08em] text-[#ebe9ce]/75 font-sans">
            <div className="flex items-center gap-3">
              <img
                src="/brand-logo.png"
                alt="The Fashion Library"
                className="h-6 w-auto object-contain"
              />
              <span className="uppercase tracking-[0.14em] text-[#ebe9ce]/85">
                © {new Date().getFullYear()} The Fashion Library
              </span>
            </div>

            <p className="text-center text-[11px] tracking-[0.12em] uppercase text-[#ebe9ce]/65">
              Est. {foundingYear} · Luxury, Fashion, Craft &amp; Culture
            </p>

            <button
              type="button"
              onClick={scrollToTop}
              className="inline-flex items-center gap-2 rounded-full border border-[#ebe9ce]/35 bg-[#ebe9ce]/10 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.12em] text-[#ebe9ce] hover:bg-[#ebe9ce] hover:text-[#3B0A10] transition-colors cursor-pointer"
            >
              <span>Back to top</span>
              <ArrowUp className="w-3.5 h-3.5" strokeWidth={2.2} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
}
