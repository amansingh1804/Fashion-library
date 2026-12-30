import React from "react";

export interface BrandLogoProps {
  className?: string;
  color?: string;
  size?: "sm" | "md" | "lg" | "xl";
}

export default function BrandLogo({
  className = "",
  color = "#3B0A10",
  size = "md",
}: BrandLogoProps) {
  const heightMap = {
    sm: "h-8",
    md: "h-12",
    lg: "h-16",
    xl: "h-24",
  };

  const normalizedColor = color.trim().toLowerCase();
  const isDarkInk =
    normalizedColor === "#3b0a10" ||
    normalizedColor === "#000" ||
    normalizedColor === "#000000" ||
    normalizedColor.startsWith("#1") ||
    normalizedColor.startsWith("#2");

  const src = isDarkInk ? "/brand-logo-official.png" : "/brand-logo.png";

  return (
    <div className={`inline-flex items-center justify-center select-none ${className}`}>
      <img
        src={src}
        alt="FL — The Fashion Library estd 2026"
        className={`${heightMap[size]} w-auto object-contain`}
      />
    </div>
  );
}
