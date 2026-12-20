import React, { useMemo, useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { FilmDetailModal } from "../components/FilmDetailModal";
import { CITIES, FOUNDER_FILMS, FounderFilmEntry } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

export const FounderFilmsPage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>("ALL");
  const [activeFilm, setActiveFilm] = useState<FounderFilmEntry | null>(null);

  const cityTabs = useMemo(() => {
    const map = new Map<string, { slug: string; label: string }>();
    FOUNDER_FILMS.forEach((f) => {
      if (!map.has(f.citySlug)) {
        map.set(f.citySlug, { slug: f.citySlug, label: f.cityName.toUpperCase() });
      }
    });
    return [{ slug: "ALL", label: "ALL" }, ...map.values()];
  }, []);

  const visibleFilms = useMemo(() => {
    if (selectedCity === "ALL") return FOUNDER_FILMS;
    return FOUNDER_FILMS.filter((film) => film.citySlug === selectedCity);
  }, [selectedCity]);

  const hasCityPage = useMemo(
    () => (slug: string) => CITIES.some((c) => c.slug === slug),
    []
  );

  return (
    <div className="relative z-10 text-[#f6f0e8]">
      <EditorialPageHero
        eyebrow="FOUNDERS — INDEXED · FF"
        title={
          <>
            The Founder
            <br />
            Films
          </>
        }
        italicSubtitle="Then. Now. Next."
        description="Filmed on location, in the ateliers, studios and streets where each brand was born."
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#c6a36a] mr-2">
            FILED UNDER
          </span>
          {cityTabs.map((tab) => {
            const active = selectedCity === tab.slug;
            return (
              <button
                key={tab.slug}
                type="button"
                onClick={() => setSelectedCity(tab.slug)}
                className={`px-3.5 py-2 text-[10px] font-mono tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#f6f0e8] text-[#17060a] border-[#f6f0e8]"
                    : "bg-transparent text-[#f6f0e8]/85 border-[#c6a36a]/35 hover:border-[#f3d399]"
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </EditorialPageHero>

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-x-7 gap-y-12">
          {visibleFilms.map((film) => (
            <article
              key={film.id}
              onClick={() => setActiveFilm(film)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[2/3] overflow-hidden border border-[#c6a36a]/30 bg-[#140709] mb-4">
                <img
                  src={film.image}
                  alt={film.founder}
                  className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/25 to-black/20" />
                <span className="absolute top-3 right-3 text-[9px] font-mono tracking-[0.2em] uppercase text-white/75">
                  FILM STILL
                </span>
                <div className="absolute bottom-4 left-4 right-4">
                  <p className="font-serif text-xl sm:text-2xl text-white leading-snug">
                    {film.locationNote}
                  </p>
                  <p className="text-[9px] font-mono tracking-[0.22em] uppercase text-[#c6a36a] mt-1">
                    A FOUNDER FILM · THE FASHION LIBRARY
                  </p>
                </div>
              </div>

              <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#c6a36a] mb-1.5">
                {film.code} ·{" "}
                {hasCityPage(film.citySlug) ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      navigateTo(`/cities/${film.citySlug}`);
                    }}
                    className="hover:text-[#f3d399] hover:underline cursor-pointer"
                  >
                    {film.cityName.toUpperCase()}
                  </button>
                ) : (
                  <span>{film.cityName.toUpperCase()}</span>
                )}{" "}
                · {film.runtime}
              </p>

              <h2 className="font-serif text-2xl sm:text-3xl text-[#f6f0e8] group-hover:text-[#f3d399] transition-colors mb-1">
                {film.founder}
              </h2>

              <p className="font-serif italic text-sm text-[#e6d5b8] mb-1.5">{film.title}</p>

              <p className="text-sm text-[#cec5ba] font-light leading-relaxed">
                {film.oneLine}
              </p>
            </article>
          ))}
        </div>
      </section>

      <FilmDetailModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </div>
  );
};
