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
    <div className="relative z-10 text-[#ebe9ce]">
      <EditorialPageHero
        eyebrow="§ — MEDIA · THE PRESS ROOM"
        title="Media."
        italicSubtitle="In the press. On the record."
        description="A collection of features, appearances, conversations and mentions. The stories we have been part of and the conversations we continue to contribute to."
      >
        <div className="flex flex-wrap items-center gap-2">
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mr-2">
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
                    ? "bg-[#ebe9ce] text-[#3B0A10] border-[#ebe9ce]"
                    : "bg-transparent text-[#ebe9ce]/85 border-[#ebe9ce]/35 hover:border-[#ebe9ce]"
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
              className="group cursor-pointer border border-[#ebe9ce]/30 bg-[#3B0A10]/80 overflow-hidden flex flex-col"
            >
              <div className="relative aspect-[16/9] overflow-hidden bg-[#3B0A10]">
                <img
                  src={item.image}
                  alt={item.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute bottom-3 left-4 right-4 flex items-center justify-between text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce] [text-shadow:0_2px_10px_rgba(0,0,0,0.8)]">
                  <span>{item.publication}</span>
                  <span>{item.date}</span>
                </div>
              </div>

              <div className="p-6 sm:p-8 space-y-3 flex-1 flex flex-col justify-between">
                <div>
                  <p className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mb-2">
                    {item.code} · {item.kind} · {item.cityName.toUpperCase()}
                  </p>
                  <h2 className="font-serif text-2xl sm:text-3xl text-[#ebe9ce] group-hover:opacity-80 transition-opacity leading-snug mb-3">
                    {item.title}
                  </h2>
                  <p className="text-sm text-[#ebe9ce]/80 font-light leading-relaxed">
                    {item.summary}
                  </p>
                </div>

                <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] pt-2">
                  READ FEATURE NOTE →
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="bg-[#3B0A10]/80 border-t border-[#ebe9ce]/20 py-14 md:py-18">
        <div className="max-w-3xl mx-auto px-6 text-center space-y-4">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80">
            PRESS ENQUIRIES &amp; SCREENINGS
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#ebe9ce]">
            For editorial interviews, film stills &amp; private screenings.
          </h2>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => navigateTo("/contact")}
              className="px-7 py-3.5 border border-[#ebe9ce]/45 text-[11px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:bg-[#ebe9ce] hover:text-[#3B0A10] transition-colors cursor-pointer"
            >
              CONTACT THE PRESS DESK ↗
            </button>
          </div>
        </div>
      </section>

      {activePress && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#3B0A10]/85 backdrop-blur-md"
          onClick={() => setActivePress(null)}
        >
          <div
            className="modal-panel-enter relative w-full max-w-2xl bg-[#3B0A10]/95 border border-[#ebe9ce]/35 p-6 sm:p-9 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActivePress(null)}
              className="absolute top-4 right-4 text-[#ebe9ce]/70 hover:text-[#ebe9ce] text-2xl p-2 cursor-pointer"
              aria-label="Close press detail"
            >
              ✕
            </button>
            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]/80 mb-2">
              {activePress.publication} · {activePress.date}
            </p>
            <h3 className="font-serif text-3xl text-[#ebe9ce] mb-5">{activePress.title}</h3>
            <blockquote className="font-serif italic text-lg text-[#ebe9ce] border-l-2 border-[#ebe9ce] pl-4 py-1 mb-5">
              “{activePress.excerpt}”
            </blockquote>
            <p className="text-sm sm:text-base text-[#ebe9ce]/85 font-light leading-relaxed mb-7">
              {activePress.summary}
            </p>
            <button
              type="button"
              onClick={() => setActivePress(null)}
              className="px-5 py-2.5 bg-[#ebe9ce] text-[#3B0A10] text-[11px] font-mono tracking-[0.18em] uppercase cursor-pointer"
            >
              Close Record
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
