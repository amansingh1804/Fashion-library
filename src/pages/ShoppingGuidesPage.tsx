import React, { useMemo, useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { CITIES, SHOPPING_GUIDES, ShoppingGuideEntry } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

const ADDRESS_KEEPING_PRINCIPLES = [
  {
    numeral: "I",
    title: "Visited in person.",
    description: "Every address is seen first-hand before it is listed.",
  },
  {
    numeral: "II",
    title: "Chosen for the work.",
    description: "Selected for craft and character, never for size.",
  },
  {
    numeral: "III",
    title: "Clearly marked.",
    description: "Partner houses and founder studios are distinctly marked inside every guide.",
  },
];

export const ShoppingGuidesPage: React.FC = () => {
  const [selectedCity, setSelectedCity] = useState<string>("ALL");
  const [activeGuide, setActiveGuide] = useState<ShoppingGuideEntry | null>(null);

  const cityTabs = useMemo(
    () => [
      { slug: "ALL", label: "ALL" },
      ...CITIES.map((city) => ({ slug: city.slug, label: city.name.toUpperCase() })),
    ],
    []
  );

  const featuredGuide = useMemo(() => {
    if (selectedCity !== "ALL") {
      return (
        SHOPPING_GUIDES.find((guide) => guide.citySlug === selectedCity) || SHOPPING_GUIDES[0]
      );
    }
    return SHOPPING_GUIDES[0];
  }, [selectedCity]);

  const filteredGuides = useMemo(() => {
    if (selectedCity === "ALL") return SHOPPING_GUIDES;
    return SHOPPING_GUIDES.filter((guide) => guide.citySlug === selectedCity);
  }, [selectedCity]);

  return (
    <div className="relative z-10 text-[#f6f0e8]">
      <EditorialPageHero
        eyebrow="§ — SHOPPING GUIDES · SG"
        title={
          <>
            The Address
            <br />
            Book.
          </>
        }
        italicSubtitle="A considered guide to wanting well."
        description="Thoughtful discoveries, exceptional finds and pieces worth making room for. Less impulse, more instinct. A discerning eye on the things worth owning."
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#c6a36a] mr-2">
            BY CITY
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

      {/* Featured Guide Box */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 pt-14">
        <div className="border border-[#c6a36a]/35 bg-[#1b1410]/85 backdrop-blur-sm p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
          <button
            type="button"
            onClick={() => setActiveGuide(featuredGuide)}
            className="lg:col-span-5 relative aspect-square overflow-hidden border border-[#c6a36a]/25 bg-[#120709] group cursor-pointer text-left"
          >
            <img
              src={featuredGuide.coverImage}
              alt={featuredGuide.cityName}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
            <span className="absolute bottom-3 left-3 text-[9px] font-mono tracking-[0.2em] uppercase text-[#f3d399]">
              COVER · {featuredGuide.cityName.toUpperCase()} ATELIER
            </span>
          </button>

          <div className="lg:col-span-7 space-y-5">
            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#c6a36a]">
              THE FEATURED GUIDE · {featuredGuide.code} · {featuredGuide.cityCode}{" "}
              {featuredGuide.cityName.toUpperCase()}
            </p>

            <h2 className="font-serif text-3xl sm:text-5xl text-[#f6f0e8] leading-tight">
              {featuredGuide.cityName}, in {featuredGuide.addresses.length} addresses.
            </h2>

            <p className="text-sm sm:text-base text-[#d2c9be] font-light leading-relaxed max-w-xl">
              {featuredGuide.summary}
            </p>

            <div className="divide-y divide-[#c6a36a]/20 border-t border-b border-[#c6a36a]/20 my-6">
              {featuredGuide.addresses.slice(0, 3).map((addr) => (
                <div
                  key={addr.no}
                  className="py-3.5 flex flex-wrap items-baseline justify-between gap-2"
                >
                  <div className="flex items-baseline gap-4">
                    <span className="text-[10px] font-mono tracking-[0.2em] text-[#c6a36a]">
                      {addr.no}
                    </span>
                    <span className="font-serif text-lg sm:text-xl text-[#f6f0e8]">
                      {addr.name}
                    </span>
                  </div>
                  <span className="font-serif italic text-xs sm:text-sm text-[#cec5ba]">
                    {addr.neighbourhood} · {addr.whatToBuy}
                  </span>
                </div>
              ))}
            </div>

            <button
              type="button"
              onClick={() => setActiveGuide(featuredGuide)}
              className="px-6 py-3 bg-[#f6f0e8] text-[#17060a] hover:bg-[#f3d399] text-[11px] font-mono font-medium tracking-[0.2em] uppercase transition-colors cursor-pointer"
            >
              OPEN THE GUIDE →
            </button>
          </div>
        </div>
      </section>

      {/* THE GUIDES Grid */}
      <section className="max-w-7xl mx-auto px-6 md:px-12 py-16 md:py-22">
        <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#c6a36a] mb-3">
          THE GUIDES
        </p>
        <h2 className="font-serif text-3xl sm:text-4xl text-[#f6f0e8] mb-10">
          Every city, its own address book.
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-7">
          {filteredGuides.map((guide) => (
            <article
              key={guide.code}
              onClick={() => setActiveGuide(guide)}
              className="group cursor-pointer flex flex-col"
            >
              <div className="relative aspect-[3/4] overflow-hidden border border-[#c6a36a]/25 bg-[#120709] mb-4">
                <img
                  src={guide.coverImage}
                  alt={guide.cityName}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
                <span className="absolute bottom-3 left-3 text-[9px] font-mono tracking-[0.2em] uppercase text-[#e7d8bc]">
                  GUIDE COVER · {guide.cityName.toUpperCase()}
                </span>
              </div>

              <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#c6a36a] mb-1.5">
                {guide.code} · {guide.cityName.toUpperCase()} · {guide.readingTime}
              </p>

              <h3 className="font-serif text-2xl text-[#f6f0e8] group-hover:text-[#f3d399] transition-colors leading-snug">
                {guide.cityName}, in {guide.addresses.length} addresses.
              </h3>
            </article>
          ))}
        </div>
      </section>

      {/* HOW THE ADDRESS BOOK IS KEPT */}
      <section className="bg-[#1b1410]/75 backdrop-blur-sm py-16 md:py-22 border-t border-[#c6a36a]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#c6a36a] mb-3">
            HOW THE ADDRESS BOOK IS KEPT
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#f6f0e8] mb-10">
            Three principles, for every address.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {ADDRESS_KEEPING_PRINCIPLES.map((item) => (
              <div
                key={item.numeral}
                className="border border-[#c6a36a]/30 bg-[#2a0b10]/70 p-7 sm:p-8"
              >
                <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#c6a36a] mb-4">
                  {item.numeral}
                </p>
                <h3 className="font-serif text-2xl sm:text-3xl text-[#f6f0e8] mb-3">
                  {item.title}
                </h3>
                <p className="text-sm text-[#d2c9be] font-light leading-relaxed">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Full Address Book Modal */}
      {activeGuide && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
          onClick={() => setActiveGuide(null)}
        >
          <div
            className="modal-panel-enter relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#14080b]/95 border border-[#c6a36a]/35 p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveGuide(null)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white text-2xl leading-none p-2 cursor-pointer"
              aria-label="Close address guide"
            >
              ✕
            </button>

            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#c6a36a] mb-2">
              {activeGuide.code} · {activeGuide.cityCode} · {activeGuide.cityName.toUpperCase()}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#f6f0e8] mb-3">
              {activeGuide.cityName}, in {activeGuide.addresses.length} addresses.
            </h2>
            <p className="text-sm text-[#cfc6ba] font-light mb-8">{activeGuide.summary}</p>

            <div className="divide-y divide-[#c6a36a]/20 border-y border-[#c6a36a]/20">
              {activeGuide.addresses.map((addr) => (
                <div key={addr.no} className="py-5 space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="flex items-baseline gap-3">
                      <span className="text-[10px] font-mono tracking-[0.2em] text-[#c6a36a]">
                        {addr.no}
                      </span>
                      <h3 className="font-serif text-2xl text-[#f6f0e8]">{addr.name}</h3>
                    </div>
                    {addr.featuredPartner && (
                      <span className="text-[9px] font-mono tracking-[0.2em] uppercase px-2.5 py-1 border border-[#c6a36a]/45 text-[#f3d399]">
                        FEATURED STUDIO
                      </span>
                    )}
                  </div>
                  <p className="font-serif italic text-sm text-[#f3d399]">
                    {addr.neighbourhood} — {addr.whatToBuy}
                  </p>
                  <p className="text-sm text-[#cec5ba] font-light">{addr.note}</p>
                </div>
              ))}
            </div>

            <div className="mt-7 flex flex-wrap justify-between items-center gap-4">
              <button
                type="button"
                onClick={() => {
                  const slug = activeGuide.citySlug;
                  setActiveGuide(null);
                  navigateTo(`/cities/${slug}`);
                }}
                className="text-[11px] font-mono tracking-[0.2em] uppercase text-[#f3d399] hover:underline cursor-pointer"
              >
                Visit {activeGuide.cityName} City Notes →
              </button>

              <button
                type="button"
                onClick={() => setActiveGuide(null)}
                className="px-5 py-2.5 bg-[#f6f0e8] text-[#17060a] text-[11px] font-mono tracking-[0.18em] uppercase cursor-pointer"
              >
                Close Guide
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
