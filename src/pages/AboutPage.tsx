import React from "react";
import { CITIES } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

const METHOD_RULES = [
  {
    code: "RULE I",
    title: "On location.",
    description:
      "Filmed in the founder's own city, within the atelier or boutique where the work is made.",
  },
  {
    code: "RULE II",
    title: "In conversation.",
    description:
      "Every founder is met in person, and the story is told in their own words, from where it began to where it is going.",
  },
  {
    code: "RULE III",
    title: "Brevity, by design.",
    description:
      "A life's work, distilled into minutes. A short film, never a documentary.",
  },
];

export const AboutPage: React.FC = () => {
  return (
    <div className="relative z-10 text-[#f6f0e8]">
      {/* § I — ABOUT US */}
      <section
        className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[#c6a36a]/20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(198,163,106,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(198,163,106,0.05) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden border border-[#c6a36a]/30 bg-[#140709]/80 shadow-2xl">
              <img
                src="/images/founder.png"
                alt="Shalika Sharma — Founder of The Fashion Library"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-transparent to-transparent" />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-[0.22em] uppercase text-[#e6d5b8]">
                <span>PORTRAIT · SHALIKA ON LOCATION</span>
                <span>VOL. I</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#c6a36a] mb-4">
              § I — ABOUT US · A POINT OF VIEW, BEYOND THE WARDROBE
            </p>
            <h1 className="font-serif italic text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight text-[#f6f0e8] mb-8">
              I was looking for something. I didn&apos;t know what. Then the cities started answering.
            </h1>

            <div className="space-y-5 text-base leading-relaxed text-[#d9d1c6] font-light max-w-2xl">
              <p>
                An independent perspective on fashion and its many intersections. We look beyond the
                garment to discover the people, ideas, cultures and stories that give it meaning.
              </p>
              <p>
                The Fashion Library is a global index of voices and places at the confluence of
                luxury, fashion, craft and culture. Kept by Shalika Sharma—luxury brand advisor across
                London, Dubai and India and alumna of the London College of Fashion—every founder
                interview is filmed as an on-location Founder Film alongside our City Notes Visual
                Essays and Micro Fashion Films.
              </p>
              <p className="pt-2 font-serif italic text-xl text-[#f3d399]">— Shalika</p>
            </div>
          </div>
        </div>
      </section>

      {/* § II — THE METHOD */}
      <section className="bg-[#1b1410]/75 backdrop-blur-sm py-16 md:py-24 border-b border-[#c6a36a]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#c6a36a] mb-4">
            § II — THE METHOD
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#f6f0e8] mb-12">
            Three principles, kept for every film.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {METHOD_RULES.map((rule) => (
              <article
                key={rule.code}
                className="border border-[#c6a36a]/30 bg-[#2a0b10]/70 p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#c6a36a]/65"
              >
                <div>
                  <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#c6a36a] mb-5">
                    {rule.code}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#f6f0e8] mb-4">
                    {rule.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#d2c9be] font-light">
                    {rule.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* § III — THE CITIES, THUS FAR */}
      <section className="py-16 md:py-24">
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#c6a36a] mb-4">
              § III — THE CITIES, THUS FAR
            </p>
            <div className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.2] text-[#f6f0e8]">
              {CITIES.map((city, idx) => (
                <React.Fragment key={city.slug}>
                  <button
                    type="button"
                    onClick={() => navigateTo(`/cities/${city.slug}`)}
                    className="hover:text-[#f3d399] transition-colors cursor-pointer text-left"
                  >
                    {city.name}
                  </button>
                  <span>{idx < CITIES.length - 1 ? ". " : "."}</span>
                </React.Fragment>
              ))}
            </div>
          </div>

          <div className="lg:col-span-5 flex flex-wrap gap-3 lg:justify-end">
            <button
              type="button"
              onClick={() => navigateTo("/founder-films")}
              className="px-6 py-3.5 border border-[#c6a36a]/45 text-[11px] font-mono tracking-[0.2em] uppercase text-[#f6f0e8] hover:border-[#f3d399] hover:text-[#f3d399] transition-colors cursor-pointer"
            >
              THE FOUNDER FILMS →
            </button>
            <button
              type="button"
              onClick={() => navigateTo("/contact")}
              className="px-6 py-3.5 border border-[#c6a36a]/45 bg-[#c6a36a]/15 text-[11px] font-mono tracking-[0.2em] uppercase text-[#f3d399] hover:bg-[#c6a36a] hover:text-[#17060a] transition-colors cursor-pointer"
            >
              COMPOSE YOUR ENQUIRY ↗
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
