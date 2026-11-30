import React, { useState, useEffect, useRef, type HTMLAttributes } from 'react';

const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(' ');
};

export interface GalleryItem {
  id?: string;
  common: string;
  binomial: string;
  role?: string;
  city?: string;
  tagline?: string;
  summary?: string;
  tags?: string[];
  photo: {
    url: string; 
    text: string;
    pos?: string;
    by?: string;
  };
}

export interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  radius?: number;
  autoRotateSpeed?: number;
  onItemClick?: (item: GalleryItem) => void;
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius = 480, autoRotateSpeed = 0.02, onItemClick, ...props }, ref) => {
    const [rotation, setRotation] = useState(0);
    const [targetRotation, setTargetRotation] = useState(0);
    const [effectiveRadius, setEffectiveRadius] = useState(radius);
    const [activeIdx, setActiveIdx] = useState(0);
    const [progressCounter, setProgressCounter] = useState(1);
    const [hasEnteredView, setHasEnteredView] = useState(false);
    const [revealProgress, setRevealProgress] = useState(0); // 0 -> 1 for entrance reveal

    const containerRef = useRef<HTMLDivElement | null>(null);
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const startYRef = useRef(0);
    const startRotRef = useRef(0);
    const dragDistanceRef = useRef(0);
    const lastTimeRef = useRef(Date.now());
    const velocityRef = useRef(0);
    const lastXRef = useRef(0);
    const animationFrameRef = useRef<number | null>(null);
    const isInteractingRef = useRef(false);
    const interactTimeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const count = items.length;
    const anglePerItem = 360 / count;

    // Responsive radius and dimensions
    useEffect(() => {
      const updateDimensions = () => {
        const w = window.innerWidth;
        if (w < 480) {
          // Phone view: tight cylinder radius matching video (card width ~260px)
          setEffectiveRadius(330);
        } else if (w < 768) {
          setEffectiveRadius(380);
        } else if (w < 1200) {
          setEffectiveRadius(460);
        } else {
          setEffectiveRadius(radius || 520);
        }
      };
      updateDimensions();
      window.addEventListener('resize', updateDimensions);
      return () => window.removeEventListener('resize', updateDimensions);
    }, [radius]);

    // Entrance observer to trigger reveal animation when scrolled into view
    useEffect(() => {
      const el = containerRef.current;
      if (!el) return;

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              setHasEnteredView(true);
            }
          });
        },
        { threshold: 0.25 }
      );

      observer.observe(el);
      return () => observer.disconnect();
    }, []);

    // Staggered card reveal animation
    useEffect(() => {
      if (!hasEnteredView) return;
      let start: number | null = null;
      const duration = 1400; // ms

      const step = (timestamp: number) => {
        if (!start) start = timestamp;
        const elapsed = timestamp - start;
        const p = Math.min(1, elapsed / duration);
        // Smooth easeOutCubic
        const ease = 1 - Math.pow(1 - p, 3);
        setRevealProgress(ease);

        if (p < 1) {
          requestAnimationFrame(step);
        }
      };

      const animId = requestAnimationFrame(step);
      return () => cancelAnimationFrame(animId);
    }, [hasEnteredView]);

    // Track active card index & numeric counter (e.g. 18, 30, 60, 100)
    useEffect(() => {
      // Normalize rotation into item index
      const normalizedRot = ((-rotation % 360) + 360) % 360;
      const rawIdx = Math.round(normalizedRot / anglePerItem) % count;
      setActiveIdx(rawIdx);

      // Interpolate counter 0..100 based on rotation
      const progress = Math.round(((normalizedRot % anglePerItem) / anglePerItem) * 100);
      setProgressCounter(Math.max(1, progress));
    }, [rotation, anglePerItem, count]);

    // Continuous physics loop: smooth inertia, target interpolation & auto-spin when idle
    useEffect(() => {
      const loop = () => {
        const now = Date.now();
        const dt = Math.min(32, now - lastTimeRef.current) / 1000;
        lastTimeRef.current = now;

        if (!isDraggingRef.current) {
          // If user released with velocity, apply deceleration
          if (Math.abs(velocityRef.current) > 0.05) {
            setRotation((prev) => prev + velocityRef.current);
            velocityRef.current *= 0.92;
          } else {
            velocityRef.current = 0;
            // When completely idle, subtle auto-rotation
            if (!isInteractingRef.current) {
              setRotation((prev) => prev - autoRotateSpeed);
            }
          }
        }

        animationFrameRef.current = requestAnimationFrame(loop);
      };

      animationFrameRef.current = requestAnimationFrame(loop);
      return () => {
        if (animationFrameRef.current) cancelAnimationFrame(animationFrameRef.current);
      };
    }, [autoRotateSpeed]);

    // Scroll linkage: scrolling page rotates the 3D gallery
    useEffect(() => {
      let lastScroll = window.scrollY;

      const handleScroll = () => {
        isInteractingRef.current = true;
        if (interactTimeoutRef.current) clearTimeout(interactTimeoutRef.current);

        const currentScroll = window.scrollY;
        const delta = currentScroll - lastScroll;
        lastScroll = currentScroll;

        // Rotate cylinder based on scroll direction
        setRotation((prev) => prev - delta * 0.18);

        interactTimeoutRef.current = setTimeout(() => {
          isInteractingRef.current = false;
        }, 1200);
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', handleScroll);
        if (interactTimeoutRef.current) clearTimeout(interactTimeoutRef.current);
      };
    }, []);

    // Pointer Drag / Swipe Gesture Handling
    const handlePointerDown = (e: React.PointerEvent) => {
      isDraggingRef.current = true;
      isInteractingRef.current = true;
      startXRef.current = e.clientX;
      startYRef.current = e.clientY;
      lastXRef.current = e.clientX;
      startRotRef.current = rotation;
      dragDistanceRef.current = 0;
      velocityRef.current = 0;
      (e.currentTarget as HTMLElement).setPointerCapture(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
      if (!isDraggingRef.current) return;
      const currentX = e.clientX;
      const deltaX = currentX - startXRef.current;
      dragDistanceRef.current = Math.abs(deltaX);

      // Instant rotation response
      const sensitivity = window.innerWidth < 640 ? 0.35 : 0.28;
      setRotation(startRotRef.current + deltaX * sensitivity);

      // Track instantaneous velocity
      const instantDelta = currentX - lastXRef.current;
      velocityRef.current = instantDelta * 0.25;
      lastXRef.current = currentX;
    };

    const handlePointerUp = (e: React.PointerEvent) => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      if (interactTimeoutRef.current) clearTimeout(interactTimeoutRef.current);
      interactTimeoutRef.current = setTimeout(() => {
        isInteractingRef.current = false;
      }, 1500);

      // If user merely tapped (didn't drag), trigger card snap or click
      if (dragDistanceRef.current < 8) {
        // Find which card is under cursor or clicked
      }
    };

    const snapToItem = (index: number) => {
      isInteractingRef.current = true;
      const targetDeg = -index * anglePerItem;
      // Find nearest multiple of 360 to smoothly animate
      const currentDeg = rotation;
      const diff = ((targetDeg - currentDeg) % 360 + 540) % 360 - 180;
      const newTarget = currentDeg + diff;
      
      // Smooth lerp to target
      velocityRef.current = (newTarget - currentDeg) * 0.12;
      setTimeout(() => {
        setRotation(newTarget);
        velocityRef.current = 0;
      }, 350);
    };

    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        role="region"
        aria-label="3D Cylinder Gallery"
        className={cn(
          "relative w-full h-[580px] sm:h-[640px] md:h-[720px] flex items-center justify-center select-none overflow-hidden touch-pan-y cursor-grab active:cursor-grabbing",
          className
        )}
        style={{
          perspective: '1400px',
        }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        {...props}
      >
        {/* Subtle Ambient Darkness / Center Depth Gradient */}
        <div className="absolute inset-0 pointer-events-none bg-radial from-transparent via-black/40 to-black/85 z-0" />

        {/* Floating Center Brand / Indicator (like BEEYOND in reference) */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none z-10">
          <div className="flex items-center gap-2 opacity-30 tracking-widest text-[11px] font-mono uppercase text-white transition-opacity duration-300">
            <span className="text-[#c6a36a]">{String(progressCounter).padStart(2, '0')}</span>
            <span>THE FASHION LIBRARY</span>
          </div>
        </div>

        {/* 3D Rotating Cylinder Stage */}
        <div
          className="relative w-full h-full flex items-center justify-center"
          style={{
            transform: `rotateY(${rotation}deg)`,
            transformStyle: 'preserve-3d',
            willChange: 'transform',
          }}
        >
          {items.map((item, i) => {
            const itemAngle = i * anglePerItem;
            const totalRotation = rotation % 360;
            const relativeAngle = (itemAngle + totalRotation + 360) % 360;
            const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle);

            // Opacity: Front card is fully vivid, edge cards have sharp dropoff like reference
            const isFront = normalizedAngle < 35;
            const isBack = normalizedAngle > 115;
            const opacity = isBack ? 0 : Math.max(0.15, Math.pow(1 - normalizedAngle / 115, 1.2));

            // Staggered Entrance Reveal Animation
            const cardRevealDelay = (i / count) * 0.6;
            const cardProgress = Math.max(0, Math.min(1, (revealProgress - cardRevealDelay) / 0.4));
            // Card drops in and scales up during entrance
            const revealScale = 0.5 + cardProgress * 0.5;
            const revealY = (1 - cardProgress) * 120;
            const revealOpacity = cardProgress * opacity;

            // Border color: Accent gold highlight when front facing
            const borderGlow = isFront 
              ? "rgba(198, 163, 106, 0.85)" 
              : "rgba(255, 255, 255, 0.12)";

            return (
              <div
                key={item.id || item.common || i}
                role="group"
                aria-label={item.common}
                className="absolute w-[240px] h-[400px] sm:w-[270px] sm:h-[450px] md:w-[300px] md:h-[500px]"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${effectiveRadius}px) translateY(${revealY}px) scale(${revealScale})`,
                  left: '50%',
                  top: '50%',
                  marginLeft: 'calc(-1 * (min(300px, 68vw) / 2))',
                  marginTop: 'calc(-1 * (min(500px, 62vh) / 2))',
                  opacity: revealOpacity,
                  pointerEvents: isFront ? 'auto' : isBack ? 'none' : 'auto',
                  transformStyle: 'preserve-3d',
                  backfaceVisibility: 'hidden',
                  transition: isDraggingRef.current ? 'opacity 0.15s ease' : 'opacity 0.3s ease, border 0.3s ease',
                }}
                onClick={(e) => {
                  if (dragDistanceRef.current > 8) return;
                  if (!isFront) {
                    snapToItem(i);
                  } else {
                    onItemClick?.(item);
                  }
                }}
              >
                {/* Individual Card Body - Clean Modern Editorial Layout matching reference */}
                <div
                  className={cn(
                    "relative w-full h-full overflow-hidden rounded-sm transition-all duration-300 flex flex-col justify-between group",
                    isFront 
                      ? "shadow-[0_25px_60px_-15px_rgba(0,0,0,0.95)]" 
                      : "shadow-[0_15px_35px_-10px_rgba(0,0,0,0.8)] filter brightness-[0.85]"
                  )}
                  style={{
                    backgroundColor: '#0a0a0c',
                    border: `1.5px solid ${borderGlow}`,
                    boxShadow: isFront ? '0 0 30px rgba(198,163,106,0.18)' : 'none',
                  }}
                >
                  {/* Top Header Row of Card: Left Brand/Title + Right Menu/Role */}
                  <div className="relative z-20 px-3.5 py-3 flex items-center justify-between text-white/90 bg-gradient-to-b from-black/80 via-black/40 to-transparent">
                    <span className="text-[10px] tracking-widest font-mono uppercase font-bold text-[#c6a36a]">
                      0{i + 1} / {item.binomial}
                    </span>
                    <span className="text-[9px] tracking-widest font-mono uppercase text-white/70 px-1.5 py-0.5 rounded border border-white/20">
                      {item.city?.split('/')[0]?.trim() || "ARCHIVE"}
                    </span>
                  </div>

                  {/* Card Center: Hero Imagery with Subtle Zoom */}
                  <div className="absolute inset-0 w-full h-full z-0 overflow-hidden">
                    <img
                      src={item.photo.url}
                      alt={item.photo.text}
                      className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                      style={{
                        objectPosition: item.photo.pos || 'center',
                        filter: isFront ? 'contrast(1.05) saturate(1)' : 'contrast(1) saturate(0.85)',
                      }}
                      loading="lazy"
                    />
                    {/* Editorial Grain / Dark Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black via-black/30 to-black/60 pointer-events-none" />
                  </div>

                  {/* Card Bottom: Big Typographic Title, Tagline & Action Callout */}
                  <div className="relative z-20 p-4 sm:p-5 flex flex-col justify-end bg-gradient-to-t from-black via-black/80 to-transparent pt-8">
                    <span className="text-[9px] tracking-widest uppercase font-mono text-[#c6a36a] mb-1">
                      {item.role || "FOUNDER & MAKER"}
                    </span>

                    <h3 className="font-serif text-2xl sm:text-3xl text-white font-normal leading-none tracking-tight mb-2 group-hover:text-[#c6a36a] transition-colors">
                      {item.common}
                    </h3>

                    <p className="text-[11px] leading-relaxed text-white/75 font-light line-clamp-2 mb-3">
                      {item.tagline}
                    </p>

                    {/* Bottom Action / View Button */}
                    <div className="pt-2 border-t border-white/15 flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-widest uppercase text-white/90 flex items-center gap-1.5 group-hover:text-[#c6a36a] transition-colors">
                        EXPLORE FILM <span>→</span>
                      </span>
                      <span className="text-[9px] font-mono text-[#c6a36a]/80">
                        VOL. {String(i + 1).padStart(2, '0')}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Bottom Carousel Navigation Controls (Left / Right Arrows & Index Dots) */}
        <div className="absolute bottom-3 inset-x-0 flex items-center justify-center gap-6 z-20 pointer-events-auto">
          <button
            onClick={() => setRotation((prev) => prev + anglePerItem)}
            className="w-9 h-9 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:border-[#c6a36a] hover:text-[#c6a36a] transition-all"
            aria-label="Previous film"
          >
            ←
          </button>

          <div className="flex items-center gap-2">
            {items.map((_, dotIdx) => (
              <button
                key={dotIdx}
                onClick={() => snapToItem(dotIdx)}
                className={cn(
                  "h-1.5 rounded-full transition-all duration-300",
                  activeIdx === dotIdx
                    ? "w-7 bg-[#c6a36a]"
                    : "w-2 bg-white/25 hover:bg-white/50"
                )}
                aria-label={`Go to slide ${dotIdx + 1}`}
              />
            ))}
          </div>

          <button
            onClick={() => setRotation((prev) => prev - anglePerItem)}
            className="w-9 h-9 rounded-full border border-white/20 bg-black/60 backdrop-blur-md text-white flex items-center justify-center hover:border-[#c6a36a] hover:text-[#c6a36a] transition-all"
            aria-label="Next film"
          >
            →
          </button>
        </div>
      </div>
    );
  }
);

CircularGallery.displayName = 'CircularGallery';

export { CircularGallery };
export default CircularGallery;
