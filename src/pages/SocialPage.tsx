import React, { useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { MICRO_FASHION_FILMS, MicroFashionFilm, SITE_CONTACT } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

export const SocialPage: React.FC = () => {
  const [selectedMicroFilm, setSelectedMicroFilm] = useState<MicroFashionFilm | null>(null);

  return (
    <div className="relative z-10 text-[#ebe9ce]">
      <EditorialPageHero
        eyebrow="§ — SOCIAL · MICRO FASHION FILMS & DISPATCHES"
        title="Social."
        italicSubtitle="The conversation continues."
        description="A running correspondence on fashion, culture and everything catching our eye. Follow along for fresh perspectives, visual discoveries and conversations worth joining."
      />

      {/* MICRO FASHION FILMS */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-2">
              MICRO FASHION FILM · VISUAL CORRESPONDENCE
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#ebe9ce]">
              Dispatches in Motion.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo("/founder-films")}
            className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:underline cursor-pointer"
          >
            FULL FOUNDER FILMS →
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {MICRO_FASHION_FILMS.map((reel) => (
            <article
              key={reel.id}
              onClick={() => setSelectedMicroFilm(reel)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-[#ebe9ce]/30 bg-[#3B0A10] mb-4">
                <img
                  src={reel.image}
                  alt={reel.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-[#3B0A10]/80 border border-[#ebe9ce]/40 text-[9px] font-mono tracking-[0.18em] text-[#ebe9ce]">
                  {reel.duration}
                </span>
                <div className="absolute bottom-3 left-3 right-3 [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
                  <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/85 mb-1">
                    {reel.code} · {reel.cityName.toUpperCase()}
                  </p>
                  <h3 className="font-serif text-xl text-[#ebe9ce] leading-snug">{reel.title}</h3>
                </div>
              </div>
              <p className="text-xs text-[#ebe9ce]/80 font-light leading-relaxed">{reel.caption}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Channels Ledger */}
      <section className="bg-[#3B0A10]/80 backdrop-blur-sm py-16 md:py-22 border-t border-[#ebe9ce]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80">
              ELSEWHERE · CHANNELS
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#ebe9ce]">
              Follow the moving image.
            </h2>
            <p className="text-sm sm:text-base text-[#ebe9ce]/80 font-light leading-relaxed">
              Every micro fashion film, city postcard, and founder trailer drops directly across our
              editorial channels.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#ebe9ce]/25 border-y border-[#ebe9ce]/25">
            {SITE_CONTACT.socials.map((soc, idx) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="group py-5 flex items-center justify-between gap-4 hover:px-2 transition-all"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#ebe9ce]/80">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-[#ebe9ce] group-hover:opacity-80 transition-opacity">
                    {soc.label}
                  </span>
                </div>
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]">
                  FOLLOW ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {selectedMicroFilm && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#3B0A10]/85 backdrop-blur-md"
          onClick={() => setSelectedMicroFilm(null)}
        >
          <div
            className="modal-panel-enter relative w-full max-w-xl bg-[#3B0A10]/95 border border-[#ebe9ce]/35 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMicroFilm(null)}
              className="absolute top-4 right-4 text-[#ebe9ce]/70 hover:text-[#ebe9ce] text-2xl p-2 cursor-pointer"
              aria-label="Close micro film"
            >
              ✕
            </button>

            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]/80 mb-2">
              MICRO FASHION FILM · {selectedMicroFilm.code} · {selectedMicroFilm.duration}
            </p>
            <h3 className="font-serif text-3xl text-[#ebe9ce] mb-4">{selectedMicroFilm.title}</h3>
            <div className="aspect-[2/3] max-h-[55vh] mx-auto overflow-hidden border border-[#ebe9ce]/25 mb-5">
              <img
                src={selectedMicroFilm.image}
                alt={selectedMicroFilm.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="text-sm text-[#ebe9ce]/85 font-light leading-relaxed mb-4">
              {selectedMicroFilm.caption}
            </p>
            <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#ebe9ce]/80 mb-6">
              SCREENING ON: {selectedMicroFilm.platform}
            </p>

            <div className="flex flex-wrap justify-between items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  const slug = selectedMicroFilm.citySlug;
                  setSelectedMicroFilm(null);
                  navigateTo(`/cities/${slug}`);
                }}
                className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce] hover:underline cursor-pointer"
              >
                Explore {selectedMicroFilm.cityName} City Notes →
              </button>
              <button
                type="button"
                onClick={() => setSelectedMicroFilm(null)}
                className="px-5 py-2.5 bg-[#ebe9ce] text-[#3B0A10] text-[11px] font-mono tracking-[0.18em] uppercase cursor-pointer"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
