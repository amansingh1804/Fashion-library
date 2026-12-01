import React, { useEffect, useRef, useState, useCallback, type HTMLAttributes } from "react";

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
  initialStop?: number;
  autoSpinDefault?: boolean;
  pauseDurationMs?: number;
  onItemClick?: (item: GalleryItem) => void;
}

export const CylinderCarousel3D: React.FC<CircularGalleryProps> = ({
  items,
  initialStop = 0,
  autoSpinDefault = true,
  pauseDurationMs = 2000,
  onItemClick,
  className = "",
  ...props
}) => {
  const count = Math.max(1, items.length);
  const stepDeg = 360 / count;

  const [layout, setLayout] = useState({
    width: 240,
    height: 430,
    radius: 300,
    perspective: 1050,
    drumZOffset: 165,
  });
  const [isDragging, setIsDragging] = useState(false);
  const [hasEntered, setHasEntered] = useState(false);
  const [renderAngle, setRenderAngle] = useState(initialStop * stepDeg);

  // Physics refs for stepped 360° circular inertia
  const angleRef = useRef(initialStop * stepDeg);
  const targetAngleRef = useRef(initialStop * stepDeg);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const hasEnteredRef = useRef(false);
  const settledAtRef = useRef(0);
  const dragMovedPxRef = useRef(0);
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const wheelSnapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  // Minimal reveal on scroll into viewport
  useEffect(() => {
    const el = stageRef.current;
    if (!el) return;

    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      hasEnteredRef.current = true;
      setHasEntered(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries.some((entry) => entry.isIntersecting)) {
          hasEnteredRef.current = true;
          setHasEntered(true);
          observer.disconnect();
        }
      },
      { threshold: 0.12 }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Responsive sizing: phone/tablet stay compact, desktop spreads wide across the screen
  useEffect(() => {
    const updateSize = () => {
      const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
      const vh = typeof window !== "undefined" ? window.innerHeight : 800;

      if (vw < 480) {
        const w = Math.max(165, Math.min(195, Math.round(vw * 0.48)));
        const h = Math.min(360, Math.max(295, Math.round(vh * 0.48)));
        const r = Math.round(w / 2 / Math.tan(Math.PI / count)) + Math.round(w * 0.4);
        setLayout({
          width: w,
          height: h,
          radius: r,
          perspective: 1050,
          drumZOffset: Math.round(r * 0.55),
        });
      } else if (vw < 1024) {
        const w = 210;
        const h = Math.min(400, Math.max(330, Math.round(vh * 0.54)));
        const r = Math.round(w / 2 / Math.tan(Math.PI / count)) + Math.round(w * 0.4);
        setLayout({
          width: w,
          height: h,
          radius: r,
          perspective: 1050,
          drumZOffset: Math.round(r * 0.55),
        });
      } else {
        const w = Math.round(Math.min(Math.max(vw * 0.24, 320), 400));
        const h = Math.min(460, Math.max(390, Math.round(vh * 0.61)));
        const r = Math.round(Math.max(w * 1.72, Math.min(vw * 0.43, 680)));
        setLayout({
          width: w,
          height: h,
          radius: r,
          perspective: 1650,
          drumZOffset: Math.round(r * 0.65),
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, [count]);

  // Main 60fps cylindrical physics: rotate smoothly to each card, stop for 2s, then advance
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      const now = performance.now();

      if (isDraggingRef.current) {
        angleRef.current += (targetAngleRef.current - angleRef.current) * 0.48;
        settledAtRef.current = 0;
      } else if (Math.abs(velocityRef.current) > 0.04) {
        targetAngleRef.current += velocityRef.current;
        angleRef.current = targetAngleRef.current;
        velocityRef.current *= 0.93;
        settledAtRef.current = 0;

        if (Math.abs(velocityRef.current) <= 0.04) {
          velocityRef.current = 0;
          targetAngleRef.current =
            Math.round(angleRef.current / stepDeg) * stepDeg;
        }
      } else {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) > 0.2) {
          angleRef.current += diff * 0.1;
          settledAtRef.current = 0;
        } else {
          angleRef.current = targetAngleRef.current;
          if (!hasEnteredRef.current) {
            settledAtRef.current = 0;
          } else if (settledAtRef.current === 0) {
            settledAtRef.current = now;
          } else if (autoSpinDefault && now - settledAtRef.current >= pauseDurationMs) {
            targetAngleRef.current =
              (Math.round(targetAngleRef.current / stepDeg) + 1) * stepDeg;
            settledAtRef.current = 0;
          }
        }
      }

      setRenderAngle(angleRef.current);
      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [autoSpinDefault, pauseDurationMs, stepDeg]);

  // Rotate along shortest circular path to inspect a specific card
  const goToIndex = useCallback(
    (nextIdx: number) => {
      velocityRef.current = 0;
      settledAtRef.current = 0;
      const currentStep = Math.round(targetAngleRef.current / stepDeg);
      const currentMod = ((currentStep % count) + count) % count;
      let deltaSteps = nextIdx - currentMod;
      if (deltaSteps > count / 2) deltaSteps -= count;
      if (deltaSteps < -count / 2) deltaSteps += count;

      targetAngleRef.current = (currentStep + deltaSteps) * stepDeg;
    },
    [count, stepDeg]
  );

  // Keyboard Left/Right navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") {
        settledAtRef.current = 0;
        targetAngleRef.current =
          (Math.round(targetAngleRef.current / stepDeg) + 1) * stepDeg;
      } else if (e.key === "ArrowLeft") {
        settledAtRef.current = 0;
        targetAngleRef.current =
          (Math.round(targetAngleRef.current / stepDeg) - 1) * stepDeg;
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepDeg]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    isDraggingRef.current = true;
    setIsDragging(true);
    settledAtRef.current = 0;
    dragMovedPxRef.current = 0;
    velocityRef.current = 0;
    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = performance.now();
    if (e.pointerType !== "touch") {
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {
        // Safe fallback
      }
    }
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDraggingRef.current) return;

    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(8, now - lastPointerTimeRef.current);

    dragMovedPxRef.current += Math.abs(dx);

    // Swipe right rotates ring right; swipe left rotates ring left
    const sensitivity =
      typeof window !== "undefined" && window.innerWidth < 640 ? 0.5 : 0.34;
    const degDelta = -dx * sensitivity;
    targetAngleRef.current += degDelta;
    velocityRef.current = (degDelta / dt) * 16;

    lastPointerXRef.current = e.clientX;
    lastPointerTimeRef.current = now;
  };

  const handlePointerUp = () => {
    if (!isDraggingRef.current) return;
    isDraggingRef.current = false;
    setIsDragging(false);
    settledAtRef.current = 0;

    if (Math.abs(velocityRef.current) < 0.45) {
      velocityRef.current = 0;
      targetAngleRef.current =
        Math.round(angleRef.current / stepDeg) * stepDeg;
    }
  };

  // Respond only to explicit horizontal trackpad gestures so vertical page scrolling never spins the drum
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
    velocityRef.current = 0;
    settledAtRef.current = 0;
    targetAngleRef.current += e.deltaX * 0.16;

    if (wheelSnapTimerRef.current) clearTimeout(wheelSnapTimerRef.current);
    wheelSnapTimerRef.current = setTimeout(() => {
      settledAtRef.current = 0;
      targetAngleRef.current =
        Math.round(targetAngleRef.current / stepDeg) * stepDeg;
    }, 150);
  };

  const indexTag = (item: GalleryItem, idx: number) =>
    item.id || String(idx + 1).padStart(2, "0");

  return (
    <div
      onWheel={handleWheel}
      onMouseLeave={handlePointerUp}
      className={`relative w-full h-full overflow-hidden flex items-center justify-center select-none ${className}`}
      style={{
        color: "#FFFFFF",
        fontFamily:
          '"Helvetica Neue", Helvetica, Arial, Inter, system-ui, -apple-system, sans-serif',
      }}
      {...props}
    >
      <style>{`
        .cylinder-stage-perspective {
          perspective-origin: 50% 50%;
        }
        .cylinder-drum-3d {
          transform-style: preserve-3d;
        }
        .cylinder-panel-face {
          backface-visibility: visible;
          -webkit-backface-visibility: visible;
          box-sizing: border-box;
        }
      `}</style>

      {/* Pure Full-Bleed 3D Cylindrical Drum Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        className="cylinder-stage-perspective cylinder-drum-3d relative w-full h-full flex items-center justify-center"
        style={{
          perspective: `${layout.perspective}px`,
          cursor: isDragging ? "grabbing" : "grab",
          touchAction: "pan-y",
          opacity: hasEntered ? 1 : 0,
          transform: hasEntered
            ? "translate3d(0, 0, 0) scale(1)"
            : "translate3d(0, 26px, 0) scale(0.96)",
          transition:
            "opacity 850ms cubic-bezier(0.22, 1, 0.36, 1), transform 950ms cubic-bezier(0.22, 1, 0.36, 1)",
        }}
      >
        {/* Rotating 360-Degree Circular Cylinder */}
        <div
          className="cylinder-drum-3d relative"
          style={{
            width: `${layout.width}px`,
            height: `${layout.height}px`,
            transform: `translateZ(${-layout.drumZOffset}px) rotateY(${-renderAngle}deg)`,
          }}
        >
          {items.map((item, i) => {
            const panelBaseAngle = i * stepDeg;
            const relDeg =
              ((((panelBaseAngle - renderAngle) % 360) + 540) % 360) - 180;
            const absDeg = Math.abs(relDeg);
            const isFront = absDeg < stepDeg / 2;
            const depthBrightness =
              absDeg > 115 ? 0.65 : absDeg > 70 ? 0.85 : 1;

            return (
              <div
                key={item.id || item.photo.url}
                onClick={() => {
                  if (dragMovedPxRef.current > 8) return;
                  if (isFront) {
                    onItemClick?.(item);
                  } else {
                    goToIndex(i);
                  }
                }}
                className="cylinder-panel-face group"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: `${layout.width}px`,
                  height: `${layout.height}px`,
                  transform: `rotateY(${panelBaseAngle}deg) translateZ(${layout.radius}px)`,
                  opacity: hasEntered ? 1 : 0,
                  filter: `brightness(${depthBrightness})`,
                  transition: `opacity 720ms cubic-bezier(0.22, 1, 0.36, 1) ${i * 75}ms, filter 260ms ease-out`,
                  cursor: "pointer",
                }}
              >
                {/* Sharp 0px rectangular editorial poster card */}
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "0px",
                    backgroundColor: "#0a0a0c",
                    border: isFront
                      ? "1px solid rgba(198, 163, 106, 0.34)"
                      : "1px solid rgba(255, 255, 255, 0.1)",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: isFront
                      ? "0 28px 68px rgba(0, 0, 0, 0.9)"
                      : "0 20px 50px rgba(0, 0, 0, 0.78)",
                    transition: "border-color 420ms ease, box-shadow 420ms ease",
                  }}
                >
                  {/* Full-bleed documentary portrait */}
                  <img
                    src={item.photo.url}
                    alt={item.photo.text || item.common}
                    draggable={false}
                    className="transition-transform duration-700 ease-out group-hover:scale-[1.04]"
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: item.photo.pos || "center top",
                      transform: isFront ? "scale(1)" : "scale(1.03)",
                      transition: "transform 850ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  />

                  {/* Subtle dark editorial vignette for crisp legibility */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(0, 0, 0, 0.45) 0%, rgba(0, 0, 0, 0) 26%, rgba(0, 0, 0, 0.05) 50%, rgba(0, 0, 0, 0.88) 82%, rgba(0, 0, 0, 0.96) 100%)",
                    }}
                  />

                  {/* Top minimal editorial header */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      padding: "12px 14px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      fontSize: "9px",
                      fontWeight: 700,
                      letterSpacing: "0.14em",
                      textTransform: "uppercase",
                      color: "#FFFFFF",
                      opacity: isFront ? 1 : 0.78,
                      transition: "opacity 420ms ease",
                    }}
                  >
                    <span style={{ opacity: 0.85 }}>{indexTag(item, i)}</span>
                    <span style={{ color: "#c6a36a" }}>{item.binomial}</span>
                  </div>

                  {/* Bottom crisp typography */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      padding: "14px",
                      color: "#FFFFFF",
                      opacity: isFront ? 1 : 0.76,
                      transform: isFront ? "translateY(0)" : "translateY(4px)",
                      transition:
                        "opacity 420ms ease, transform 450ms cubic-bezier(0.22, 1, 0.36, 1)",
                    }}
                  >
                    <h3
                      style={{
                        margin: "0 0 6px 0",
                        fontSize: `${Math.max(19, Math.min(28, Math.round(layout.width * 0.082)))}px`,
                        fontWeight: 400,
                        lineHeight: 1.08,
                        letterSpacing: "-0.02em",
                        fontFamily: '"Instrument Serif", Georgia, serif',
                        color: "#FFFFFF",
                      }}
                    >
                      {item.common}
                    </h3>

                    {item.tagline && (
                      <p
                        style={{
                          margin: "0 0 10px 0",
                          fontSize: "9.5px",
                          lineHeight: 1.38,
                          color: "rgba(255, 255, 255, 0.72)",
                        }}
                      >
                        {item.tagline}
                      </p>
                    )}

                    <div
                      style={{
                        paddingTop: "8px",
                        borderTop: "1px solid rgba(255, 255, 255, 0.16)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "8px",
                        fontWeight: 700,
                        letterSpacing: "0.14em",
                        textTransform: "uppercase",
                      }}
                    >
                      <span style={{ color: "#c6a36a" }}>VIEW FILM →</span>
                      <span style={{ color: "rgba(255, 255, 255, 0.5)" }}>
                        {String(i + 1).padStart(2, "0")} / {String(count).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

export const CircularGallery = CylinderCarousel3D;
export default CylinderCarousel3D;
