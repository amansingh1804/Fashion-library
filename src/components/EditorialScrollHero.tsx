import React, { useEffect, useRef, useState } from 'react';

const clamp = (v: number, min = 0, max = 1) => Math.min(Math.max(v, min), max);
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a), 0, 1);
const easeInOutCubic = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

interface EditorialScrollHeroProps {
  maskWord?: string;
  eyebrow?: string;
  headlineLines?: string[];
  imageUrl?: string;
}

export default function EditorialScrollHero({
  maskWord = 'THE ARCHIVE',
  eyebrow = '04 / LIVING INSTITUTION',
  headlineLines = ['CRAFT MEETS', 'CONVICTION.', 'MADE', 'ETERNAL.'],
  imageUrl = '/images/founder.png',
}: EditorialScrollHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [p, setP] = useState(0); // Smoothed scroll progress [0..1]

  useEffect(() => {
    let target = 0;
    let current = 0;
    let rafId: number;

    const onScroll = () => {
      if (!containerRef.current) return;
      const rect = containerRef.current.getBoundingClientRect();
      const maxScroll = rect.height - window.innerHeight;
      target = maxScroll > 0 ? clamp(-rect.top / maxScroll, 0, 1) : 0;
    };

    const tick = () => {
      current += (target - current) * 0.14;
      if (Math.abs(target - current) < 0.0001) current = target;
      setP(current);
      rafId = requestAnimationFrame(tick);
    };

    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll, { passive: true });
    onScroll();
    rafId = requestAnimationFrame(tick);
    return () => {
      window.removeEventListener('scroll', onScroll);
      window.removeEventListener('resize', onScroll);
      cancelAnimationFrame(rafId);
    };
  }, []);

  // Stage 1 (0% -> 30%): SVG Text Cutout Zoom
  const s1 = easeInOutCubic(range(p, 0.0, 0.30));
  const maskScale = 1 + Math.pow(s1, 2.2) * 36;
  const maskOpacity = 1 - range(p, 0.25, 0.30);

  // Stage 2 (30% -> 60%): Smooth geometric transitions without harsh blackouts
  const blockExpand = easeInOutCubic(range(p, 0.30, 0.40));
  const blockSlide = easeInOutCubic(range(p, 0.40, 0.48));
  const blockExit = easeInOutCubic(range(p, 0.48, 0.54));
  const shutterDrop = easeInOutCubic(range(p, 0.52, 0.58));
  const shutterFade = easeInOutCubic(range(p, 0.58, 0.65));

  // Stage 3 (60% -> 88%): Staggered Editorial Display Typography
  const textFadeOut = 1 - range(p, 0.88, 0.98);

  return (
    <div className="esh-section relative w-full bg-[#08080a] text-[#f5f2ec] select-none">
      <style>{CSS}</style>
      <section ref={containerRef} className="esh-scroll-track relative w-full h-[320vh]">
        <div className="esh-sticky sticky top-0 h-screen w-full overflow-hidden bg-[#0a0a0c]">
          {/* Background Studio Portrait with high clarity and vivid lighting */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src={imageUrl}
              alt="The Fashion Library Archive"
              className="w-full h-full object-cover object-[center_28%] transition-transform duration-200"
              style={{
                transform: `scale(${1.06 - s1 * 0.06})`,
                filter: `brightness(${1.08 - shutterFade * 0.15}) contrast(1.05) saturate(1.05)`,
              }}
            />
            {/* Subtle soft vignette only at the edges to ensure clear image visibility */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-black/30" />
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-transparent" />
          </div>

          {/* Stage 2A: Right-Half Subtle Geometric Shutter */}
          <div
            className="pointer-events-none absolute right-0 w-1/2 bg-[#0a0a0c]"
            style={{
              top: `${blockSlide * 50 + blockExit * 50}%`,
              height: `${blockExpand * 50}%`,
              opacity: blockExpand > 0 && blockExit < 1 ? 0.85 : 0,
            }}
          />

          {/* Stage 2B: Subtle Top Shutter Accent */}
          <div
            className="pointer-events-none absolute inset-x-0 top-0 bg-[#0a0a0c]"
            style={{
              height: `${shutterDrop * 60}%`,
              opacity: (1 - shutterFade) * 0.8,
            }}
          />

          {/* Stage 1: SVG Cutout Mask */}
          {maskOpacity > 0.001 && (
            <svg
              viewBox="0 0 1600 900"
              preserveAspectRatio="xMidYMid slice"
              className="pointer-events-none absolute inset-0 h-full w-full z-10"
              style={{ opacity: maskOpacity }}
            >
              <defs>
                <mask id="fashion-editorial-cutout">
                  <rect width="1600" height="900" fill="white" />
                  <g
                    style={{
                      transform: `scale(${maskScale})`,
                      transformOrigin: '800px 450px',
                    }}
                  >
                    <text
                      x="800"
                      y="450"
                      textAnchor="middle"
                      dominantBaseline="central"
                      fill="black"
                      fontFamily="'DM Sans', system-ui, sans-serif"
                      fontWeight="900"
                      fontSize="clamp(90px, 12vw, 175px)"
                      letterSpacing="-3"
                    >
                      {maskWord}
                    </text>
                  </g>
                </mask>
              </defs>
              <rect
                width="1600"
                height="900"
                fill="#08080a"
                mask="url(#fashion-editorial-cutout)"
              />
            </svg>
          )}

          {/* Stage 3: Staggered Editorial Display Headline */}
          <div
            className="pointer-events-none absolute bottom-12 left-6 z-20 max-w-4xl sm:bottom-16 sm:left-14 md:bottom-20 md:left-20"
            style={{ opacity: textFadeOut }}
          >
            <p
              className="mb-3 text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#c6a36a] uppercase"
              style={{
                opacity: easeOutQuart(range(p, 0.60, 0.66)),
                transform: `translateY(${(1 - easeOutQuart(range(p, 0.60, 0.66))) * 16}px)`,
              }}
            >
              {eyebrow}
            </p>
            <h1 className="font-serif italic tracking-tight text-[#f5f2ec] text-4xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.88] drop-shadow-md">
              {headlineLines.map((line, i) => {
                const start = 0.63 + i * 0.04;
                const t = easeOutQuart(range(p, start, start + 0.08));
                return (
                  <span
                    key={i}
                    className="block"
                    style={{
                      opacity: t,
                      transform: `translateY(${(1 - t) * 28}px)`,
                    }}
                  >
                    {line}
                  </span>
                );
              })}
            </h1>
          </div>
        </div>
      </section>
    </div>
  );
}

const CSS = `
.esh-section {
  position: relative;
  width: 100%;
}
.esh-sticky {
  position: sticky;
  top: 0;
  height: 100vh;
  width: 100%;
  overflow: hidden;
}
`;
