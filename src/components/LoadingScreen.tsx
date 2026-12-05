import React, { useEffect, useRef, useState } from "react";
import Auralis from "./ui/Auralis";

interface ScanNodeConfig {
  id: string;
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
  zoom: number;
  baseScore: number;
  targetScore: number;
  sizeDesktop: number;
  sizeMobile: number;
}

const SCAN_NODES: ScanNodeConfig[] = [
  {
    id: "camera",
    anchorX: 0.49,
    anchorY: 0.42,
    desktopBoxRelX: 0.27,
    desktopBoxRelY: 0.23,
    mobileBoxRelX: 0.2,
    mobileBoxRelY: -0.24,
    driftX: 0.012,
    driftY: 0.014,
    driftFreq: 1.9,
    phase: 0.2,
    appearAt: 0.02,
    fadeOutAt: 1.05,
    zoom: 1.9,
    baseScore: 0.8218,
    targetScore: 0.9942,
    sizeDesktop: 98,
    sizeMobile: 64,
  },
  {
    id: "silk",
    anchorX: 0.24,
    anchorY: 0.72,
    desktopBoxRelX: 0.1,
    desktopBoxRelY: 0.56,
    mobileBoxRelX: 0.26,
    mobileBoxRelY: 1.24,
    driftX: -0.01,
    driftY: 0.012,
    driftFreq: 2.1,
    phase: 1.4,
    appearAt: 0.12,
    fadeOutAt: 1.02,
    zoom: 1.85,
    baseScore: 0.6159,
    targetScore: 0.974,
    sizeDesktop: 94,
    sizeMobile: 64,
  },
  {
    id: "globe",
    anchorX: 0.61,
    anchorY: 0.23,
    desktopBoxRelX: 0.84,
    desktopBoxRelY: 0.19,
    mobileBoxRelX: 0.53,
    mobileBoxRelY: -0.28,
    driftX: 0.012,
    driftY: -0.01,
    driftFreq: 1.7,
    phase: 2.6,
    appearAt: 0.06,
    fadeOutAt: 0.98,
    zoom: 1.85,
    baseScore: 0.953,
    targetScore: 1.0,
    sizeDesktop: 100,
    sizeMobile: 66,
  },
  {
    id: "eyewear",
    anchorX: 0.69,
    anchorY: 0.5,
    desktopBoxRelX: 0.89,
    desktopBoxRelY: 0.47,
    mobileBoxRelX: 0.84,
    mobileBoxRelY: -0.22,
    driftX: -0.009,
    driftY: -0.012,
    driftFreq: 2.2,
    phase: 0.9,
    appearAt: 0.22,
    fadeOutAt: 1.08,
    zoom: 1.95,
    baseScore: 0.8474,
    targetScore: 0.9864,
    sizeDesktop: 92,
    sizeMobile: 62,
  },
  {
    id: "books",
    anchorX: 0.58,
    anchorY: 0.72,
    desktopBoxRelX: 0.9,
    desktopBoxRelY: 0.77,
    mobileBoxRelX: 0.74,
    mobileBoxRelY: 1.24,
    driftX: 0.01,
    driftY: 0.01,
    driftFreq: 1.6,
    phase: 3.8,
    appearAt: 0.32,
    fadeOutAt: 1.1,
    zoom: 1.8,
    baseScore: 0.7658,
    targetScore: 1.0,
    sizeDesktop: 98,
    sizeMobile: 64,
  },
];

const ANCHOR_LINKS: Array<[string, string]> = [
  ["globe", "camera"],
  ["globe", "eyewear"],
  ["camera", "silk"],
  ["eyewear", "books"],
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

export default function LoadingScreen({
  onComplete,
  irisText = "The Fashion Library Archive",
  irisWordSlot,
  imageSrc = "/images/loading-emblem.png",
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
    embLeft: 140,
    embTop: 80,
    embW: 1000,
    embH: 562.5,
  });
  const [scanProgress, setScanProgress] = useState(0);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [phase, setPhase] = useState<LoaderPhase>("iris");
  const [irisOpened, setIrisOpened] = useState(false);

  // Measure viewport & emblem box for exact callout lines & magnified lens crops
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

  // Automated IrisScroll opening -> Books + Lens calibration -> Dissolve -> Big FL Logo -> Swipe Up
  useEffect(() => {
    const reduced = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches;
    const irisHoldBeforeOpenMs = reduced ? 100 : 620;
    const irisOpenMs = reduced ? 350 : 1250;
    const scanMs = reduced ? 700 : 2700;
    const dissolveMs = reduced ? 180 : 320;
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
        // Iris aperture timing matching IrisScroll physics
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
            const zoomFactor = 1.24 - 0.24 * (k * 0.6 + m * 0.4);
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
        const eased = 1 - Math.pow(1 - rawScan, 1.8);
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

  // Live nodes for magnified lens boxes & SVG callouts
  const liveNodes = SCAN_NODES.map((node) => {
    const baseRelX = isMobile ? node.mobileBoxRelX : node.desktopBoxRelX;
    const baseRelY = isMobile ? node.mobileBoxRelY : node.desktopBoxRelY;

    const relX =
      baseRelX + Math.sin(elapsedSec * node.driftFreq + node.phase) * node.driftX;
    const relY =
      baseRelY + Math.cos(elapsedSec * (node.driftFreq * 0.85) + node.phase) * node.driftY;

    const fadeInSpan = 0.14;
    const fadeOutSpan = 0.16;
    const inAlpha = Math.max(0, Math.min(1, (scanProgress - node.appearAt) / fadeInSpan));
    const outAlpha =
      scanProgress > node.fadeOutAt
        ? Math.max(0, 1 - (scanProgress - node.fadeOutAt) / fadeOutSpan)
        : 1;
    const opacity = showScanElements ? inAlpha * outAlpha : 0;

    const localT = Math.max(0, Math.min(1, (scanProgress - node.appearAt) / 0.72));
    const flicker = Math.sin(elapsedSec * 9 + node.phase) * 0.008 * (1 - localT);
    const score = Math.min(
      1,
      Math.max(0, node.baseScore + (node.targetScore - node.baseScore) * localT + flicker)
    );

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

    return {
      ...node,
      ax,
      ay,
      boxCx,
      boxCy,
      opacity,
      score,
      boxSize,
    };
  });

  const nodeMap = new Map(liveNodes.map((n) => [n.id, n]));
  const pct = Math.min(100, Math.round(scanProgress * 100));

  // IrisScroll overlapping dual-text line: ground copy (#151515) & inside-circle copy (#ffffff)
  const renderIrisLine = (copy: 0 | 1) => (
    <p
      ref={(el) => {
        linesRef.current[copy] = el;
      }}
      aria-hidden={copy === 1}
      className="absolute inset-0 z-30 flex items-center justify-center px-[6vw] text-center pointer-events-none"
      style={{ color: copy === 0 ? "#151515" : "#ffffff" }}
    >
      <span
        className="max-w-[16ch] text-[clamp(2.4rem,6.6vw,6.4rem)] leading-[0.98] tracking-[-0.045em] text-balance"
        style={{
          fontWeight: 600,
          fontFamily: '"Instrument Serif", Georgia, serif',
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
        backgroundColor: "#f1efe9",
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

      {/* Iris Aperture Layer Revealing Grainy Crimson Auralis + Long-Exposure Motion + Burgundy Texture + Books + Lens Boxes + FL Logo */}
      <div
        ref={layerRef}
        className="iris-open absolute inset-0 overflow-hidden"
        style={{
          clipPath: "circle(0px at 50% 50%)",
          backgroundColor: "#0c0305",
        }}
      >
        {/* Grainy dark crimson background fallback & live WebGL Auralis shader */}
        <img
          src="/images/loading-grain-bg.png"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover pointer-events-none"
        />
        <div className="absolute inset-0 pointer-events-none opacity-85">
          <Auralis
            colors={["#ef4444", "#dc2626", "#b91c1c"]}
            speed={0.3}
            grain={0.65}
            height="100vh"
            className="w-full h-full"
          />
        </div>

        {/* Long-exposure warm motion background feathered cleanly into the grainy crimson canvas */}
        <img
          ref={bgPhotoRef}
          src="/images/loading-bg.jpg"
          alt=""
          aria-hidden="true"
          className="absolute inset-0 size-full object-cover will-change-transform pointer-events-none"
          style={{
            opacity: showEmblem ? 0.78 : 0.24,
            filter: "saturate(1.08) contrast(1.04) brightness(0.98)",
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
              "radial-gradient(circle at 50% 48%, rgba(82, 12, 22, 0.14) 0%, rgba(40, 5, 11, 0.36) 62%, rgba(10, 1, 3, 0.62) 100%)",
            mixBlendMode: "multiply",
          }}
          aria-hidden="true"
        />

        {/* Woven luxury linen / velvet micro-texture layer */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              "repeating-linear-gradient(45deg, rgba(255, 224, 196, 0.025) 0 1px, transparent 1px 6px), repeating-linear-gradient(-45deg, rgba(0, 0, 0, 0.08) 0 1px, transparent 1px 6px)",
          }}
          aria-hidden="true"
        />

        {/* Fine archival paper / velvet grain noise texture */}
        <div
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage: GRAIN_DATA_URI,
            backgroundRepeat: "repeat",
            opacity: 0.28,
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
          <span className="text-[10px] font-mono tracking-[0.22em] text-[#f3d399]/80 uppercase">
            THE FASHION LIBRARY
          </span>
        </div>

        {/* Stage 1 Scan Layer (Books Emblem + Callout Lines + Lens Boxes) */}
        <div
          className="absolute inset-0 flex items-center justify-center pointer-events-none"
          style={{
            opacity: showEmblem ? 1 : 0,
            transform: showEmblem ? "scale(1)" : "scale(0.96)",
            transition:
              "opacity 420ms cubic-bezier(0.22, 1, 0.36, 1), transform 460ms cubic-bezier(0.22, 1, 0.36, 1)",
          }}
        >
          {/* Large Centered Books & Globe Emblem Stage */}
          <div
            ref={emblemRef}
            className="relative z-10 w-full aspect-[16/9] flex items-center justify-center"
            style={{
              maxWidth: isMobile
                ? "min(94vw, calc(46vh * 1.7778))"
                : "min(74vw, calc(80vh * 1.7778), 1120px)",
            }}
          >
            <img
              ref={emblemImgRef}
              src={imageSrc}
              alt="The Fashion Library archive emblem"
              className="w-full h-full object-contain will-change-transform"
              style={{
                filter: "drop-shadow(0 30px 56px rgba(0, 0, 0, 0.78))",
              }}
            />
          </div>

          {/* Full-Viewport SVG Callout Lines + Anchor Reticle Dots */}
          <svg
            className="absolute inset-0 w-full h-full pointer-events-none z-20"
            viewBox={`0 0 ${metrics.viewW} ${metrics.viewH}`}
            style={{
              opacity: showScanElements ? 1 : 0,
              transition: "opacity 360ms ease-out",
            }}
          >
            {ANCHOR_LINKS.map(([fromId, toId]) => {
              const fromNode = nodeMap.get(fromId);
              const toNode = nodeMap.get(toId);
              if (!fromNode || !toNode) return null;
              const alpha = Math.min(fromNode.opacity, toNode.opacity) * 0.25;
              if (alpha <= 0.02) return null;

              return (
                <line
                  key={`link-${fromId}-${toId}`}
                  x1={fromNode.ax}
                  y1={fromNode.ay}
                  x2={toNode.ax}
                  y2={toNode.ay}
                  stroke={`rgba(243, 211, 153, ${alpha.toFixed(3)})`}
                  strokeWidth="0.85"
                  strokeDasharray="3 4"
                />
              );
            })}

            {liveNodes.map((node) => {
              if (node.opacity <= 0.02) return null;
              const lineAlpha = node.opacity * 0.58;

              return (
                <g key={`callout-${node.id}`}>
                  <line
                    x1={node.ax}
                    y1={node.ay}
                    x2={node.boxCx}
                    y2={node.boxCy}
                    stroke={`rgba(247, 232, 206, ${lineAlpha.toFixed(3)})`}
                    strokeWidth="1"
                  />
                  <circle
                    cx={node.ax}
                    cy={node.ay}
                    r="6.5"
                    fill="none"
                    stroke={`rgba(243, 211, 153, ${(node.opacity * 0.5).toFixed(3)})`}
                    strokeWidth="0.9"
                  />
                  <circle
                    cx={node.ax}
                    cy={node.ay}
                    r="2.4"
                    fill={`rgba(247, 232, 206, ${(node.opacity * 0.95).toFixed(3)})`}
                  />
                </g>
              );
            })}
          </svg>

          {/* Outer Magnified Lens Boxes */}
          {liveNodes.map((node) => {
            if (node.opacity <= 0.02) return null;

            const left = node.boxCx - node.boxSize / 2;
            const top = node.boxCy - node.boxSize / 2;
            const zoomW = metrics.embW * node.zoom;
            const zoomH = metrics.embH * node.zoom;
            const imgOffsetX = node.boxSize / 2 - node.anchorX * zoomW;
            const imgOffsetY = node.boxSize / 2 - node.anchorY * zoomH;

            return (
              <div
                key={node.id}
                className="absolute z-30 overflow-hidden pointer-events-none"
                style={{
                  left: `${left}px`,
                  top: `${top}px`,
                  width: `${node.boxSize}px`,
                  height: `${node.boxSize}px`,
                  opacity: node.opacity,
                  border: "1px solid rgba(243, 211, 153, 0.72)",
                  boxShadow: "0 16px 40px rgba(0, 0, 0, 0.72)",
                  background:
                    "radial-gradient(circle at center, #4c0d17 0%, #24050a 100%)",
                }}
              >
                <img
                  src={imageSrc}
                  alt=""
                  aria-hidden="true"
                  className="max-w-none object-contain"
                  style={{
                    position: "absolute",
                    left: `${imgOffsetX}px`,
                    top: `${imgOffsetY}px`,
                    width: `${zoomW}px`,
                    height: `${zoomH}px`,
                    filter: "contrast(1.06) brightness(1.04)",
                  }}
                />

                <div
                  className="absolute inset-0"
                  style={{ backgroundColor: "rgba(22, 3, 7, 0.22)" }}
                />

                <div className="relative z-10 w-full h-full flex items-center justify-center">
                  <span
                    className="font-mono text-[10px] sm:text-[11px] tracking-[0.06em] text-[#fdf7ee]"
                    style={{ textShadow: "0 1px 6px rgba(0, 0, 0, 0.92)" }}
                  >
                    {node.score.toFixed(4)}
                  </span>
                </div>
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
            alt="FL — The Fashion Library"
            className="w-[86vw] max-w-[400px] sm:max-w-[540px] md:max-w-[700px] lg:max-w-[820px] h-auto object-contain"
            style={{
              mixBlendMode: "screen",
              filter: "contrast(1.2) brightness(1.06)",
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
            <span className="text-[#f3d399]/75">ARCHIVE CALIBRATION</span>
            <span className="text-[#f3d399]">{String(pct).padStart(3, "0")}%</span>
          </div>

          <div className="relative w-full h-[2px] bg-white/15">
            <div
              className="h-full bg-gradient-to-r from-[#c6a36a]/60 via-[#f3d399] to-[#fff5e4]"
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
              <div className="relative w-11 h-11 sm:w-12 sm:h-12 rounded-full bg-[#24060b] border border-[#f3d399]/80 shadow-[0_0_22px_rgba(243,211,153,0.5)] flex items-center justify-center">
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
                    stroke="#c6a36a"
                    strokeWidth="0.9"
                    strokeOpacity="0.65"
                  />
                  <circle
                    cx="16"
                    cy="16"
                    r="10.5"
                    fill="none"
                    stroke="#f3d399"
                    strokeWidth="0.5"
                    strokeOpacity="0.35"
                    strokeDasharray="1.5 2.5"
                  />
                  <line x1="16" y1="2" x2="16" y2="6" stroke="#f3d399" strokeWidth="1.3" />
                  <line x1="16" y1="26" x2="16" y2="30" stroke="#c6a36a" strokeWidth="1" />
                  <line x1="2" y1="16" x2="6" y2="16" stroke="#c6a36a" strokeWidth="1" />
                  <line x1="26" y1="16" x2="30" y2="16" stroke="#c6a36a" strokeWidth="1" />
                  <polygon points="16,4.5 19.2,16 16,14 12.8,16" fill="#f3d399" />
                  <polygon points="16,27.5 19.2,16 16,18 12.8,16" fill="#8d5e32" />
                  <circle cx="16" cy="16" r="1.8" fill="#fff7e8" />
                </svg>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
