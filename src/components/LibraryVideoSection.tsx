import React, { useRef } from "react";
import { ArrowUpRight } from "lucide-react";

export interface LibraryVideoSectionProps {
  id?: string;
  className?: string;
}

export default function LibraryVideoSection({
  id = "top",
  className = "",
}: LibraryVideoSectionProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);

  return (
    <section
      id={id}
      className={`relative w-full h-screen min-h-[680px] overflow-hidden bg-transparent select-none ${className}`}
    >
      {/* Background Video playing edge to edge */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover object-center opacity-70"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source src="/videos/woman_walking_in_library.mp4" type="video/mp4" />
        Your browser does not support the video tag.
      </video>

      {/* 30% black tint overlay */}
      <div
        className="absolute inset-0 bg-black/30 pointer-events-none"
        aria-hidden="true"
      />

      {/* Atmospheric bottom shadow gradient so typography & button pop cleanly */}
      <div
        className="absolute inset-x-0 bottom-0 h-[48%] bg-gradient-to-t from-black/90 via-black/45 to-transparent pointer-events-none"
        aria-hidden="true"
      />

      {/* Bottom Hero Layout: Massive Brand Heading on Left, Description + Pill Button on Right */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 sm:px-10 md:px-14 lg:px-16 pb-8 sm:pb-10 md:pb-12 pointer-events-none">
        <div className="max-w-[1720px] mx-auto flex flex-col lg:flex-row lg:items-end justify-between gap-6 lg:gap-12">
          
          {/* Left: Huge Bold Brand Title matching the Prisma reference */}
          <div className="flex-1 min-w-0">
            <h1 className="flex items-start text-[17vw] sm:text-[14vw] md:text-[12vw] lg:text-[10.5vw] font-medium leading-[0.85] tracking-[-0.04em] text-[#e8e4dc] font-sans">
              <span>Library</span>
              <span className="text-[#e8e4dc] text-[0.45em] ml-1.5 sm:ml-2.5 mt-[-0.1em] font-light leading-none select-none">
                *
              </span>
            </h1>
          </div>

          {/* Right: Paragraph description and pill CTA button */}
          <div className="lg:max-w-[440px] xl:max-w-[480px] flex flex-col items-start gap-4 sm:gap-5 pb-2">
            <p className="text-xs sm:text-sm md:text-[15px] leading-relaxed text-[#e8e4dc]/85 font-normal tracking-normal drop-shadow-[0_2px_12px_rgba(0,0,0,0.8)]">
              The Fashion Library is a worldwide archive of independent designers, textile curators,
              and storytellers bound not by trends or seasonal cycles, but by devotion to lasting
              craftsmanship and living cultural memory.
            </p>

            {/* Pill CTA button with circular arrow icon */}
            <a
              href="#films"
              className="pointer-events-auto inline-flex items-center gap-3.5 pl-6 pr-2.5 py-2.5 rounded-full bg-[#f6f0e8] hover:bg-white hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_24px_rgba(0,0,0,0.5)] group"
            >
              <span
                className="text-xs sm:text-sm font-bold tracking-tight select-none !text-black"
                style={{ color: "#000000" }}
              >
                Explore the archive
              </span>
              <span
                className="w-8 h-8 rounded-full bg-black !text-white flex items-center justify-center group-hover:rotate-45 transition-transform duration-300 flex-shrink-0"
                style={{ backgroundColor: "#000000", color: "#ffffff" }}
              >
                <ArrowUpRight size={16} strokeWidth={2.4} color="#ffffff" />
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
