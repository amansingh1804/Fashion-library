import React from "react";

export interface BrandLogoProps {
  className?: string;
  color?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function BrandLogo({
  className = "",
  color = "#000000",
  size = "md",
}: BrandLogoProps) {
  // Height presets
  const heightMap = {
    sm: "h-8",
    md: "h-11",
    lg: "h-16",
    xl: "h-20",
  };

  return (
    <div className={`inline-flex flex-col items-center justify-center select-none ${heightMap[size]} ${className}`}>
      {/* Primary FL Monogram in Classic Editorial Serif */}
      <div
        className="font-serif leading-[0.8] tracking-[-0.04em] flex items-center font-normal"
        style={{
          color,
          fontSize: size === "sm" ? "28px" : size === "md" ? "42px" : size === "lg" ? "56px" : "72px",
          fontFamily: "'Instrument Serif', 'Times New Roman', Georgia, serif",
        }}
      >
        <span className="relative z-10">F</span>
        <span className="-ml-1 sm:-ml-1.5 relative z-0">L</span>
      </div>

      {/* Subtext: THE FASHION LIBRARY in razor-sharp tracked typography */}
      <span
        className="font-sans uppercase font-bold tracking-[0.38em] sm:tracking-[0.42em] leading-none mt-1 sm:mt-1.5 whitespace-nowrap"
        style={{
          color,
          fontSize: size === "sm" ? "6px" : size === "md" ? "7.5px" : size === "lg" ? "9px" : "11px",
        }}
      >
        THE FASHION LIBRARY
      </span>
    </div>
  );
}
