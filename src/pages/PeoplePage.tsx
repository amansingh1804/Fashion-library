import React, { useMemo, useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { FilmDetailModal } from "../components/FilmDetailModal";
import { CITIES, FOUNDER_FILMS, FounderFilmEntry } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

export const PeoplePage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>("ALL");
  const [activeFilm, setActiveFilm] = useState<FounderFilmEntry | null>(null);

  const streetPortraits = useMemo(() => {
    const all = CITIES.flatMap((city) =>
      city.people.map((person) => ({
        ...person,
        key: `${city.slug}-${person.index}`,
        citySlug: city.slug,
        cityName: city.name,
        cityCode: city.code,
      }))
    );
    if (selectedCity === "ALL") {
      return FOUNDER_FILMS.map((film, idx) => ({
        index: String(idx + 1).padStart(2, "0"),
        question: film.tagline,
        answer: film.quote,
        person: film.founder,
        district: film.role,
        image: film.image,
        key: `founder-${film.id}`,
        citySlug: film.citySlug,
        cityName: film.cityName,
        cityCode: `FF.0${idx + 1}`,
      }));
    }
    return all.filter((item) => item.citySlug === selectedCity);
  }, [selectedCity]);

  const featuredFounders = useMemo(() => {
    const mains = FOUNDER_FILMS.filter((film) => film.mainFeature);
    if (selectedCity === "ALL") return mains;
    return mains.filter((film) => film.citySlug === selectedCity);
  }, [selectedCity]);

  return (
    <div className="relative z-10 text-[#ebe9ce]">
      <EditorialPageHero
        eyebrow="§ — PEOPLE · CONVERSATIONS & PORTRAITS"
        title="People."
        italicSubtitle="The people behind the point of view."
        description="Conversations and portraits of the designers, provocateurs, collectors and creative minds challenging convention and shaping fashion's next chapter."
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mr-2">
            BY CITY
          </span>
          <button
            type="button"
            onClick={() => setSelectedCity("ALL")}
            className={`px-3.5 py-2 text-[10px] font-mono tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
              selectedCity === "ALL"
                ? "bg-[#ebe9ce] text-[#3B0A10] border-[#ebe9ce]"
                : "bg-transparent text-[#ebe9ce]/85 border-[#ebe9ce]/35 hover:border-[#ebe9ce]"
            }`}
          >
            ALL
          </button>
          {CITIES.map((city) => {
            const active = selectedCity === city.slug;
            return (
              <button
                key={city.slug}
                type="button"
                onClick={() => setSelectedCity(city.slug)}
                className={`px-3.5 py-2 text-[10px] font-mono tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#ebe9ce] text-[#3B0A10] border-[#ebe9ce]"
                    : "bg-transparent text-[#ebe9ce]/85 border-[#ebe9ce]/35 hover:border-[#ebe9ce]"
                }`}
              >
                {city.name.toUpperCase()}
              </button>
            );
          })}
        </div>
      </EditorialPageHero>

      {/* Street Chits / Portraits */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="mb-10 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-2">
              AS SEEN ON THE STREET
            </p>
            <h2 className="font-serif italic text-3xl sm:text-4xl text-[#ebe9ce]">
              Unrehearsed answers from every city.
            </h2>
          </div>
          <p className="text-xs font-mono tracking-[0.18em] uppercase text-[#ebe9ce]/80">
            {streetPortraits.length} PORTRAITS
          </p>
        </div>

        <div
          className={`grid grid-cols-1 sm:grid-cols-2 gap-7 ${
            selectedCity === "ALL" ? "lg:grid-cols-3" : "lg:grid-cols-4"
          }`}
        >
          {streetPortraits.map((item) => (
            <article
              key={item.key}
              onClick={() =>
                CITIES.some((c) => c.slug === item.citySlug)
                  ? navigateTo(`/cities/${item.citySlug}#people`)
                  : navigateTo("/founder-films")
              }
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[2/3] overflow-hidden border border-[#ebe9ce]/25 bg-[#3B0A10] mb-4 flex items-center justify-center">
                {item.image ? (
                  <img
                    src={item.image}
                    alt={item.person}
                    className="w-full h-full object-cover object-top transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-[9px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/50 px-4 text-center">
                    [STREET PORTRAIT / CLIP · {item.cityName.toUpperCase()}]
                  </span>
                )}
                <div className="absolute bottom-3 left-3 right-3 [text-shadow:0_2px_10px_rgba(0,0,0,0.85)]">
                  <p className="font-serif italic text-sm text-[#ebe9ce]">“{item.answer}”</p>
                  <p className="text-[9px] font-mono tracking-[0.18em] uppercase text-[#ebe9ce]/75 mt-1">
                    {item.person} · {item.district}
                  </p>
                </div>
              </div>
              <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mb-1">
                PEOPLE OF {item.cityName.toUpperCase()} · {item.index}
              </p>
              <p className="font-serif italic text-sm text-[#ebe9ce]/85">{item.question}</p>
            </article>
          ))}
        </div>
      </section>

      {/* Founders in Conversation */}
      <section className="bg-[#3B0A10]/80 backdrop-blur-sm py-16 md:py-22 border-t border-[#ebe9ce]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <div className="flex flex-wrap items-end justify-between gap-4 mb-10">
            <div>
              <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-2">
                FOUNDER FILMS · CONVERSATIONS
              </p>
              <h2 className="font-serif text-3xl sm:text-4xl text-[#ebe9ce]">
                Designers &amp; House Builders
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigateTo("/founder-films")}
              className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:underline cursor-pointer"
            >
              VIEW ALL FOUNDER FILMS →
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {featuredFounders.map((film) => (
              <article
                key={film.id}
                onClick={() => setActiveFilm(film)}
                className="group cursor-pointer border border-[#ebe9ce]/25 bg-[#3B0A10]/80 p-6 space-y-4 hover:border-[#ebe9ce]/60 transition-colors"
              >
                <div className="flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80">
                  <span>{film.code}</span>
                  <span>{film.cityName}</span>
                </div>
                <h3 className="font-serif text-2xl text-[#ebe9ce] group-hover:opacity-80 transition-opacity">
                  {film.founder} — <span className="italic">{film.brand}</span>
                </h3>
                <p className="text-xs font-mono tracking-[0.16em] uppercase text-[#ebe9ce]/60">
                  {film.role}
                </p>
                <p className="font-serif italic text-sm text-[#ebe9ce]/85">“{film.quote}”</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <FilmDetailModal film={activeFilm} onClose={() => setActiveFilm(null)} />
    </div>
  );
};
