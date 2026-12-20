import React, { useMemo, useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { MEDIA_APPEARANCES, MediaAppearance } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

const MEDIA_FILTERS = ["ALL", "PRESS", "CONVERSATIONS", "SCREENINGS", "MENTIONS"] as const;

export const MediaPage: React.FC = () => {
  const [selectedKind, setSelectedKind] = useState<string>("ALL");
  const [activePress, setActivePress] = useState<MediaAppearance | null>(null);

  const items = useMemo(() => {
    if (selectedKind === "ALL") return MEDIA_APPEARANCES;
    return MEDIA_APPEARANCES.filter((item) => item.kind === selectedKind);
  }, [selectedKind]);

  return (
    <div className="relative z-10 text-[#f6f0e8]">
      <EditorialPageHero
        eyebrow="§ — MEDIA · THE PRESS ROOM"
        title="Media."
        italicSubtitle="In the press. On the record."
        description="A collection of features, appearances, conversations and mentions. The stories we have been part of and the conversations we continue to contribute to."
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#c6a36a] mr-2">
            FILED UNDER
          </span>
          {MEDIA_FILTERS.map((kind) => {
            const active = selectedKind === kind;
            return (
              <button
                key={kind}
                type="button"
                onClick={() => setSelectedKind(kind)}
                className={`px-3.5 py-2 text-[10px] font-mono tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#f6f0e8] text-[#17060a] border-[#f6f0e8]"
                    : "bg-transparent text-[#f6f0e8]/85 border-[#c6a36a]/35 hover:border-[#f3d399]"
                }`}
              >
                {kind}
              </button>
            );
          })}
        </div>
      </EditorialPageHero>

      <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {items.map((item) => (
            <article
              key={item.id}
              onClick={() => setActivePress(item)}
              className="group cursor-pointer border border-[#c6a36a]/30 bg-[#14070a]/80 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#16080b]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[#f3d399]">
                  <span>{item.publication}</span>
                  <span>{item.date}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#c6a36a] mb-2">
                    {item.code} · {item.kind} · {item.cityName.toUpperCase()}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#f6f0e8] group-hover:text-[#f3d399] transition-colors leading-snug mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#cfc6ba] font-light leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#f3d399] pt-2">
                  READ FEATURE NOTE →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#1b1410]/80 border-t border-[#c6a36a]/20 py-14 md:py-18">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-4">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#c6a36a]">
            PRESS ENQUIRIES &amp; SCREENINGS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#f6f0e8]">
            For editorial interviews, film stills &amp; private screenings.
          </h2>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigateTo("/contact")}
              className="px-7 py-3.5 border border-[#c6a36a]/45 text-[11px] font-mono tracking-[0.22em] uppercase text-[#f6f0e8] hover:bg-[#c6a36a] hover:text-[#160609] transition-colors cursor-pointer"
            >
              CONTACT THE PRESS DESK ↗
            </button>
          </div>
        </div>
      </section>

      {activePress && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
          onClick={() => setActivePress(null)}
        >
          <div
            className="modal-panel-enter relative w-full max-w-2xl bg-[#14080b]/95 border border-[#c6a36a]/35 p-6 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePress(null)}
              className="absolute top-4 right-4 text-zinc-400 hover:text-white text-2xl p-2 cursor-pointer"
              aria-label="Close press detail"
            >
              ✕
            </button>
            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#c6a36a] mb-2">
              {activePress.publication} · {activePress.date}
            </p>
            <h3 className="font-serif text-3xl text-[#f6f0e8] mb-5">{activePress.title}</h3>
            <blockquote className="font-serif italic text-lg text-[#f3d399] border-l-2 border-[#c6a36a] pl-4 py-1 mb-5">
              “{activePress.excerpt}”
            </blockquote>
            <p className="text-sm sm:text-base text-[#d2c9be] font-light leading-relaxed mb-7">
              {activePress.summary}
            </p>
            <button
              type="button"
              onClick={() => setActivePress(null)}
              className="px-5 py-2.5 bg-[#f6f0e8] text-[#17060a] text-[11px] font-mono tracking-[0.18em] uppercase cursor-pointer"
            >
              Close Record
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
