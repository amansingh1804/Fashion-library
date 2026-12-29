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
      className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#3B0A10]/85 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="modal-panel-enter relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#3B0A10]/95 border border-[#ebe9ce]/30 rounded-lg p-6 md:p-10 shadow-2xl text-left text-[#ebe9ce]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-5 right-5 text-[#ebe9ce]/70 hover:text-[#ebe9ce] p-2 text-2xl leading-none transition-colors cursor-pointer"
          aria-label="Close dialog"
        >
          ✕
        </button>

        <div className="grid md:grid-cols-2 gap-8 items-center">
          <div className="overflow-hidden rounded-md border border-[#ebe9ce]/20 aspect-[3/4] bg-[#3B0A10]">
            <img
              src={film.image}
              alt={film.title}
              className="w-full h-full object-cover object-top"
            />
          </div>

          <div className="flex flex-col justify-between space-y-6">
            <div>
              <div className="flex flex-wrap items-center gap-3 text-xs tracking-[0.2em] text-[#ebe9ce]/80 uppercase mb-2 font-mono">
                <span>{film.code}</span>
                <span>·</span>
                {hasCityPage ? (
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigateTo(`/cities/${film.citySlug}`);
                    }}
                    className="hover:underline cursor-pointer text-[#ebe9ce]"
                  >
                    {film.cityName}
                  </button>
                ) : (
                  <span>{film.cityName}</span>
                )}
                <span>·</span>
                <span>{film.runtime}</span>
              </div>

              <h3 className="text-3xl md:text-4xl font-serif text-[#ebe9ce] tracking-tight leading-tight mb-2">
                {film.title}
              </h3>

              <p className="text-xs font-medium text-[#ebe9ce]/85 tracking-[0.16em] uppercase mb-4">
                {film.founder} — {film.role}
              </p>

              <p className="text-[#ebe9ce]/85 text-base leading-relaxed mb-4">
                {film.summary}
              </p>

              <p className="text-sm italic text-[#ebe9ce]/85 border-l-2 border-[#ebe9ce] pl-4 py-1 font-serif">
                “{film.quote}”
              </p>
            </div>

            <div className="pt-5 border-t border-[#ebe9ce]/15 flex flex-wrap items-center justify-between gap-4">
              <div className="flex flex-wrap gap-2">
                {film.tags.map((tag) => (
                  <span
                    key={tag}
                    className="text-[10px] tracking-wider uppercase px-2.5 py-1 bg-[#ebe9ce]/10 border border-[#ebe9ce]/15 rounded text-[#ebe9ce]/85"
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
                    className="px-4 py-2.5 border border-[#ebe9ce]/50 text-[#ebe9ce] hover:bg-[#ebe9ce]/15 text-[11px] font-medium uppercase tracking-[0.16em] rounded transition-colors cursor-pointer"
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
                    className="px-4 py-2.5 border border-[#ebe9ce]/50 text-[#ebe9ce] hover:bg-[#ebe9ce]/15 text-[11px] font-medium uppercase tracking-[0.16em] rounded transition-colors cursor-pointer"
                  >
                    Founder Films →
                  </button>
                )}

                <button
                  type="button"
                  onClick={onClose}
                  className="px-4 py-2.5 bg-[#ebe9ce] text-[#3B0A10] hover:opacity-90 text-[11px] font-medium uppercase tracking-[0.16em] rounded transition-colors cursor-pointer"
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
