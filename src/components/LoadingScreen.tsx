import React, { useEffect, useRef, useState } from "react";
import Auralis from "./ui/Auralis";
import SilkBackground from "./ui/SilkBackground";

interface CityMarkerConfig {
  id: string;
  label: string;
  anchorX: number;
  anchorY: number;
  desktopBoxRelX: number;
  desktopBoxRelY: number;
  mobileBoxRelX: number;
  mobileBoxRelY: number;
  driftX: number;
  driftY: number;
  driftFreq: number;
  phase: number;
  appearAt: number; // 0..1 scan progress
  fadeOutAt: number; // 0..1.2 scan progress
  sizeDesktop: number;
  sizeMobile: number;
}

const CITY_MARKERS: CityMarkerConfig[] = [
  {
    id: "paris",
    label: "PARIS",
    anchorX: 0.33,
    anchorY: 0.43,
    desktopBoxRelX: 0.14,
    desktopBoxRelY: 0.05,
    mobileBoxRelX: 0.16,
    mobileBoxRelY: -0.22,
    driftX: 0.008,
    driftY: 0.01,
    driftFreq: 1.5,
    phase: 0.2,
    appearAt: 0.04,
    fadeOutAt: 1.06,
    sizeDesktop: 126,
    sizeMobile: 58,
  },
  {
    id: "bali",
    label: "BALI",
    anchorX: 0.72,
    anchorY: 0.44,
    desktopBoxRelX: 0.86,
    desktopBoxRelY: 0.18,
    mobileBoxRelX: 0.84,
    mobileBoxRelY: -0.22,
    driftX: -0.008,
    driftY: 0.009,
    driftFreq: 1.7,
    phase: 1.5,
    appearAt: 0.14,
    fadeOutAt: 1.04,
    sizeDesktop: 126,
    sizeMobile: 58,
  },
  {
    id: "bangkok",
    label: "BANGKOK",
    anchorX: 0.28,
    anchorY: 0.75,
    desktopBoxRelX: 0.06,
    desktopBoxRelY: 0.56,
    mobileBoxRelX: 0.22,
    mobileBoxRelY: 1.14,
    driftX: 0.009,
    driftY: -0.008,
    driftFreq: 1.6,
    phase: 2.7,
    appearAt: 0.24,
    fadeOutAt: 1.08,
    sizeDesktop: 132,
    sizeMobile: 66,
  },
  {
    id: "goa",
    label: "GOA",
    anchorX: 0.61,
    anchorY: 0.77,
    desktopBoxRelX: 0.88,
    desktopBoxRelY: 0.75,
    mobileBoxRelX: 0.78,
    mobileBoxRelY: 1.14,
    driftX: -0.007,
    driftY: -0.01,
    driftFreq: 1.8,
    phase: 3.9,
    appearAt: 0.34,
    fadeOutAt: 1.1,
    sizeDesktop: 126,
    sizeMobile: 58,
  },
  {
    id: "milan",
    label: "MILAN",
    anchorX: 0.66,
    anchorY: 0.31,
    desktopBoxRelX: 1.07,
    desktopBoxRelY: 0.45,
    mobileBoxRelX: 0.5,
    mobileBoxRelY: -0.44,
    driftX: -0.006,
    driftY: 0.008,
    driftFreq: 1.65,
    phase: 4.6,
    appearAt: 0.42,
    fadeOutAt: 1.09,
    sizeDesktop: 124,
    sizeMobile: 58,
  },
  {
    id: "zurich",
    label: "ZURICH",
    anchorX: 0.42,
    anchorY: 0.66,
    desktopBoxRelX: 0.2,
    desktopBoxRelY: 0.96,
    mobileBoxRelX: 0.22,
    mobileBoxRelY: 1.56,
    driftX: 0.007,
    driftY: -0.007,
    driftFreq: 1.55,
    phase: 5.2,
    appearAt: 0.5,
    fadeOutAt: 1.11,
    sizeDesktop: 124,
    sizeMobile: 60,
  },
  {
    id: "bern",
    label: "BERN",
    anchorX: 0.52,
    anchorY: 0.56,
    desktopBoxRelX: 0.54,
    desktopBoxRelY: 0.98,
    mobileBoxRelX: 0.78,
    mobileBoxRelY: 1.56,
    driftX: -0.006,
    driftY: -0.008,
    driftFreq: 1.75,
    phase: 5.9,
    appearAt: 0.58,
    fadeOutAt: 1.12,
    sizeDesktop: 120,
    sizeMobile: 58,
  },
];

interface OrbitSparkConfig {
  orbitIdx: 0 | 1;
  baseAngle: number;
  speed: number;
  radius: number;
  phase: number;
}

const ORBIT_SPARKS: OrbitSparkConfig[] = [
  { orbitIdx: 0, baseAngle: 0.4, speed: 0.32, radius: 2.8, phase: 0.0 },
  { orbitIdx: 0, baseAngle: 2.2, speed: 0.32, radius: 2.1, phase: 1.2 },
  { orbitIdx: 0, baseAngle: 4.1, speed: 0.32, radius: 3.1, phase: 2.5 },
  { orbitIdx: 1, baseAngle: 1.1, speed: -0.26, radius: 2.6, phase: 0.7 },
  { orbitIdx: 1, baseAngle: 3.5, speed: -0.26, radius: 2.0, phase: 2.1 },
  { orbitIdx: 1, baseAngle: 5.3, speed: -0.26, radius: 2.9, phase: 3.4 },
];

type LoaderPhase = "iris" | "scanning" | "dissolve" | "logoReveal" | "swipeUp";

interface LoadingScreenProps {
  onComplete: () => void;
  irisText?: string;
  irisWordSlot?: number;
  imageSrc?: string;
}

const GRAIN_DATA_URI =
  "url(\"data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='220' height='220' viewBox='0 0 220 220'%3E%3Cfilter id='g'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.82' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='220' height='220' filter='url(%23g)' opacity='0.55'/%3E%3C/svg%3E\")";

const clamp = (v: number, lo: number, hi: number) => Math.min(hi, Math.max(lo, v));
const smooth = (t: number) => t * t * (3 - 2 * t);

function rotatePoint(
  cx: number,
  cy: number,
  rx: number,
  ry: number,
  theta: number,
  rotDeg: number
) {
  const rad = (rotDeg * Math.PI) / 180;
  const ex = rx * Math.cos(theta);
  const ey = ry * Math.sin(theta);
  return {
    x: cx + ex * Math.cos(rad) - ey * Math.sin(rad),
    y: cy + ex * Math.sin(rad) + ey * Math.cos(rad),
  };
}

/**
 * Intersects a segment from square center (bx, by) toward (ax, ay) with the box boundary
 * so connector lines attach cleanly to the frame border rather than crossing city labels.
 */
function boxEdgePoint(
  bx: number,
  by: number,
  halfSize: number,
  ax: number,
  ay: number
) {
  const dx = ax - bx;
  const dy = ay - by;
  const absMax = Math.max(Math.abs(dx), Math.abs(dy));
  if (absMax < 1e-3) return { x: bx, y: by };
  const t = halfSize / absMax;
  return {
    x: bx + dx * Math.min(1, t),
    y: by + dy * Math.min(1, t),
  };
}

export default function LoadingScreen({
  onComplete,
  irisText = "The Fashion Library Archive",
  irisWordSlot,
  imageSrc = "/images/loading-suitcase.png",
}: LoadingScreenProps) {
  const frameRef = useRef<HTMLDivElement | null>(null);
  const dotRef = useRef<HTMLSpanElement | null>(null);
  const layerRef = useRef<HTMLDivElement | null>(null);
  const bgPhotoRef = useRef<HTMLImageElement | null>(null);
  const emblemRef = useRef<HTMLDivElement | null>(null);
  const emblemImgRef = useRef<HTMLImageElement | null>(null);
  const linesRef = useRef<(HTMLParagraphElement | null)[]>([]);

  const words = irisText.split(" ");
  const slot = clamp(irisWordSlot ?? words.length - 1, 0, words.length);

  const [metrics, setMetrics] = useState({
    viewW: 1280,
    viewH: 720,
    embLeft: 190,
    embTop: 72,
    embW: 900,
    embH: 675,
  });
  const [scanProgress, setScanProgress] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [phase, setPhase] = useState<LoaderPhase>("iris");
  const [irisOpened, setIrisOpened] = useState(false);

  // Measure viewport & suitcase stage box for exact marker anchors and orbital paths
  useEffect(() => {
    const updateMetrics = () => {
      const ov = frameRef.current?.getBoundingClientRect();
      const em = emblemRef.current?.getBoundingClientRect();
      if (!ov || !em || ov.width <= 0 || em.width <= 0) return;
      setMetrics({
        viewW: ov.width,
        viewH: ov.height,
        embLeft: em.left - ov.left,
        embTop: em.top - ov.top,
        embW: em.width,
        embH: em.height,
      });
    };

    updateMetrics();

    if (typeof ResizeObserver !== "undefined") {
      const ro = new ResizeObserver(updateMetrics);
      if (frameRef.current) ro.observe(frameRef.current);
      if (emblemRef.current) ro.observe(emblemRef.current);
      return () => ro.disconnect();
    }
    window.addEventListener("resize", updateMetrics);
    return () => window.removeEventListener("resize", updateMetrics);
  }, []);

  // Lock body scroll while loader is active
  useEffect(() => {
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, []);

  // Automated IrisScroll opening -> Suitcase city markups -> Dissolve -> Big FL Logo -> Swipe Up
  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const irisHoldBeforeOpenMs = reduced ? 100 : 620;
    const irisOpenMs = reduced ? 350 : 1250;
    const scanMs = reduced ? 700 : 2850;
    const dissolveMs = reduced ? 180 : 340;
    const logoHoldMs = reduced ? 450 : 1150;
    const swipeUpMs = reduced ? 350 : 780;

    let rafId: number;
    const timers: Array<ReturnType<typeof setTimeout>> = [];
    let stage: LoaderPhase = "iris";
    let scanStart = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const totalElapsed = now - start;
      setElapsedSec(totalElapsed / 1000);

      if (stage === "iris") {
        const rawIris = clamp((totalElapsed - irisHoldBeforeOpenMs) / irisOpenMs, 0, 1);
        const k = clamp(rawIris, 0, 1);

        if (frameRef.current && dotRef.current && layerRef.current) {
          const f = frameRef.current.getBoundingClientRect();
          const d = dotRef.current.getBoundingClientRect();
          const w = f.width;
          const h = f.height;
          const r0 = Math.max(4, d.width / 2);
          const x0 = d.left - f.left + r0;
          const y0 = d.top - f.top + d.height / 2;
          const m = smooth(k);
          const x = x0 + (w / 2 - x0) * m;
          const y = y0 + (h / 2 - y0) * m;
          const rEnd = Math.hypot(w / 2, h / 2) + 4;
          const r = r0 * (rEnd / r0) ** (k * 0.75 + k * k * 0.25);

          layerRef.current.style.clipPath =
            k >= 1 ? "none" : `circle(${r.toFixed(2)}px at ${x.toFixed(2)}px ${y.toFixed(2)}px)`;

          if (bgPhotoRef.current) {
            const bgZoom = 1.28 - 0.28 * (k * 0.6 + m * 0.4);
            bgPhotoRef.current.style.transformOrigin = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
            bgPhotoRef.current.style.transform = `scale(${bgZoom.toFixed(4)})`;
          }

          if (emblemImgRef.current) {
            const zoomFactor = 1.22 - 0.22 * (k * 0.6 + m * 0.4);
            emblemImgRef.current.style.transformOrigin = `${x.toFixed(1)}px ${y.toFixed(1)}px`;
            emblemImgRef.current.style.transform = `scale(${zoomFactor.toFixed(4)})`;
          }

          if (linesRef.current[0]) {
            linesRef.current[0].style.opacity = (1 - clamp((k - 0.3) / 0.4, 0, 1)).toFixed(3);
          }
          if (linesRef.current[1]) {
            linesRef.current[1].style.opacity = (1 - clamp((k - 0.2) / 0.35, 0, 1)).toFixed(3);
          }
        }

        if (k >= 0.85) {
          setIrisOpened(true);
        }

        if (k >= 1) {
          stage = "scanning";
          scanStart = now;
          setPhase("scanning");
        }
        rafId = requestAnimationFrame(tick);
      } else if (stage === "scanning") {
        const rawScan = clamp((now - scanStart) / scanMs, 0, 1);
        const eased = 1 - Math.pow(1 - rawScan, 1.75);
        setScanProgress(eased);

        if (rawScan < 1) {
          rafId = requestAnimationFrame(tick);
        } else {
          stage = "dissolve";
          setPhase("dissolve");

          const tLogo = setTimeout(() => {
            setPhase("logoReveal");
          }, dissolveMs);

          const tSwipe = setTimeout(() => {
            setPhase("swipeUp");
          }, dissolveMs + logoHoldMs);

          const tDone = setTimeout(() => {
            onComplete();
          }, dissolveMs + logoHoldMs + swipeUpMs);

          timers.push(tLogo, tSwipe, tDone);
        }
      }
    };

    rafId = requestAnimationFrame(tick);
    return () => {
      cancelAnimationFrame(rafId);
      timers.forEach((t) => clearTimeout(t));
    };
  }, [onComplete]);

  const isMobile = metrics.viewW < 768;
  const showScanElements = (phase === "iris" || phase === "scanning") && irisOpened;
  const showEmblem = phase === "iris" || phase === "scanning";
  const showLogo = phase === "logoReveal" || phase === "swipeUp";
  const isSwipingUp = phase === "swipeUp";

  // Live city callouts & connector lines
  const liveNodes = CITY_MARKERS.map((node) => {
    const baseRelX = isMobile ? node.mobileBoxRelX : node.desktopBoxRelX;
    const baseRelY = isMobile ? node.mobileBoxRelY : node.desktopBoxRelY;

    const relX =
      baseRelX + Math.sin(elapsedSec * node.driftFreq + node.phase) * node.driftX;
    const relY =
      baseRelY + Math.cos(elapsedSec * (node.driftFreq * 0.85) + node.phase) * node.driftY;

    const fadeInSpan = 0.16;
    const fadeOutSpan = 0.16;
    const inAlpha = Math.max(0, Math.min(1, (scanProgress - node.appearAt) / fadeInSpan));
    const outAlpha =
      scanProgress > node.fadeOutAt
        ? Math.max(0, 1 - (scanProgress - node.fadeOutAt) / fadeOutSpan)
        : 1;
    const opacity = showScanElements ? inAlpha * outAlpha : 0;

    // Animate connector line drawing outward from anchor pin toward box edge
    const lineDraw = clamp((scanProgress - node.appearAt) / 0.22, 0, 1);

    const boxSize = isMobile ? node.sizeMobile : node.sizeDesktop;
    const ax = metrics.embLeft + node.anchorX * metrics.embW;
    const ay = metrics.embTop + node.anchorY * metrics.embH;

    const margin = boxSize / 2 + 12;
    const rawBoxCx = metrics.embLeft + relX * metrics.embW;
    const rawBoxCy = metrics.embTop + relY * metrics.embH;
    const boxCx = Math.max(margin, Math.min(metrics.viewW - margin, rawBoxCx));
    const boxCy = Math.max(
      margin + 36,
      Math.min(metrics.viewH - margin - 52, rawBoxCy)
    );

    const edge = boxEdgePoint(boxCx, boxCy, boxSize / 2, ax, ay);

    return {
      ...node,
      ax,
      ay,
      boxCx,
      boxCy,
      edgeX: edge.x,
      edgeY: edge.y,
      opacity,
      lineDraw,
      boxSize,
    };
  });

  // Orbital ellipses sweeping around the suitcase
  const orbitCenter = {
    x: metrics.embLeft + 0.49 * metrics.embW,
    y: metrics.embTop + 0.56 * metrics.embH,
  };
  const orbits = [
    {
      rx: metrics.embW * (isMobile ? 0.52 : 0.55),
      ry: metrics.embH * (isMobile ? 0.2 : 0.24),
      rot: -17,
    },
    {
      rx: metrics.embW * (isMobile ? 0.47 : 0.5),
      ry: metrics.embH * (isMobile ? 0.26 : 0.31),
      rot: 15,
    },
  ];
  const orbitOpacity = showScanElements ? clamp(scanProgress / 0.22, 0, 1) * 0.72 : 0;

  const pct = Math.min(100, Math.round(scanProgress * 100));

  // IrisScroll overlapping dual-text line: ground copy (#151515) & inside-circle copy (#ffffff)
  const renderIrisLine = (copy: 0 | 1) => (
    <p
      ref={(el) => {
        linesRef.current[copy] = el;
      }}
      aria-hidden={copy === 1}
      className="absolute inset-0 z-30 flex items-center justify-center px-[6vw] text-center pointer-events-none"
      style={{ color: copy === 0 ? "#3B0A10" : "#ebe9ce" }}
    >
      <span
        className="max-w-[16ch] text-[clamp(2.4rem,6.6vw,6.4rem)] leading-[0.98] tracking-[-0.045em] text-balance"
        style={{
          fontWeight: 500,
          fontFamily: '"EB Garamond", Georgia, serif',
        }}
      >
        {words.map((word, i) => (
          <span key={i}>
            {i === slot && (
              <>
                <span
                  ref={copy === 0 ? dotRef : undefined}
                  aria-hidden="true"
                  className="inline-block size-[0.68em] rounded-full align-[-0.02em]"
                />{" "}
              </>
            )}
            <span className="inline-block py-[0.08em] [clip-path:inset(0_-0.5em)]">
              <span
                className="iris-rise inline-block"
                style={{ animationDelay: `${0.08 + i * 0.06}s` }}
              >
                {word}
              </span>
            </span>
            {i < words.length - 1 ? " " : null}
          </span>
        ))}
        {slot >= words.length && (
          <>
            {" "}
            <span
              ref={copy === 0 ? dotRef : undefined}
              aria-hidden="true"
              className="inline-block size-[0.68em] rounded-full align-[-0.02em]"
            />
          </>
        )}
      </span>
    </p>
  );

  return (
    <div
      ref={frameRef}
      className="fixed inset-0 z-[200] overflow-hidden select-none"
      style={{
        backgroundColor: "#ebe9ce",
        transform: isSwipingUp ? "translate3d(0, -100%, 0)" : "translate3d(0, 0, 0)",
        transition: "transform 780ms cubic-bezier(0.76, 0, 0.24, 1)",
        willChange: "transform",
      }}
      role="status"
      aria-label="Loading The Fashion Library Archive"
    >
      <style>{`
        .iris-rise { animation: iris-up 0.9s cubic-bezier(0.22, 1, 0.36, 1) backwards; }
        .iris-open { animation: iris-pop 0.7s cubic-bezier(0.22, 1, 0.36, 1) 0.35s backwards; }
        @keyframes iris-up { from { transform: translateY(110%); } }
        @keyframes iris-pop { from { opacity: 0; } }
        @media (prefers-reduced-motion: reduce) {
          .iris-rise, .iris-open { animation: none; }
        }
      `}</style>

      {/* Iris Base Typography Line on Archival Cream Ground (#f1efe9) */}
      {renderIrisLine(0)}

      {/* Iris Aperture Layer Revealing Crimson Shader + Suitcase + City Callouts + FL Logo */}
      <div
        ref={layerRef}
        className="iris-open absolute inset-0 overflow-hidden"
        style={{
          clipPath: "circle(0px at 50% 50%)",
          backgroundColor: "#3B0A10",
        }}
      >
        {/* Grainy dark oxblood background fallback & live WebGL Auralis shader */}
        <img
          src="/images/loading-grain-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover pointer-events-none opacity-40"
        />
        <div className="absolute inset-0 pointer-events-none opacity-90">
          <Auralis
            colors={["#3B0A10", "#3B0A10", "#3B0A10"]}
            speed={0.3}
            grain={0.65}
            height="100vh"
            className="w-full h-full"
          />
        </div>

        {/* Flowing WebGL satin fabric ribbons behind the suitcase */}
        <div className="absolute inset-0 pointer-events-none opacity-85">
          <SilkBackground
            dark="#2a0509"
            mid="#8e1f2a"
            shine="#e8877a"
            speed={1}
          />
        </div>

        {/* Long-exposure warm motion background feathered cleanly into crimson canvas */}
        <img
          ref={bgPhotoRef}
          src="/images/loading-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover will-change-transform pointer-events-none"
          style={{
            opacity: showEmblem ? 0.42 : 0.18,
            filter: "saturate(1.06) contrast(1.04) brightness(0.9)",
            mixBlendMode: "screen",
            WebkitMaskImage:
              "radial-gradient(ellipse 84% 84% at 50% 50%, #000 32%, transparent 94%)",
            maskImage:
              "radial-gradient(ellipse 84% 84% at 50% 50%, #000 32%, transparent 94%)",
            transition: "opacity 500ms ease-out",
          }}
        />

        {/* Subtle grainy dark crimson edge blend */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(82, 12, 22, 0.16) 0%, rgba(36, 4, 10, 0.42) 64%, rgba(10, 1, 3, 0.72) 100%)",
            mixBlendMode: "multiply",
          }}
          aria-hidden="true"
        />

        {/* Fine archival paper / velvet grain noise texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: GRAIN_DATA_URI,
            backgroundRepeat: "repeat",
            opacity: 0.24,
            mixBlendMode: "overlay",
          }}
          aria-hidden="true"
        />

        {/* White copy of the line revealed inside the expanding iris */}
        {renderIrisLine(1)}

        {/* Top-left editorial watermark */}
        <div
          className="absolute top-6 left-6 sm:top-8 sm:left-10 z-30 flex items-center gap-3 pointer-events-none"
          style={{
            opacity: showScanElements ? 1 : 0,
            transition: "opacity 380ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          <span className="text-[10px] font-mono tracking-[0.22em] text-[#ebe9ce]/80 uppercase">
            THE FASHION LIBRARY
          </span>
        </div>

        {/* Stage 1: Centered Suitcase + Orbital Golden Curves + City Marker Boxes */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            opacity: showEmblem ? 1 : 0,
            transform: showEmblem ? "scale(1)" : "scale(0.96)",
            transition:
              "opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Centered 1475x1066 Transparent Suitcase PNG Stage */}
          <div
            ref={emblemRef}
            className="relative z-10 w-full aspect-[1475/1066] flex items-center justify-center"
            style={{
              maxWidth: isMobile
                ? "min(88vw, calc(45vh * 1.3837))"
                : "min(62vw, calc(70vh * 1.3837), 860px)",
            }}
          >
            <img
              ref={emblemImgRef}
              src={imageSrc}
              alt="The Fashion Library archive suitcase"
              className="w-full h-full object-contain will-change-transform"
              style={{
                filter: "drop-shadow(0 30px 64px rgba(0, 0, 0, 0.88))",
              }}
            />
          </div>

          {/* Full-Viewport SVG Orbital Curves, Sparkles, Connector Lines & Pinpoint Dots */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
            viewBox={`0 0 ${metrics.viewW} ${metrics.viewH}`}
            style={{
              opacity: showScanElements ? 1 : 0,
              transition: "opacity 360ms ease-out",
            }}
          >
            <defs>
              <radialGradient id="suitcaseSparkGlow">
                <stop offset="0%" stopColor="#ebe9ce" stopOpacity="1" />
                <stop offset="45%" stopColor="#ebe9ce" stopOpacity="0.85" />
                <stop offset="100%" stopColor="#ebe9ce" stopOpacity="0" />
              </radialGradient>
            </defs>

            {/* Sweeping Beige Orbital Ellipses around the Suitcase */}
            {orbitOpacity > 0.01 &&
              orbits.map((orbit, idx) => (
                <ellipse
                  key={`orbit-${idx}`}
                  cx={orbitCenter.x}
                  cy={orbitCenter.y}
                  rx={orbit.rx}
                  ry={orbit.ry}
                  fill="none"
                  stroke={`rgba(235, 233, 206, ${(orbitOpacity * 0.45).toFixed(3)})`}
                  strokeWidth="0.95"
                  transform={`rotate(${orbit.rot} ${orbitCenter.x} ${orbitCenter.y})`}
                />
              ))}

            {/* Animated Beige Dust Sparks glinting along the Orbital Paths */}
            {orbitOpacity > 0.01 &&
              ORBIT_SPARKS.map((sp, i) => {
                const orbit = orbits[sp.orbitIdx];
                const theta = sp.baseAngle + elapsedSec * sp.speed;
                const pos = rotatePoint(
                  orbitCenter.x,
                  orbitCenter.y,
                  orbit.rx,
                  orbit.ry,
                  theta,
                  orbit.rot
                );
                const pulse = 0.65 + 0.35 * Math.sin(elapsedSec * 3.4 + sp.phase);
                return (
                  <g key={`spark-${i}`} opacity={orbitOpacity * pulse}>
                    <circle
                      cx={pos.x}
                      cy={pos.y}
                      r={sp.radius * 3.4}
                      fill="url(#suitcaseSparkGlow)"
                    />
                    <circle cx={pos.x} cy={pos.y} r={sp.radius * 0.65} fill="#ebe9ce" />
                  </g>
                );
              })}

            {/* City Marker Connector Lines & Pinpoint Dots */}
            {liveNodes.map((node) => {
              if (node.opacity <= 0.02) return null;
              const lineAlpha = node.opacity * 0.72;
              const curEndX = node.ax + (node.edgeX - node.ax) * node.lineDraw;
              const curEndY = node.ay + (node.edgeY - node.ay) * node.lineDraw;

              return (
                <g key={`callout-${node.id}`}>
                  <line
                    x1={node.ax}
                    y1={node.ay}
                    x2={curEndX}
                    y2={curEndY}
                    stroke={`rgba(235, 233, 206, ${lineAlpha.toFixed(3)})`}
                    strokeWidth="1"
                  />
                  <circle
                    cx={node.ax}
                    cy={node.ay}
                    r="8"
                    fill="url(#suitcaseSparkGlow)"
                    opacity={node.opacity * 0.75}
                  />
                  <circle
                    cx={node.ax}
                    cy={node.ay}
                    r="2.6"
                    fill={`rgba(235, 233, 206, ${node.opacity.toFixed(3)})`}
                  />
                </g>
              );
            })}
          </svg>

          {/* Translucent Square Hairline Destination Boxes (PARIS · BALI · BANGKOK · GOA) */}
          {liveNodes.map((node) => {
            if (node.opacity <= 0.02) return null;

            const left = node.boxCx - node.boxSize / 2;
            const top = node.boxCy - node.boxSize / 2;

            return (
              <div
                key={node.id}
                className="absolute z-30 flex items-center justify-center pointer-events-none"
                style={{
                  left: `${left}px`,
                  top: `${top}px`,
                  width: `${node.boxSize}px`,
                  height: `${node.boxSize}px`,
                  opacity: node.opacity,
                  border: "1px solid rgba(235, 233, 206, 0.48)",
                  backgroundColor: "rgba(59, 10, 16, 0.42)",
                  backdropFilter: "blur(3px)",
                  boxShadow: "0 14px 36px rgba(0, 0, 0, 0.36)",
                }}
              >
                <span
                  className="text-center text-[8.5px] sm:text-[13px] md:text-[15px] tracking-[0.14em] sm:tracking-[0.22em] uppercase text-[#ebe9ce] px-1"
                  style={{
                    fontFamily: '"Inter", system-ui, sans-serif',
                    fontWeight: 500,
                    textShadow: "0 1px 10px rgba(0, 0, 0, 0.88)",
                  }}
                >
                  {node.label}
                </span>
              </div>
            );
          })}
        </div>

        {/* Stage 2 Reveal: Big FL — The Fashion Library Logo */}
        <div
          className="absolute inset-0 z-40 flex flex-col items-center justify-center pointer-events-none px-6"
          style={{
            opacity: showLogo ? 1 : 0,
            transform: showLogo
              ? "translateY(0) scale(1)"
              : "translateY(14px) scale(0.92)",
            filter: showLogo ? "blur(0px)" : "blur(6px)",
            transition:
              "opacity 560ms cubic-bezier(0.22, 1, 0.36, 1), transform 620ms cubic-bezier(0.22, 1, 0.36, 1), filter 560ms ease-out",
          }}
        >
          <img
            src="/brand-logo.png"
            alt="FL — The Fashion Library estd 2026"
            className="w-[84vw] max-w-[380px] sm:max-w-[520px] md:max-w-[660px] lg:max-w-[780px] h-auto object-contain"
            style={{
              filter: "drop-shadow(0 18px 44px rgba(0, 0, 0, 0.85))",
            }}
          />
        </div>

        {/* Bottom Compass Loading Bar */}
        <div
          className="absolute bottom-8 inset-x-6 sm:bottom-10 sm:inset-x-10 z-30 flex flex-col gap-4 pointer-events-none"
          style={{
            opacity: showScanElements ? 1 : 0,
            transform: showScanElements ? "translateY(0)" : "translateY(10px)",
            transition:
              "opacity 380ms cubic-bezier(0.22, 1, 0.36, 1), transform 380ms ease-out",
          }}
        >
          <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase">
            <span className="text-[#ebe9ce]/75">ARCHIVE CALIBRATION</span>
            <span className="text-[#ebe9ce]">{String(pct).padStart(3, "0")}%</span>
          </div>

          <div className="relative w-full h-[2px] bg-[#ebe9ce]/20">
            <div
              className="h-full bg-[#ebe9ce]"
              style={{
                width: `${pct}%`,
                transition: "width 80ms linear",
              }}
            />

            <div
              className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 flex items-center justify-center"
              style={{
                left: `${pct}%`,
                transition: "left 80ms linear",
              }}
            >
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#3B0A10] border border-[#ebe9ce]/85 shadow-[0_0_22px_rgba(235,233,206,0.35)] flex items-center justify-center">
                <svg
                  viewBox="0 0 32 32"
                  className="w-8 h-8 sm:w-9 sm:h-9"
                  style={{
                    transform: `rotate(${scanProgress * 360}deg)`,
                    transition: "transform 80ms linear",
                  }}
                >
                  <circle
                    cx="16"
                    cy="16"
                    r="13.5"
                    fill="none"
                    stroke="#ebe9ce"
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="10.5"
                    fill="none"
                    stroke="#ebe9ce"
                    strokeWidth="0.5"
                    strokeOpacity="0.35"
                    strokeDasharray="1.5 2.5"
                  />
                  <line x1="16" y1="2" x2="16" y2="6" stroke="#ebe9ce" strokeWidth="1.3" />
                  <line x1="16" y1="26" x2="16" y2="30" stroke="#ebe9ce" strokeWidth="1" strokeOpacity="0.7" />
                  <line x1="2" y1="16" x2="6" y2="16" stroke="#ebe9ce" strokeWidth="1" strokeOpacity="0.7" />
                  <line x1="26" y1="16" x2="30" y2="16" stroke="#ebe9ce" strokeWidth="1" strokeOpacity="0.7" />
                  <polygon points="16,4.5 19.2,16 16,14 12.8,16" fill="#ebe9ce" />
                  <polygon points="16,27.5 19.2,16 16,18 12.8,16" fill="#ebe9ce" fillOpacity="0.45" />
                  <circle cx="16" cy="16" r="1.8" fill="#ebe9ce" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
