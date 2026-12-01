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
  onItemClick?: (item: GalleryItem) => void;
}

export const CylinderCarousel3D: React.FC<CircularGalleryProps> = ({
  items,
  initialStop = 0,
  autoSpinDefault = false,
  onItemClick,
  className = "",
  ...props
}) => {
  const count = Math.max(1, items.length);
  const stepDeg = 360 / count;

  const [cardSize, setCardSize] = useState({ width: 235, height: 430 });
  const [autoSpin, setAutoSpin] = useState(Boolean(autoSpinDefault));
  const [isDragging, setIsDragging] = useState(false);
  const [activeIndex, setActiveIndex] = useState(
    ((initialStop % count) + count) % count
  );
  const [renderAngle, setRenderAngle] = useState(initialStop * stepDeg);
  const [cursor, setCursor] = useState({ x: -100, y: -100, visible: false });

  // Physics refs for unbounded 360° circular inertia
  const angleRef = useRef(initialStop * stepDeg);
  const targetAngleRef = useRef(initialStop * stepDeg);
  const velocityRef = useRef(0);
  const isDraggingRef = useRef(false);
  const dragMovedPxRef = useRef(0);
  const autoSpinRef = useRef(Boolean(autoSpinDefault));
  const lastPointerXRef = useRef(0);
  const lastPointerTimeRef = useRef(0);
  const wheelSnapTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    autoSpinRef.current = autoSpin;
  }, [autoSpin]);

  // Exact cylinder radius formula: R = Math.round((cardWidth / 2) / Math.tan(Math.PI / count)) + 36
  const radius =
    Math.round(cardSize.width / 2 / Math.tan(Math.PI / count)) + 36;

  // Responsive card sizing (~235x430 on desktop, scaled smoothly on mobile)
  useEffect(() => {
    const updateSize = () => {
      const vw = typeof window !== "undefined" ? window.innerWidth : 1024;
      const vh = typeof window !== "undefined" ? window.innerHeight : 800;

      if (vw < 480) {
        const w = Math.max(175, Math.min(205, Math.round(vw * 0.5)));
        const h = Math.min(390, Math.max(320, Math.round(vh * 0.56)));
        setCardSize({ width: w, height: h });
      } else if (vw < 768) {
        const w = 215;
        const h = Math.min(410, Math.max(350, Math.round(vh * 0.6)));
        setCardSize({ width: w, height: h });
      } else {
        setCardSize({
          width: 235,
          height: Math.min(430, Math.max(370, Math.round(vh * 0.64))),
        });
      }
    };

    updateSize();
    window.addEventListener("resize", updateSize);
    return () => window.removeEventListener("resize", updateSize);
  }, []);

  // Main 60fps cylindrical physics & inertia loop
  useEffect(() => {
    let rafId: number;

    const tick = () => {
      if (isDraggingRef.current) {
        angleRef.current += (targetAngleRef.current - angleRef.current) * 0.45;
      } else if (autoSpinRef.current) {
        targetAngleRef.current += 0.28;
        angleRef.current += (targetAngleRef.current - angleRef.current) * 0.14;
      } else if (Math.abs(velocityRef.current) > 0.04) {
        targetAngleRef.current += velocityRef.current;
        angleRef.current = targetAngleRef.current;
        velocityRef.current *= 0.93;

        if (Math.abs(velocityRef.current) <= 0.04) {
          velocityRef.current = 0;
          targetAngleRef.current =
            Math.round(angleRef.current / stepDeg) * stepDeg;
        }
      } else {
        const diff = targetAngleRef.current - angleRef.current;
        if (Math.abs(diff) > 0.005) {
          angleRef.current += diff * 0.11;
        } else {
          angleRef.current = targetAngleRef.current;
        }
      }

      setRenderAngle(angleRef.current);

      const normalizedStep =
        ((Math.round(angleRef.current / stepDeg) % count) + count) % count;
      setActiveIndex((prev) => (prev !== normalizedStep ? normalizedStep : prev));

      rafId = requestAnimationFrame(tick);
    };

    rafId = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(rafId);
  }, [count, stepDeg]);

  // Step circularly along the shortest angular path without snapping back
  const goToIndex = useCallback(
    (nextIdx: number) => {
      setAutoSpin(false);
      velocityRef.current = 0;
      const currentStep = Math.round(targetAngleRef.current / stepDeg);
      const currentMod = ((currentStep % count) + count) % count;
      let deltaSteps = nextIdx - currentMod;
      if (deltaSteps > count / 2) deltaSteps -= count;
      if (deltaSteps < -count / 2) deltaSteps += count;

      targetAngleRef.current = (currentStep + deltaSteps) * stepDeg;
    },
    [count, stepDeg]
  );

  const stepNext = useCallback(() => {
    setAutoSpin(false);
    velocityRef.current = 0;
    const nextStep = Math.round(targetAngleRef.current / stepDeg) + 1;
    targetAngleRef.current = nextStep * stepDeg;
  }, [stepDeg]);

  const stepPrev = useCallback(() => {
    setAutoSpin(false);
    velocityRef.current = 0;
    const prevStep = Math.round(targetAngleRef.current / stepDeg) - 1;
    targetAngleRef.current = prevStep * stepDeg;
  }, [stepDeg]);

  // Keyboard Left/Right navigation
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowRight") stepNext();
      else if (e.key === "ArrowLeft") stepPrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [stepNext, stepPrev]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setAutoSpin(false);
    isDraggingRef.current = true;
    setIsDragging(true);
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
    if (e.pointerType !== "touch") {
      const rect = stageRef.current?.getBoundingClientRect();
      if (rect) {
        setCursor({
          x: e.clientX - rect.left,
          y: e.clientY - rect.top,
          visible: true,
        });
      }
    }

    if (!isDraggingRef.current) return;

    const now = performance.now();
    const dx = e.clientX - lastPointerXRef.current;
    const dt = Math.max(8, now - lastPointerTimeRef.current);

    dragMovedPxRef.current += Math.abs(dx);

    // Dragging left rotates drum clockwise (positive angle) so right-side panel comes forward;
    // Dragging right rotates drum counter-clockwise (negative angle) so left-side panel comes forward.
    const sensitivity = typeof window !== "undefined" && window.innerWidth < 640 ? 0.48 : 0.34;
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

    if (Math.abs(velocityRef.current) < 0.45) {
      velocityRef.current = 0;
      targetAngleRef.current =
        Math.round(angleRef.current / stepDeg) * stepDeg;
    }
  };

  // Only respond to explicit horizontal trackpad/wheel gestures so vertical page scrolling never spins the drum
  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (Math.abs(e.deltaX) <= Math.abs(e.deltaY) || Math.abs(e.deltaX) < 3) return;
    setAutoSpin(false);
    velocityRef.current = 0;
    targetAngleRef.current += e.deltaX * 0.16;

    if (wheelSnapTimerRef.current) clearTimeout(wheelSnapTimerRef.current);
    wheelSnapTimerRef.current = setTimeout(() => {
      targetAngleRef.current =
        Math.round(targetAngleRef.current / stepDeg) * stepDeg;
    }, 150);
  };

  const currentItem = items[activeIndex] || items[0];
  const indexTag = (item: GalleryItem, idx: number) =>
    item.id || String(idx + 1).padStart(2, "0");

  return (
    <div
      onWheel={handleWheel}
      className={`relative w-full h-full overflow-hidden flex flex-col items-center justify-between select-none ${className}`}
      style={{
        color: "#FFFFFF",
        fontFamily:
          '"Helvetica Neue", Helvetica, Arial, Inter, system-ui, -apple-system, sans-serif',
      }}
      {...props}
    >
      <style>{`
        .cylinder-stage-perspective {
          perspective: 1150px;
          perspective-origin: 50% 49%;
        }
        .cylinder-drum-3d {
          transform-style: preserve-3d;
        }
        .cylinder-panel-face {
          backface-visibility: visible;
          -webkit-backface-visibility: visible;
          box-sizing: border-box;
        }
        .cylinder-ctrl-btn:hover {
          background-color: rgba(243, 211, 153, 0.18) !important;
          border-color: rgba(243, 211, 153, 0.7) !important;
          color: #F3D399 !important;
        }
      `}</style>

      {/* Top Bar: Minimal Scene Counter + Auto Spin Toggle */}
      <div
        style={{
          position: "relative",
          zIndex: 30,
          width: "100%",
          maxWidth: "980px",
          padding: "8px 18px 0",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          gap: "12px",
          boxSizing: "border-box",
        }}
      >
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "10px",
            minWidth: 0,
          }}
        >
          <span
            style={{
              fontSize: "10px",
              fontWeight: 800,
              letterSpacing: "0.16em",
              color: "#FFFFFF",
              padding: "3px 8px",
              borderRadius: "999px",
              backgroundColor: "rgba(255,255,255,0.08)",
              flexShrink: 0,
            }}
          >
            360° DRUM
          </span>
          {currentItem && (
            <span
              style={{
                fontSize: "10px",
                fontWeight: 700,
                letterSpacing: "0.13em",
                textTransform: "uppercase",
                color: "rgba(255,255,255,0.68)",
                whiteSpace: "nowrap",
                overflow: "hidden",
                textOverflow: "ellipsis",
              }}
            >
              {String(activeIndex + 1).padStart(2, "0")}/
              {String(count).padStart(2, "0")} · {indexTag(currentItem, activeIndex)}{" "}
              {currentItem.binomial}
            </span>
          )}
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            flexShrink: 0,
          }}
        >
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            className="cylinder-ctrl-btn"
            style={{
              height: "28px",
              padding: "0 12px",
              borderRadius: "999px",
              border: autoSpin
                ? "1px solid #F3D399"
                : "1px solid rgba(255, 255, 255, 0.18)",
              backgroundColor: autoSpin
                ? "#F3D399"
                : "rgba(255, 255, 255, 0.06)",
              color: autoSpin ? "#140406" : "rgba(255, 255, 255, 0.85)",
              fontSize: "10px",
              fontWeight: 700,
              letterSpacing: "0.1em",
              textTransform: "uppercase",
              cursor: "pointer",
              transition: "all 160ms ease",
            }}
          >
            {autoSpin ? "Stop Spin" : "Auto Spin"}
          </button>
        </div>
      </div>

      {/* Center 3D Cylindrical Drum Stage */}
      <div
        ref={stageRef}
        onPointerDown={handlePointerDown}
        onPointerMove={handlePointerMove}
        onPointerUp={handlePointerUp}
        onPointerCancel={handlePointerUp}
        onPointerLeave={() => {
          handlePointerUp();
          setCursor((c) => ({ ...c, visible: false }));
        }}
        className="cylinder-stage-perspective cylinder-drum-3d relative w-full flex-1 flex items-center justify-center"
        style={{
          zIndex: 10,
          cursor: isDragging ? "grabbing" : "grab",
          touchAction: "pan-y",
        }}
      >
        {/* 28px Translucent Custom Cursor Circle */}
        {cursor.visible && (
          <div
            style={{
              position: "absolute",
              top: 0,
              left: 0,
              width: "28px",
              height: "28px",
              borderRadius: "50%",
              backgroundColor: "rgba(180, 180, 180, 0.18)",
              border: "1px solid rgba(243, 211, 153, 0.6)",
              pointerEvents: "none",
              zIndex: 80,
              transition: "transform 60ms linear",
              transform: `translate3d(${cursor.x - 14}px, ${
                cursor.y - 14
              }px, 0) scale(${isDragging ? 1.25 : 1})`,
            }}
          />
        )}

        {/* Rotating 360-Degree Circular Cylinder */}
        <div
          className="cylinder-drum-3d relative"
          style={{
            width: `${cardSize.width}px`,
            height: `${cardSize.height}px`,
            transform: `translateZ(${-radius}px) rotateY(${-renderAngle}deg)`,
          }}
        >
          {items.map((item, i) => {
            const panelBaseAngle = i * stepDeg;
            const relDeg =
              ((((panelBaseAngle - renderAngle) % 360) + 540) % 360) - 180;
            const absDeg = Math.abs(relDeg);
            const isFront = absDeg < stepDeg / 2;
            const depthBrightness =
              absDeg > 105 ? 0.42 : absDeg > 65 ? 0.72 : 1;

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
                className="cylinder-panel-face"
                style={{
                  position: "absolute",
                  top: 0,
                  left: 0,
                  width: `${cardSize.width}px`,
                  height: `${cardSize.height}px`,
                  transform: `rotateY(${panelBaseAngle}deg) translateZ(${radius}px)`,
                  filter: `brightness(${depthBrightness})`,
                  transition: "filter 180ms ease-out",
                  cursor: "pointer",
                }}
              >
                <div
                  style={{
                    width: "100%",
                    height: "100%",
                    borderRadius: "16px",
                    backgroundColor: "#3a1014",
                    border: "1px solid rgba(243, 211, 153, 0.34)",
                    position: "relative",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    justifyContent: "space-between",
                    boxShadow: "0 20px 52px rgba(0, 0, 0, 0.82)",
                  }}
                >
                  {/* Full-bleed documentary portrait */}
                  <img
                    src={item.photo.url}
                    alt={item.photo.text || item.common}
                    draggable={false}
                    style={{
                      position: "absolute",
                      inset: 0,
                      width: "100%",
                      height: "100%",
                      objectFit: "cover",
                      objectPosition: item.photo.pos || "center top",
                    }}
                  />

                  {/* Rich burgundy & dark vignette overlay */}
                  <div
                    style={{
                      position: "absolute",
                      inset: 0,
                      background:
                        "linear-gradient(180deg, rgba(28, 6, 9, 0.55) 0%, rgba(35, 8, 12, 0.18) 38%, rgba(22, 4, 7, 0.88) 76%, rgba(14, 2, 4, 0.96) 100%)",
                    }}
                  />

                  {/* Top Pill Tags: 01 & YUNA KIM */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      padding: "12px",
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                      gap: "6px",
                    }}
                  >
                    <span
                      style={{
                        padding: "3px 9px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(24, 18, 18, 0.78)",
                        border: "1px solid rgba(243, 211, 153, 0.35)",
                        color: "#F3D399",
                        fontSize: "8.5px",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                      }}
                    >
                      {indexTag(item, i)}
                    </span>

                    <span
                      style={{
                        padding: "3px 10px",
                        borderRadius: "999px",
                        backgroundColor: "rgba(24, 18, 18, 0.78)",
                        border: "1px solid rgba(243, 211, 153, 0.35)",
                        color: "#F3D399",
                        fontSize: "8px",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      {item.binomial}
                    </span>
                  </div>

                  {/* Lower Metadata, Editorial Serif Title & Footer */}
                  <div
                    style={{
                      position: "relative",
                      zIndex: 2,
                      padding: "14px",
                      color: "#F8F3EC",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "flex-end",
                        gap: "8px",
                        marginBottom: "8px",
                        fontSize: "7.5px",
                        fontWeight: 700,
                        letterSpacing: "0.1em",
                        textTransform: "uppercase",
                        color: "#E4BE7E",
                      }}
                    >
                      <span style={{ maxWidth: "56%", lineHeight: 1.25 }}>
                        {item.role || "ATELIER"}
                      </span>
                      <span style={{ textAlign: "right", lineHeight: 1.25 }}>
                        {item.city || ""}
                      </span>
                    </div>

                    <h3
                      style={{
                        margin: "0 0 6px 0",
                        fontSize: `${Math.max(20, Math.round(cardSize.width * 0.1))}px`,
                        fontWeight: 600,
                        lineHeight: 1.08,
                        letterSpacing: "-0.01em",
                        fontFamily: 'Georgia, "Times New Roman", serif',
                        color: "#FFFFFF",
                      }}
                    >
                      {item.common}
                    </h3>

                    {item.tagline && (
                      <p
                        style={{
                          margin: "0 0 12px 0",
                          fontSize: "9.5px",
                          lineHeight: 1.4,
                          color: "rgba(248, 243, 236, 0.78)",
                        }}
                      >
                        {item.tagline}
                      </p>
                    )}

                    <div
                      style={{
                        paddingTop: "8px",
                        borderTop: "1px solid rgba(243, 211, 153, 0.22)",
                        display: "flex",
                        justifyContent: "space-between",
                        alignItems: "center",
                        fontSize: "8px",
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        textTransform: "uppercase",
                      }}
                    >
                      <span style={{ color: "#F3D399" }}>VIEW FILM →</span>
                      <span style={{ color: "rgba(248, 243, 236, 0.58)" }}>
                        VOL. {String(i + 1).padStart(2, "0")}–{String(count).padStart(2, "0")}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Bottom Controls: Prev / Circular Dot Indicators / Next */}
      <div
        style={{
          position: "relative",
          zIndex: 30,
          marginBottom: "8px",
          display: "flex",
          alignItems: "center",
          gap: "14px",
        }}
      >
        <button
          type="button"
          onClick={stepPrev}
          className="cylinder-ctrl-btn"
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.22)",
            backgroundColor: "rgba(255,255,255,0.06)",
            color: "#FFFFFF",
            fontSize: "12px",
            fontWeight: 700,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 160ms ease",
          }}
          aria-label="Previous film"
        >
          ←
        </button>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
          }}
        >
          {items.map((item, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={item.id || idx}
                type="button"
                onClick={() => goToIndex(idx)}
                aria-label={`Rotate to ${item.binomial}`}
                style={{
                  width: active ? "10px" : "7px",
                  height: active ? "10px" : "7px",
                  borderRadius: "50%",
                  border: active
                    ? "none"
                    : "1px solid rgba(255,255,255,0.3)",
                  padding: 0,
                  cursor: "pointer",
                  backgroundColor: active
                    ? "#F3D399"
                    : "rgba(255,255,255,0.16)",
                  transform: active ? "scale(1.15)" : "scale(1)",
                  transition: "all 180ms ease",
                }}
              />
            );
          })}
        </div>

        <button
          type="button"
          onClick={stepNext}
          className="cylinder-ctrl-btn"
          style={{
            width: "30px",
            height: "30px",
            borderRadius: "50%",
            border: "1px solid rgba(255,255,255,0.22)",
            backgroundColor: "rgba(255,255,255,0.06)",
            color: "#FFFFFF",
            fontSize: "12px",
            fontWeight: 700,
            cursor: "pointer",
            display: "flex",
            alignItems: "center",
            justifyContent: "center",
            transition: "all 160ms ease",
          }}
          aria-label="Next film"
        >
          →
        </button>
      </div>
    </div>
  );
};

export const CircularGallery = CylinderCarousel3D;
export default CylinderCarousel3D;
