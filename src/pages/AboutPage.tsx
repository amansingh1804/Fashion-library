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
    <div className="relative z-10 text-[#ebe9ce]">
      {/* § I — ABOUT US */}
      <section
        className="pt-32 pb-16 md:pt-40 md:pb-24 border-b border-[#ebe9ce]/20"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(235,233,206,0.06) 1px, transparent 1px), linear-gradient(to bottom, rgba(235,233,206,0.05) 1px, transparent 1px)",
          backgroundSize: "120px 120px",
        }}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
          <div className="lg:col-span-5">
            <div className="relative aspect-[4/5] overflow-hidden border border-[#ebe9ce]/30 bg-[#3B0A10]/80 shadow-2xl">
              <img
                src="/images/founder.png"
                alt="Shalika Sharma — Founder of The Fashion Library"
                className="w-full h-full object-cover object-top"
              />
              <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/90 [text-shadow:0_2px_10px_rgba(0,0,0,0.75)]">
                <span>PORTRAIT · SHALIKA ON LOCATION</span>
                <span>VOL. I</span>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/85 mb-4">
              § I — ABOUT US · A POINT OF VIEW, BEYOND THE WARDROBE
            </p>
            <h1 className="font-serif italic text-4xl sm:text-5xl md:text-6xl leading-[1.03] tracking-tight text-[#ebe9ce] mb-8">
              I was looking for something. I didn&apos;t know what. Then the cities started answering.
            </h1>

            <div className="space-y-5 text-base leading-relaxed text-[#ebe9ce]/85 font-light max-w-2xl">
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
              <p className="pt-2 font-amsterdam text-3xl sm:text-4xl text-[#ebe9ce]">— Shalika</p>
            </div>
          </div>
        </div>
      </section>

      {/* § II — THE METHOD */}
      <section className="bg-[#3B0A10]/75 backdrop-blur-sm py-16 md:py-24 border-b border-[#ebe9ce]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/85 mb-4">
            § II — THE METHOD
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl text-[#ebe9ce] mb-12">
            Three principles, kept for every film.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {METHOD_RULES.map((rule) => (
              <article
                key={rule.code}
                className="border border-[#ebe9ce]/30 bg-[#3B0A10]/80 p-7 sm:p-8 flex flex-col justify-between transition-colors hover:border-[#ebe9ce]/65"
              >
                <div>
                  <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]/80 mb-5">
                    {rule.code}
                  </p>
                  <h3 className="font-serif text-2xl sm:text-3xl text-[#ebe9ce] mb-4">
                    {rule.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-[#ebe9ce]/80 font-light">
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
            <p className="text-[11px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/85 mb-4">
              § III — THE CITIES, THUS FAR
            </p>
            <div className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.2] text-[#ebe9ce]">
              {CITIES.map((city, idx) => (
                <React.Fragment key={city.slug}>
                  <button
                    type="button"
                    onClick={() => navigateTo(`/cities/${city.slug}`)}
                    className="hover:opacity-75 transition-opacity cursor-pointer text-left"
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
              className="px-6 py-3.5 border border-[#ebe9ce]/45 text-[11px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce] hover:border-[#ebe9ce] hover:bg-[#ebe9ce]/10 transition-colors cursor-pointer"
            >
              THE FOUNDER FILMS →
            </button>
            <button
              type="button"
              onClick={() => navigateTo("/contact")}
              className="px-6 py-3.5 border border-[#ebe9ce]/45 bg-[#ebe9ce]/15 text-[11px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce] hover:bg-[#ebe9ce] hover:text-[#3B0A10] transition-colors cursor-pointer"
            >
              COMPOSE YOUR ENQUIRY ↗
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
