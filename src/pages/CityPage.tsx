import React, { useMemo, useState } from "react";
import { FilmDetailModal } from "../components/FilmDetailModal";
import { CITIES, FOUNDER_FILMS, FounderFilmEntry } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

interface CityPageProps {
  citySlug?: string;
}

export const CityPage: React.FC<CityPageProps> = ({ citySlug }) => {
  const [activeFilm, setActiveFilm] = useState<FounderFilmEntry | null>(null);
  const [cityNotesModalOpen, setCityNotesModalOpen] = useState(false);

  const cityIndex = useMemo(() => {
    const idx = CITIES.findIndex((c) => c.slug === (citySlug || "seoul"));
    return idx >= 0 ? idx : 0;
  }, [citySlug]);

  const city = CITIES[cityIndex];
  const nextCity = CITIES[(cityIndex + 1) % CITIES.length];

  const cityFilms = useMemo(
    () => FOUNDER_FILMS.filter((film) => film.citySlug === city.slug),
    [city.slug]
  );

  return (
    <div className="relative z-10 text-[#ebe9ce]">
      {/* City Film Still Hero */}
      <section className="relative min-h-[72vh] flex flex-col justify-end border-b border-[#ebe9ce]/25 bg-black overflow-hidden pt-28 pb-14">
        {city.heroImage && (
          <img
            src={city.heroImage}
            alt={city.name}
            className="absolute inset-0 w-full h-full object-cover opacity-70"
          />
        )}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-black/65 via-black/30 to-black/25 pointer-events-none"
        />

        {/* City Index Quick Switcher */}
        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 mb-auto pt-4 flex flex-wrap items-center justify-between gap-4">
          <div className="flex flex-wrap gap-2">
            {CITIES.map((entry) => {
              const current = entry.slug === city.slug;
              return (
                <button
                  key={entry.slug}
                  type="button"
                  onClick={() => navigateTo(`/cities/${entry.slug}`)}
                  className={`px-3 py-1.5 text-[10px] font-mono tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                    current
                      ? "bg-[#ebe9ce] text-[#3B0A10] border-[#ebe9ce]"
                      : "bg-[#3B0A10]/45 text-[#ebe9ce]/80 border-[#ebe9ce]/20 hover:border-[#ebe9ce]/60"
                  }`}
                >
                  {entry.code} {entry.name}
                </button>
              );
            })}
          </div>
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80">
            CITY FILM STILL · {city.name.toUpperCase()}
          </span>
        </div>

        <div className="relative z-10 max-w-7xl w-full mx-auto px-6 md:px-12 pt-16">
          <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/85 mb-4">
            § 01 — CITIES · {city.code} · VISUAL ESSAYS
          </p>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end">
            <div className="lg:col-span-7">
              <h1 className="font-serif text-6xl sm:text-7xl md:text-8xl leading-[0.92] tracking-tight text-[#ebe9ce]">
                {city.name}
              </h1>
              <p className="mt-4 font-serif italic text-2xl sm:text-3xl text-[#ebe9ce]/85">
                Letters from elsewhere. — {city.tagline}
              </p>
            </div>
            <p className="lg:col-span-5 text-sm sm:text-base text-[#ebe9ce]/80 font-light leading-relaxed max-w-md lg:ml-auto">
              The streets, the people, the places and the unexpected encounters shaping the way we
              see fashion. A correspondence with cities that never stop inspiring us.
            </p>
          </div>
        </div>
      </section>

      {/* SHELF IV · CITY NOTES */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 items-center">
        <div className="lg:col-span-5 space-y-6">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80">
            SHELF IV · CITY NOTES
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#ebe9ce] leading-[1.04]">
            {city.walkthroughTitle}
          </h2>
          <p className="text-sm sm:text-base leading-relaxed text-[#ebe9ce]/80 font-light">
            {city.walkthroughBody}
          </p>
          <div className="flex flex-wrap gap-2.5 pt-2">
            {city.neighborhoods.map((hood) => (
              <span
                key={hood}
                className="px-3.5 py-2 border border-[#ebe9ce]/35 text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/90"
              >
                {hood}
              </span>
            ))}
          </div>
        </div>

        <button
          type="button"
          onClick={() => setCityNotesModalOpen(true)}
          className="lg:col-span-7 group relative aspect-[16/10] overflow-hidden border border-[#ebe9ce]/35 bg-black cursor-pointer text-left"
        >
          {city.cityNotesImage ? (
            <img
              src={city.cityNotesImage}
              alt={`${city.name} City Notes`}
              className="w-full h-full object-cover opacity-70 transition-transform duration-700 group-hover:scale-105"
            />
          ) : (
            <div className="w-full h-full bg-black" />
          )}
          <div className="absolute inset-0 bg-black/35 group-hover:bg-black/20 transition-colors flex items-center justify-center">
            <span className="px-5 py-2.5 border border-[#ebe9ce]/60 bg-[#3B0A10]/70 backdrop-blur-sm text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]">
              [CITY NOTES FILM · {city.walkthroughDuration}]
            </span>
          </div>
        </button>
      </section>

      {/* SHELF I · THE FOUNDER FILMS */}
      <section className="bg-[#3B0A10]/80 backdrop-blur-sm py-16 md:py-24 border-y border-[#ebe9ce]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-3">
                SHELF I · THE FOUNDER FILMS
              </p>
              <h2 className="font-serif text-3xl sm:text-5xl text-[#ebe9ce]">
                The founders of {city.name}.
              </h2>
            </div>

            <button
              type="button"
              onClick={() => navigateTo("/founder-films")}
              className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:underline cursor-pointer"
            >
              VIEW ALL FILMS →
            </button>
          </div>

          {cityFilms.length === 1 ? (
            (() => {
              const film = cityFilms[0];
              return (
                <article
                  onClick={() => setActiveFilm(film)}
                  className="group cursor-pointer grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center border border-[#ebe9ce]/25 bg-[#3B0A10]/70 p-6 sm:p-8 lg:p-10"
                >
                  <div className="lg:col-span-5 relative aspect-[2/3] overflow-hidden border border-[#ebe9ce]/30 bg-[#3B0A10]">
                    <img
                      src={film.image}
                      alt={film.founder}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-5 left-5 right-5 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                      <p className="font-serif text-xl sm:text-2xl text-[#ebe9ce] leading-snug">
                        {film.locationNote}
                      </p>
                      <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mt-1">
                        A FOUNDER FILM · THE FASHION LIBRARY
                      </p>
                    </div>
                  </div>

                  <div className="lg:col-span-7 flex flex-col justify-between space-y-6">
                    <div className="space-y-4">
                      <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]/80">
                        {film.code} · {city.name.toUpperCase()} · {film.runtime}
                      </p>
                      <div>
                        <h3 className="font-serif text-4xl sm:text-5xl text-[#ebe9ce] group-hover:opacity-80 transition-opacity leading-tight mb-2">
                          {film.founder}
                        </h3>
                        <p className="font-serif italic text-xl text-[#ebe9ce]/90">
                          {film.title} — {film.role}
                        </p>
                      </div>

                      <p className="text-base text-[#ebe9ce]/85 font-light leading-relaxed max-w-2xl">
                        {film.summary}
                      </p>

                      <blockquote className="font-serif italic text-xl text-[#ebe9ce]/90 border-l-2 border-[#ebe9ce] pl-4 py-1 max-w-xl">
                        “{film.quote}”
                      </blockquote>

                      <div className="flex flex-wrap gap-2 pt-2">
                        {film.tags.map((tag) => (
                          <span
                            key={tag}
                            className="px-3 py-1 border border-[#ebe9ce]/30 text-[10px] font-mono tracking-[0.18em] uppercase text-[#ebe9ce]/90"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                    </div>

                    <div className="pt-5 border-t border-[#ebe9ce]/20 flex flex-wrap items-center justify-between gap-4">
                      <span className="text-[11px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] group-hover:underline">
                        WATCH FOUNDER PORTRAIT →
                      </span>
                      <span className="text-[10px] font-mono tracking-[0.18em] uppercase text-[#ebe9ce]/55">
                        {film.category}
                      </span>
                    </div>
                  </div>
                </article>
              );
            })()
          ) : cityFilms.length > 1 ? (
            <div
              className={`grid grid-cols-1 md:grid-cols-2 gap-8 ${
                cityFilms.length >= 3 ? "lg:grid-cols-3" : ""
              }`}
            >
              {cityFilms.map((film) => (
                <article
                  key={film.id}
                  onClick={() => setActiveFilm(film)}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[2/3] overflow-hidden border border-[#ebe9ce]/30 bg-[#3B0A10] mb-4">
                    <img
                      src={film.image}
                      alt={film.title}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute bottom-4 left-4 right-4 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                      <p className="font-serif text-xl text-[#ebe9ce] leading-snug">
                        {film.locationNote}
                      </p>
                      <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mt-1">
                        A FOUNDER FILM · THE FASHION LIBRARY
                      </p>
                    </div>
                  </div>

                  <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mb-1">
                    {film.code} · {city.name.toUpperCase()}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#ebe9ce] group-hover:opacity-80 transition-opacity">
                    {film.title}
                  </h3>
                  <p className="font-serif italic text-sm text-[#ebe9ce]/80 mt-1">{film.founder}</p>
                </article>
              ))}
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {[1, 2, 3].map((slot) => (
                <div
                  key={slot}
                  onClick={() => navigateTo("/founder-films")}
                  className="group cursor-pointer flex flex-col"
                >
                  <div className="relative aspect-[4/3] overflow-hidden border border-[#ebe9ce]/30 bg-[#3B0A10]/85 mb-4 flex flex-col justify-between p-5">
                    <span className="self-end text-[9px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/55">
                      [FILM STILL]
                    </span>
                    <div>
                      <p className="font-serif text-xl text-[#ebe9ce]/90">
                        On location: {city.name}
                      </p>
                      <p className="text-[9px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mt-1">
                        A FOUNDER FILM · THE FASHION LIBRARY
                      </p>
                    </div>
                  </div>
                  <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mb-1">
                    FF · {city.name.toUpperCase()} · [RUNTIME]
                  </p>
                  <h3 className="font-serif text-2xl text-[#ebe9ce]/80 group-hover:text-[#ebe9ce] transition-colors">
                    [Founder Film · Placeholder 0{slot}]
                  </h3>
                </div>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* SHELF III · CRAFT NOTES */}
      <section id="craft" className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
          <div className="lg:col-span-4 lg:sticky lg:top-28 space-y-6">
            <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80">
              SHELF III · CRAFT NOTES
            </p>
            <h2 className="font-amsterdam text-4xl sm:text-5xl text-[#ebe9ce] py-2">
              As Remembered.
            </h2>
            <p className="text-sm sm:text-base text-[#ebe9ce]/80 font-light leading-relaxed">
              {city.craftIntro}
            </p>
            <button
              type="button"
              onClick={() => navigateTo("/craft")}
              className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:underline cursor-pointer pt-2 inline-block"
            >
              EXPLORE ALL CRAFT LETTERS →
            </button>
          </div>

          <div className="lg:col-span-8 space-y-6">
            {city.craftPlates.map((plate) => (
              <div
                key={plate.plateNo}
                className="relative aspect-[16/10] overflow-hidden border border-[#ebe9ce]/30 bg-[#3B0A10]/85"
              >
                {plate.image && (
                  <img
                    src={plate.image}
                    alt={plate.title}
                    className="w-full h-full object-cover"
                  />
                )}
                <div className="absolute bottom-5 left-5 right-5 sm:bottom-7 sm:left-7 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                  <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-1.5">
                    {plate.plateNo} · [{plate.format}]
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#ebe9ce] mb-1.5">
                    {plate.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-[#ebe9ce]/85 font-light max-w-xl">
                    {plate.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* SHELF II · PEOPLE OF {CITY} */}
      <section
        id="people"
        className="bg-[#3B0A10]/80 backdrop-blur-sm py-16 md:py-24 border-y border-[#ebe9ce]/20"
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-end mb-12">
            <div className="lg:col-span-7">
              <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-6">
                SHELF II · PEOPLE OF {city.name.toUpperCase()}
              </p>
              <h2 className="font-amsterdam text-4xl sm:text-5xl text-[#ebe9ce] py-2">
                As Seen.
              </h2>
            </div>
            <div className="lg:col-span-5 space-y-2">
              <p className="text-sm sm:text-base text-[#ebe9ce]/80 font-light leading-relaxed">
                {city.peopleIntro}
              </p>
              <button
                type="button"
                onClick={() => navigateTo("/people")}
                className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:underline cursor-pointer"
              >
                ALL PEOPLE PORTRAITS →
              </button>
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {city.people.map((person) => (
              <article key={person.index} className="group flex flex-col">
                <div className="relative aspect-[3/4] overflow-hidden border border-[#ebe9ce]/25 bg-[#3B0A10]/85 mb-4 flex items-center justify-center">
                  {person.image ? (
                    <img
                      src={person.image}
                      alt={person.person}
                      className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                    />
                  ) : (
                    <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/50 px-4 text-center">
                      [STREET PORTRAIT / CLIP]
                    </span>
                  )}
                  <div className="absolute bottom-3 left-3 right-3 [text-shadow:0_2px_12px_rgba(0,0,0,0.85)]">
                    <p className="text-xs italic font-serif text-[#ebe9ce]">
                      {person.answer}
                    </p>
                    <p className="text-[9px] font-mono tracking-[0.18em] uppercase text-[#ebe9ce]/70 mt-1">
                      {person.person} · {person.district}
                    </p>
                  </div>
                </div>

                <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mb-1">
                  PEOPLE OF {city.name.toUpperCase()} · {person.index}
                </p>
                <p className="font-serif italic text-sm text-[#ebe9ce]/85">
                  {person.question}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* CITY NOTES · POSTCARDS */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-24">
        <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-3">
          CITY NOTES · POSTCARDS
        </p>
        <h2 className="font-serif text-3xl sm:text-5xl text-[#ebe9ce] mb-10">
          Postcards from {city.name}.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {city.postcards.map((card) => (
            <div key={card.code} className="flex flex-col">
              <div className="p-2.5 bg-[#ebe9ce] shadow-xl mb-4">
                <div className="aspect-[4/3] overflow-hidden bg-[#3B0A10] flex items-center justify-center">
                  {card.image ? (
                    <img
                      src={card.image}
                      alt={card.cityLabel}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/50">
                      [POSTCARD PHOTO]
                    </span>
                  )}
                </div>
              </div>
              <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mb-1">
                {card.code}
              </p>
              <p className="font-serif italic text-sm text-[#ebe9ce]/90 leading-relaxed">
                {card.line}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* NEXT IN THE INDEX */}
      <section className="bg-[#3B0A10]/85 border-t border-[#ebe9ce]/20 py-14 md:py-18">
        <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-wrap items-center justify-between gap-6">
          <span className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80">
            NEXT IN THE INDEX
          </span>

          <button
            type="button"
            onClick={() => navigateTo(`/cities/${nextCity.slug}`)}
            className="font-serif text-4xl sm:text-5xl md:text-6xl text-[#ebe9ce] hover:opacity-80 transition-opacity cursor-pointer"
          >
            {nextCity.code} {nextCity.name} →
          </button>
        </div>
      </section>

      <FilmDetailModal film={activeFilm} onClose={() => setActiveFilm(null)} />

      {/* City Notes Dispatch Modal */}
      {cityNotesModalOpen && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#3B0A10]/85 backdrop-blur-md"
          onClick={() => setCityNotesModalOpen(false)}
        >
          <div
            className="modal-panel-enter relative w-full max-w-2xl bg-[#3B0A10]/95 border border-[#ebe9ce]/35 p-6 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setCityNotesModalOpen(false)}
              className="absolute top-4 right-4 text-[#ebe9ce]/70 hover:text-[#ebe9ce] text-2xl p-2 cursor-pointer"
              aria-label="Close city notes"
            >
              ✕
            </button>

            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]/80 mb-2">
              {city.code} · CITY NOTES DISPATCH
            </p>
            <h3 className="font-serif text-3xl text-[#ebe9ce] mb-4">{city.walkthroughTitle}</h3>
            {city.cityNotesImage ? (
              <div className="aspect-video overflow-hidden border border-[#ebe9ce]/25 mb-5">
                <img
                  src={city.cityNotesImage}
                  alt={city.name}
                  className="w-full h-full object-cover"
                />
              </div>
            ) : (
              <div className="aspect-video border border-[#ebe9ce]/25 bg-[#3B0A10] mb-5 flex items-center justify-center">
                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80">
                  [CITY NOTES FILM · {city.name.toUpperCase()}]
                </span>
              </div>
            )}
            <p className="text-sm sm:text-base text-[#ebe9ce]/85 font-light leading-relaxed mb-6">
              {city.walkthroughBody}
            </p>
            <div className="flex flex-wrap justify-between items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  setCityNotesModalOpen(false);
                  navigateTo("/shopping-guides");
                }}
                className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce] hover:underline cursor-pointer"
              >
                Open {city.name} Address Book →
              </button>
              <button
                type="button"
                onClick={() => setCityNotesModalOpen(false)}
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
