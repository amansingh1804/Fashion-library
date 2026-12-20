import React, { useMemo, useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { FilmDetailModal } from "../components/FilmDetailModal";
import { CITIES, FOUNDER_FILMS, FounderFilmEntry } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

const ALPHABET = "ABCDEFGHIJKLMNOPQRSTUVWXYZ".split("");

export const BrandsPage: React.FC = () => {
  const [selectedLetter, setSelectedLetter] = useState<string | null>(null);
  const [activeFilm, setActiveFilm] = useState<FounderFilmEntry | null>(null);

  const sortedBrands = useMemo(
    () =>
      [...FOUNDER_FILMS].sort((a, b) =>
        a.brand.localeCompare(b.brand, undefined, { sensitivity: "base" })
      ),
    []
  );

  const availableLetters = useMemo(() => {
    const set = new Set<string>();
    sortedBrands.forEach((item) => {
      const first = item.brand.charAt(0).toUpperCase();
      if (first) set.add(first);
    });
    return set;
  }, [sortedBrands]);

  const groupedBrands = useMemo(() => {
    const groups = new Map<string, FounderFilmEntry[]>();
    sortedBrands.forEach((item) => {
      const letter = item.brand.charAt(0).toUpperCase();
      if (selectedLetter && letter !== selectedLetter) return;
      const existing = groups.get(letter) ?? [];
      existing.push(item);
      groups.set(letter, existing);
    });
    return Array.from(groups.entries());
  }, [sortedBrands, selectedLetter]);

  return (
    <div className="relative z-10 text-[#f6f0e8]">
      <EditorialPageHero
        eyebrow="BRANDS — INDEXED · A TO Z"
        title="The Brands."
        italicSubtitle="An introduction to the houses worth knowing."
        description="Beyond the name and the label, a closer look at the visionaries, philosophies and creative identities shaping distinctive fashion houses."
      >
        {/* Dynamic A-Z Alphabet Strip */}
        <div className="flex flex-wrap items-center gap-x-4 gap-y-2.5">
          {selectedLetter && (
            <button
              type="button"
              onClick={() => setSelectedLetter(null)}
              className="px-2.5 py-1 border border-[#c6a36a]/50 text-[10px] font-mono tracking-[0.2em] uppercase text-[#f3d399] hover:bg-[#c6a36a] hover:text-[#160609] transition-colors cursor-pointer mr-1"
            >
              ALL
            </button>
          )}
          {ALPHABET.map((letter) => {
            const hasEntries = availableLetters.has(letter);
            const active = selectedLetter === letter;
            return (
              <button
                key={letter}
                type="button"
                disabled={!hasEntries}
                onClick={() =>
                  setSelectedLetter((prev) => (prev === letter ? null : letter))
                }
                className={`text-xs font-mono tracking-[0.16em] uppercase transition-colors ${
                  active
                    ? "text-[#f3d399] font-bold underline underline-offset-4 cursor-pointer"
                    : hasEntries
                    ? "text-[#f6f0e8] hover:text-[#f3d399] cursor-pointer"
                    : "text-white/25 cursor-default"
                }`}
              >
                {letter}
              </button>
            );
          })}
        </div>
      </EditorialPageHero>

      {/* Alphabetical Brand Ledger */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-18 space-y-12">
        {groupedBrands.map(([letter, brands]) => (
          <div key={letter} className="grid grid-cols-1 md:grid-cols-12 gap-4 md:gap-8 items-start">
            <div className="md:col-span-2 pt-3">
              <span className="font-serif text-4xl sm:text-5xl text-[#f3d399] leading-none">
                {letter}
              </span>
            </div>

            <div className="md:col-span-10 divide-y divide-[#c6a36a]/25 border-t border-b border-[#c6a36a]/25">
              {brands.map((item) => (
                <div
                  key={item.id}
                  onClick={() => setActiveFilm(item)}
                  className="group py-5 grid grid-cols-1 sm:grid-cols-12 gap-3 sm:gap-4 items-center cursor-pointer hover:bg-white/[0.03] px-2 -mx-2 transition-colors"
                >
                  <div className="sm:col-span-4">
                    <h3 className="font-serif text-2xl sm:text-[26px] text-[#f6f0e8] group-hover:text-[#f3d399] transition-colors">
                      {item.brand}
                    </h3>
                  </div>

                  <div className="sm:col-span-3">
                    <p className="font-serif italic text-sm text-[#c9bfb2]">
                      {item.category}
                    </p>
                  </div>

                  <div className="sm:col-span-2">
                    {CITIES.some((c) => c.slug === item.citySlug) ? (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          navigateTo(`/cities/${item.citySlug}`);
                        }}
                        className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#c6a36a] hover:text-white transition-colors cursor-pointer"
                      >
                        {item.cityName}
                      </button>
                    ) : (
                      <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#c6a36a]">
                        {item.cityName}
                      </span>
                    )}
                  </div>

                  <div className="sm:col-span-1">
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-white/55">
                      {item.code}
                    </span>
                  </div>

                  <div className="sm:col-span-2 sm:text-right">
                    <span className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#f6f0e8]/80 group-hover:text-[#f3d399] transition-colors">
                      VIEW THE FILM →
                    </span>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </section>

      {/* FOR FOUNDERS */}
      <section className="bg-[#1b1410]/80 backdrop-blur-sm py-16 md:py-22 border-t border-[#c6a36a]/20">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-5">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#c6a36a]">
            FOR FOUNDERS
          </p>
          <h2 className="font-serif text-3xl sm:text-5xl text-[#f6f0e8]">
            Should your brand be in the index?
          </h2>
          <p className="text-sm sm:text-base text-[#d2c9be] font-light">
            Founder features are arranged by enquiry, and considered in confidence.
          </p>
          <div className="pt-3">
            <button
              type="button"
              onClick={() => navigateTo("/contact")}
              className="px-7 py-3.5 border border-[#c6a36a]/45 text-[11px] font-mono tracking-[0.22em] uppercase text-[#f6f0e8] hover:bg-[#c6a36a] hover:text-[#160609] transition-colors cursor-pointer"
            >
              COMPOSE YOUR ENQUIRY ↗
            </button>
          </div>
        </div>
      </section>

      <FilmDetailModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </div>
  );
};
