import React, { useState, useEffect, useRef, type HTMLAttributes } from 'react';

// A simple utility for conditional class names
const cn = (...classes: (string | undefined | null | false)[]) => {
  return classes.filter(Boolean).join(' ');
};

// Define the type for a single gallery item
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

// Define the props for the CircularGallery component
export interface CircularGalleryProps extends HTMLAttributes<HTMLDivElement> {
  items: GalleryItem[];
  /** Controls how far the items are from the center. */
  radius?: number;
  /** Pause duration on each card in milliseconds (default: 3500ms = 3.5s) */
  slideInterval?: number;
  /** Whether auto-slide is enabled (default: true) */
  autoSlide?: boolean;
  /** Whether page scroll should rotate the gallery (default: false) */
  scrollRotate?: boolean;
  onItemClick?: (item: GalleryItem) => void;
}

const CircularGallery = React.forwardRef<HTMLDivElement, CircularGalleryProps>(
  ({ items, className, radius = 540, slideInterval = 3500, autoSlide = true, scrollRotate = false, onItemClick, ...props }, ref) => {
    const [rotation, setRotation] = useState(0);
    const [effectiveRadius, setEffectiveRadius] = useState(radius);
    const containerRef = useRef<HTMLDivElement | null>(null);
    const isDraggingRef = useRef(false);
    const startXRef = useRef(0);
    const startYRef = useRef(0);
    const startTimeRef = useRef(0);
    const startRotationRef = useRef(0);
    const currentIndexRef = useRef(0);
    const timerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

    const anglePerItem = 360 / Math.max(1, items.length);

    // Responsive radius adjustment
    useEffect(() => {
      const updateRadius = () => {
        if (window.innerWidth < 640) {
          setEffectiveRadius(Math.min(320, window.innerWidth * 0.85));
        } else if (window.innerWidth < 1024) {
          setEffectiveRadius(460);
        } else {
          setEffectiveRadius(radius);
        }
      };
      updateRadius();
      window.addEventListener('resize', updateRadius);
      return () => window.removeEventListener('resize', updateRadius);
    }, [radius]);

    // Optional scroll-based rotation
    useEffect(() => {
      if (!scrollRotate) return;

      const handleScroll = () => {
        if (containerRef.current) {
          const rect = containerRef.current.getBoundingClientRect();
          const viewH = window.innerHeight;
          const progress = 1 - (rect.bottom / (viewH + rect.height));
          setRotation(progress * 420);
        } else {
          const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
          const scrollProgress = scrollableHeight > 0 ? window.scrollY / scrollableHeight : 0;
          setRotation(scrollProgress * 360);
        }
      };

      window.addEventListener('scroll', handleScroll, { passive: true });
      return () => {
        window.removeEventListener('scroll', handleScroll);
      };
    }, [scrollRotate]);

    // Stepped card-by-card slide: wait slideInterval (3.5s) on each card, then animate to next
    useEffect(() => {
      if (!autoSlide) return;

      const scheduleNext = () => {
        timerRef.current = setTimeout(() => {
          if (!isDraggingRef.current) {
            currentIndexRef.current += 1;
            setRotation(-currentIndexRef.current * anglePerItem);
          }
          scheduleNext();
        }, slideInterval);
      };

      scheduleNext();

      return () => {
        if (timerRef.current) clearTimeout(timerRef.current);
      };
    }, [autoSlide, slideInterval, anglePerItem]);

    // Pointer drag / swipe rotation with mobile fling / threshold detection
    const handlePointerDown = (e: React.PointerEvent) => {
      isDraggingRef.current = true;
      startXRef.current = e.clientX;
      startYRef.current = e.clientY;
      startTimeRef.current = Date.now();
      startRotationRef.current = rotation;
      (e.target as HTMLElement).setPointerCapture?.(e.pointerId);
    };

    const handlePointerMove = (e: React.PointerEvent) => {
      if (!isDraggingRef.current) return;
      const deltaX = e.clientX - startXRef.current;
      // In phone view, increase sensitivity so gentle drag moves clearly
      const sensitivity = window.innerWidth < 640 ? 0.45 : 0.35;
      setRotation(startRotationRef.current + deltaX * sensitivity);
    };

    const handlePointerUp = (e: React.PointerEvent) => {
      if (!isDraggingRef.current) return;
      isDraggingRef.current = false;

      const deltaX = e.clientX - startXRef.current;
      const deltaTime = Date.now() - startTimeRef.current;
      const velocity = deltaX / Math.max(1, deltaTime); // px per ms

      let targetIdx = currentIndexRef.current;

      // Quick flick or significant swipe (> 35px or velocity > 0.25px/ms)
      if (deltaX > 35 || velocity > 0.25) {
        // Swiped right -> rotate clockwise, show previous card
        targetIdx -= 1;
      } else if (deltaX < -35 || velocity < -0.25) {
        // Swiped left -> rotate counter-clockwise, show next card
        targetIdx += 1;
      } else {
        // Subtle move -> snap to nearest card
        targetIdx = Math.round(-rotation / anglePerItem);
      }

      currentIndexRef.current = targetIdx;
      setRotation(-targetIdx * anglePerItem);
    };
    
    return (
      <div
        ref={(node) => {
          containerRef.current = node;
          if (typeof ref === 'function') ref(node);
          else if (ref) ref.current = node;
        }}
        role="region"
        aria-label="Circular 3D Gallery"
        className={cn(
          "relative w-full h-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none touch-pan-y",
          className
        )}
        style={{ perspective: '2200px', touchAction: 'pan-y' }}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        {...props}
      >
        <div
          className="relative w-full h-full"
          style={{
            transform: `rotateY(${rotation}deg)`,
            transformStyle: 'preserve-3d',
            transition: isDraggingRef.current ? 'none' : 'transform 0.85s cubic-bezier(0.2, 0.8, 0.25, 1)',
          }}
        >
          {items.map((item, i) => {
            const itemAngle = i * anglePerItem;
            const totalRotation = rotation % 360;
            const relativeAngle = (itemAngle + totalRotation + 360) % 360;
            const normalizedAngle = Math.abs(relativeAngle > 180 ? 360 - relativeAngle : relativeAngle);
            const opacity = Math.max(0.2, 1 - (normalizedAngle / 160));
            const isFacing = normalizedAngle < 45;

            return (
              <div
                key={item.id || item.photo.url} 
                role="group"
                aria-label={item.common}
                className="absolute w-[240px] h-[340px] sm:w-[280px] sm:h-[390px] md:w-[310px] md:h-[430px]"
                style={{
                  transform: `rotateY(${itemAngle}deg) translateZ(${effectiveRadius}px)`,
                  left: '50%',
                  top: '50%',
                  marginLeft: 'calc(-1 * (min(310px, 75vw) / 2))',
                  marginTop: 'calc(-1 * (min(430px, 58vh) / 2))',
                  opacity: opacity,
                  transition: 'opacity 0.3s linear',
                }}
                onClick={() => onItemClick?.(item)}
              >
                <div
                  className={cn(
                    "relative w-full h-full rounded-xl shadow-2xl overflow-hidden group cursor-pointer border transition-all duration-300",
                    isFacing 
                      ? "border-[#c6a36a]/60 shadow-[0_16px_40px_rgba(0,0,0,0.85)] scale-100" 
                      : "border-white/10 shadow-[0_8px_24px_rgba(0,0,0,0.6)] scale-[0.96]"
                  )}
                  style={{
                    backgroundColor: 'rgba(18, 14, 18, 0.75)',
                    backdropFilter: 'blur(16px)',
                  }}
                >
                  <img
                    src={item.photo.url}
                    alt={item.photo.text}
                    className="absolute inset-0 w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    style={{ objectPosition: item.photo.pos || 'center' }}
                  />

                  {/* Top Badge: Founder & Index */}
                  <div className="absolute top-3.5 inset-x-3.5 flex items-center justify-between z-10 pointer-events-none">
                    <span className="text-[10px] font-mono tracking-widest px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-white/15 text-white/90">
                      0{i + 1}
                    </span>
                    <span className="text-[9.5px] font-mono tracking-wider px-2.5 py-1 rounded-full bg-black/60 backdrop-blur-md border border-[#c6a36a]/40 text-[#c6a36a] uppercase">
                      {item.binomial}
                    </span>
                  </div>

                  {/* Dark Vignette Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/95 via-black/40 to-transparent pointer-events-none" />

                  {/* Bottom Metadata & Editorial Info */}
                  <div className="absolute bottom-0 left-0 w-full p-4 sm:p-5 text-white z-10">
                    <div className="flex items-center gap-2 mb-1.5">
                      <span className="text-[9px] font-mono tracking-widest text-[#c6a36a] uppercase">
                        {item.role || 'ATELIER'}
                      </span>
                      {item.city && (
                        <>
                          <span className="text-white/30 text-[9px]">•</span>
                          <span className="text-[9px] font-mono tracking-wider text-white/60 uppercase">
                            {item.city}
                          </span>
                        </>
                      )}
                    </div>

                    <h3 className="font-serif text-xl sm:text-2xl font-normal text-white leading-tight mb-1 group-hover:text-[#c6a36a] transition-colors">
                      {item.common}
                    </h3>

                    {item.tagline && (
                      <p className="text-xs text-white/70 line-clamp-2 leading-relaxed font-light">
                        {item.tagline}
                      </p>
                    )}

                    <div className="mt-3 pt-2.5 border-t border-white/10 flex items-center justify-between">
                      <span className="text-[10px] font-mono tracking-wider text-[#c6a36a] uppercase flex items-center gap-1">
                        View Film <span className="text-white/60">→</span>
                      </span>
                      <span className="text-[9px] font-mono text-white/40">
                        VOL. 01—08
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    );
  }
);

CircularGallery.displayName = 'CircularGallery';

export { CircularGallery };
export default CircularGallery;
