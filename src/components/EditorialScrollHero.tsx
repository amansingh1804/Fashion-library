import React, { useEffect, useRef, useState } from 'react';

const clamp = (v: number, min = 0, max = 1) => Math.min(Math.max(v, min), max);
const range = (v: number, a: number, b: number) => clamp((v - a) / (b - a), 0, 1);
const easeOutQuart = (t: number) => 1 - Math.pow(1 - t, 4);

interface EditorialScrollHeroProps {
  maskWord?: string;
  eyebrow?: string;
  headlineLines?: string[];
  imageUrl?: string;
}

export default function EditorialScrollHero({
  eyebrow = '04 / LIVING INSTITUTION',
  headlineLines = ['Craft meets', 'conviction.', 'Made', 'eternal.'],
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
      const startTop = window.innerHeight * 0.65;
      const endTop = -(rect.height - window.innerHeight);
      const totalSpan = Math.max(1, startTop - endTop);
      target = clamp((startTop - rect.top) / totalSpan, 0, 1);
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

  const imgZoom = 1.06 - easeOutQuart(range(p, 0.0, 0.65)) * 0.06;
  const eyebrowT = easeOutQuart(range(p, 0.12, 0.30));

  return (
    <div className="esh-section relative w-full bg-[#3B0A10] text-[#ebe9ce] select-none">
      <style>{CSS}</style>
      <section ref={containerRef} className="esh-scroll-track relative w-full h-[165vh]">
        <div className="esh-sticky sticky top-0 h-screen w-full overflow-hidden bg-[#3B0A10]">
          {/* Background Studio Portrait */}
          <div className="absolute inset-0 w-full h-full overflow-hidden">
            <img
              src={imageUrl}
              alt="The Fashion Library Archive"
              className="w-full h-full object-cover object-[center_28%] transition-transform duration-200"
              style={{
                transform: `scale(${imgZoom})`,
                filter: 'contrast(1.04) saturate(1.02)',
              }}
            />
          </div>

          {/* Left-Side Staggered Editorial Display Reveal */}
          <div className="pointer-events-none absolute bottom-12 left-6 z-20 max-w-4xl sm:bottom-16 sm:left-14 md:bottom-20 md:left-20">
            <p
              className="mb-4 sm:mb-5 text-[11px] sm:text-xs font-medium tracking-[0.22em] text-[#ebe9ce] uppercase"
              style={{
                opacity: eyebrowT,
                transform: `translateY(${(1 - eyebrowT) * 16}px)`,
              }}
            >
              {eyebrow}
            </p>
            <h1 className="font-sans font-semibold uppercase tracking-[-0.03em] text-[#ebe9ce] text-3xl sm:text-5xl md:text-6xl lg:text-7xl leading-[1.55] sm:leading-[1.6] [text-shadow:0_2px_20px_rgba(0,0,0,0.45)]">
              {headlineLines.slice(0, -2).map((line, i) => {
                const start = 0.2 + i * 0.08;
                const t = easeOutQuart(range(p, start, start + 0.16));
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
              {headlineLines.length >= 2 && (() => {
                const t = easeOutQuart(range(p, 0.36, 0.54));
                const leadWord = headlineLines[headlineLines.length - 2];
                const accentWord = headlineLines[headlineLines.length - 1];
                return (
                  <span
                    className="block mt-1 sm:mt-2"
                    style={{
                      opacity: t,
                      transform: `translateY(${(1 - t) * 28}px)`,
                    }}
                  >
                    <span>{leadWord}</span>
                    <em className="font-amsterdam font-normal not-italic normal-case tracking-[0.015em] text-[0.62em] leading-[1.5] inline-block pl-3 sm:pl-4 pr-1 py-[0.1em] align-baseline">
                      {accentWord}
                    </em>
                  </span>
                );
              })()}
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
