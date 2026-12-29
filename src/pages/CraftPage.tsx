import React, { useMemo, useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { CITIES } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

export const CraftPage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>("ALL");

  const plates = useMemo(() => {
    const all = CITIES.flatMap((city) =>
      city.craftPlates.map((plate, index) => ({
        ...plate,
        key: `${city.slug}-${index}`,
        citySlug: city.slug,
        cityName: city.name,
        cityCode: city.code,
      }))
    );
    if (selectedCity === "ALL") return all;
    return all.filter((item) => item.citySlug === selectedCity);
  }, [selectedCity]);

  return (
    <div className="relative z-10 text-[#ebe9ce]">
      <EditorialPageHero
        eyebrow="§ — CRAFT · AS REMEMBERED"
        title="Craft."
        italicSubtitle="A letter to the art of making."
        description="The hands, histories and inherited knowledge behind extraordinary work. An exploration of craftsmanship, cultural memory and the beauty of things made with intention."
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

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-10">
          {plates.map((plate) => (
            <article
              key={plate.key}
              onClick={() => navigateTo(`/cities/${plate.citySlug}#craft`)}
              className="group cursor-pointer border border-[#ebe9ce]/25 bg-[#3B0A10]/80 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/10] overflow-hidden bg-[#3B0A10] flex items-center justify-center">
                {plate.image ? (
                  <img
                    src={plate.image}
                    alt={plate.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                ) : (
                  <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/50">
                    [CRAFT FILM OR PHOTO · {plate.cityName.toUpperCase()}]
                  </span>
                )}
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce] [text-shadow:0_2px_10px_rgba(0,0,0,0.8)]">
                  <span>
                    {plate.cityCode} {plate.cityName.toUpperCase()} · {plate.plateNo}
                  </span>
                  <span>{plate.format}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 flex-1 flex flex-col justify-between space-y-4">
                <div>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#ebe9ce] group-hover:opacity-80 transition-opacity mb-2.5">
                    {plate.title}
                  </h2>
                  <p className="text-sm text-[#ebe9ce]/80 font-light leading-relaxed">
                    {plate.note}
                  </p>
                </div>

                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/85 group-hover:text-[#ebe9ce] transition-colors pt-2">
                  OPEN {plate.cityName.toUpperCase()} CITY NOTES →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>
    </div>
  );
};
