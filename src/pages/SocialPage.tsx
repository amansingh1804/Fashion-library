import React, { useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { MICRO_FASHION_FILMS, MicroFashionFilm, SITE_CONTACT } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

export const SocialPage: React.FC = () => {
  const [selectedMicroFilm, setSelectedMicroFilm] = useState<MicroFashionFilm | null>(null);

  return (
    <div className="relative z-10 text-[#f6f0e8]">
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
            <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#c6a36a] mb-2">
              MICRO FASHION FILM · VISUAL CORRESPONDENCE
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#f6f0e8]">
              Dispatches in Motion.
            </h2>
          </div>
          <button
            type="button"
            onClick={() => navigateTo("/founder-films")}
            className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#f3d399] hover:underline cursor-pointer"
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
              <div className="relative aspect-[3/4] overflow-hidden border border-[#c6a36a]/30 bg-[#120709] mb-4">
                <img
                  src={reel.image}
                  alt={reel.title}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/15 to-transparent" />
                <span className="absolute top-3 right-3 px-2.5 py-1 bg-black/60 border border-[#c6a36a]/40 text-[9px] font-mono tracking-[0.18em] text-[#f3d399]">
                  {reel.duration}
                </span>
                <div className="absolute bottom-3 left-3 right-3">
                  <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#c6a36a] mb-1">
                    {reel.code} · {reel.cityName.toUpperCase()}
                  </p>
                  <h3 className="font-serif text-xl text-white leading-snug">{reel.title}</h3>
                </div>
              </div>
              <p className="text-xs text-[#cec5ba] font-light leading-relaxed">{reel.caption}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Channels Ledger */}
      <section className="bg-[#1b1410]/80 backdrop-blur-sm py-16 md:py-22 border-t border-[#c6a36a]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-5 space-y-4">
            <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#c6a36a]">
              ELSEWHERE · CHANNELS
            </p>
            <h2 className="font-serif text-3xl sm:text-5xl text-[#f6f0e8]">
              Follow the moving image.
            </h2>
            <p className="text-sm sm:text-base text-[#d2c9be] font-light leading-relaxed">
              Every micro fashion film, city postcard, and founder trailer drops directly across our
              editorial channels.
            </p>
          </div>

          <div className="lg:col-span-7 divide-y divide-[#c6a36a]/25 border-y border-[#c6a36a]/25">
            {SITE_CONTACT.socials.map((soc, idx) => (
              <a
                key={soc.label}
                href={soc.href}
                target="_blank"
                rel="noreferrer"
                className="group py-5 flex items-center justify-between gap-4 hover:px-2 transition-all"
              >
                <div className="flex items-baseline gap-4">
                  <span className="text-[10px] font-mono tracking-[0.2em] text-[#c6a36a]">
                    0{idx + 1}
                  </span>
                  <span className="font-serif text-2xl sm:text-3xl text-[#f6f0e8] group-hover:text-[#f3d399] transition-colors">
                    {soc.label}
                  </span>
                </div>
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#f3d399]">
                  FOLLOW ↗
                </span>
              </a>
            ))}
          </div>
        </div>
      </section>

      {selectedMicroFilm && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
          onClick={() => setSelectedMicroFilm(null)}
        >
          <div
            className="modal-panel-enter relative w-full max-w-xl bg-[#14080b]/95 border border-[#c6a36a]/35 p-6 sm:p-8 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedMicroFilm(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white text-2xl p-2 cursor-pointer"
              aria-label="Close micro film"
            >
              ✕
            </button>

            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#c6a36a] mb-2">
              MICRO FASHION FILM · {selectedMicroFilm.code} · {selectedMicroFilm.duration}
            </p>
            <h3 className="font-serif text-3xl text-[#f6f0e8] mb-4">{selectedMicroFilm.title}</h3>
            <div className="aspect-[2/3] max-h-[55vh] mx-auto overflow-hidden border border-[#c6a36a]/25 mb-5">
              <img
                src={selectedMicroFilm.image}
                alt={selectedMicroFilm.title}
                className="w-full h-full object-cover object-top"
              />
            </div>
            <p className="text-sm text-[#d2c9be] font-light leading-relaxed mb-4">
              {selectedMicroFilm.caption}
            </p>
            <p className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#c6a36a] mb-6">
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
                className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#f3d399] hover:underline cursor-pointer"
              >
                Explore {selectedMicroFilm.cityName} City Notes →
              </button>
              <button
                type="button"
                onClick={() => setSelectedMicroFilm(null)}
                className="px-5 py-2.5 bg-[#f6f0e8] text-[#17060a] text-[11px] font-mono tracking-[0.18em] uppercase cursor-pointer"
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
