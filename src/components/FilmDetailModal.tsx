import React from "react";
import { CITIES, FounderFilmEntry } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

interface FilmDetailModalProps {
  film: FounderFilmEntry | null;
  onClose: () => void;
}

export const FilmDetailModal: React.FC<FilmDetailModalProps> = ({ film, onClose }) => {
  if (!film) return null;
  const hasCityPage = CITIES.some((city) => city.slug === film.citySlug);

  return (
    <div
      className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="modal-panel-enter relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#12090b]/95 border border-[#c6a36a]/30 rounded-lg p-6 md:p-10 shadow-2xl text-left text-[#f6f0e8]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 text-2xl leading-none transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="overflow-hidden rounded-md border border-[#c6a36a]/20 aspect-[3/4] bg-[#16080b]">
            <img
              src={film.image}
              alt={film.title}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] text-[#c6a36a] uppercase mb-2 font-mono">
                <span>{film.code}</span>
                <span>·</span>
                {hasCityPage ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigateTo(`/cities/${film.citySlug}`);
                    }}
                    className="hover:underline cursor-pointer text-[#c6a36a]"
                  >
                    {film.cityName}
                  </button>
                ) : (
                  <span>{film.cityName}</span>
                )}
                <span>·</span>
                <span>{film.runtime}</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-serif text-white tracking-tight leading-tight mb-2">
                {film.title}
              </h3>

              <p className="text-xs font-medium text-[#f3d399] tracking-[0.16em] uppercase mb-4">
                {film.founder} — {film.role}
              </p>

              <p className="text-neutral-300 text-base leading-relaxed mb-4">
                {film.summary}
              </p>

              <p className="text-sm italic text-neutral-300 border-l-2 border-[#c6a36a] pl-4 py-1 font-serif">
                “{film.quote}”
              </p>
            </div>

            <div className="pt-5 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {film.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] tracking-wider uppercase px-2.5 py-1 bg-white/5 border border-white/10 rounded text-neutral-300"
                  >
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex items-center gap-3">
                {hasCityPage ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigateTo(`/cities/${film.citySlug}`);
                    }}
                    className="px-4 py-2.5 border border-[#c6a36a]/50 text-[#f3d399] hover:bg-[#c6a36a]/15 text-[11px] font-medium uppercase tracking-[0.16em] rounded transition-colors cursor-pointer"
                  >
                    Explore {film.cityName} →
                  </button>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigateTo("/founder-films");
                    }}
                    className="px-4 py-2.5 border border-[#c6a36a]/50 text-[#f3d399] hover:bg-[#c6a36a]/15 text-[11px] font-medium uppercase tracking-[0.16em] rounded transition-colors cursor-pointer"
                  >
                    Founder Films →
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 bg-[#f6f0e8] text-[#14070a] hover:bg-white text-[11px] font-medium uppercase tracking-[0.16em] rounded transition-colors cursor-pointer"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
