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
      className={`relative w-full h-screen min-h-[680px] overflow-hidden bg-black select-none ${className}`}
    >
      {/* Background Video playing edge to edge */}
      <video
        ref={videoRef}
        className="w-full h-full object-cover object-center opacity-[0.65]"
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      >
        <source
          src="https://ik.imagekit.io/7nsyhy1fv/fl/TFL%20AI%20ad%203%20-%20Trim.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Bottom Hero Layout: Description + Pill Button */}
      <div className="absolute inset-x-0 bottom-0 z-20 px-6 sm:px-10 md:px-14 lg:px-16 pb-8 sm:pb-10 md:pb-12 pointer-events-none">
        <div className="max-w-[1720px] mx-auto flex flex-col lg:flex-row lg:items-end justify-end gap-6 lg:gap-12">
          {/* Paragraph description and pill CTA button */}
          <div className="lg:max-w-[520px] xl:max-w-[560px] flex flex-col items-start gap-4 sm:gap-5 pb-2">
            <p className="font-serif text-base sm:text-lg leading-relaxed text-[#ebe9ce] font-normal tracking-normal [text-shadow:0_2px_12px_rgba(0,0,0,0.65)]">
              Enter the global index of voices and places at the confluence of luxury, fashion,
              craft, and culture. Built as a living visual library, it is a quiet record of how
              taste and identity are actually built. Curated across borders, it brings together
              perspectives that rarely sit in the same room. Founder films, brands, city walks,
              craft, shopping guides, and more—explore the library and see what inspires you.
            </p>

            {/* Pill CTA button with circular arrow icon */}
            <a
              href="#films"
              className="pointer-events-auto inline-flex items-center gap-3.5 pl-6 pr-2.5 py-2.5 rounded-full bg-[#ebe9ce] hover:bg-[#ebe9ce]/90 hover:scale-[1.02] active:scale-[0.98] transition-all duration-300 shadow-[0_4px_24px_rgba(59,10,16,0.5)] group"
            >
              <span
                className="font-sans uppercase text-[11px] sm:text-xs font-bold tracking-[0.12em] select-none"
                style={{ color: "#3B0A10" }}
              >
                Browse the index
              </span>
              <span
                className="w-8 h-8 rounded-full flex items-center justify-center group-hover:rotate-45 transition-transform duration-300 flex-shrink-0"
                style={{ backgroundColor: "#3B0A10", color: "#ebe9ce" }}
              >
                <ArrowUpRight size={16} strokeWidth={2.4} color="#ebe9ce" />
              </span>
            </a>
          </div>

        </div>
      </div>
    </section>
  );
}
