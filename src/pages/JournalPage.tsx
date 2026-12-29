import React, { useMemo, useState } from "react";
import { EditorialPageHero } from "../components/EditorialPageLayout";
import { JOURNAL_POSTS, JournalEntry } from "../data/archiveData";
import { navigateTo } from "../utils/navigation";

const SUBJECT_FILTERS = [
  "ALL",
  "ESSAYS",
  "NOTES FROM THE ROAD",
  "THE UNPLANNED ADVISOR",
  "CRAFT",
  "CONVERSATIONS",
] as const;

export const JournalPage: React.FC = () => {
  const [selectedSubject, setSelectedSubject] = useState<string>("ALL");
  const [activeArticle, setActiveArticle] = useState<JournalEntry | null>(null);
  const [subscriberEmail, setSubscriberEmail] = useState("");
  const [subscribed, setSubscribed] = useState(false);

  const featuredEntry = useMemo(
    () => JOURNAL_POSTS.find((entry) => entry.featured) || JOURNAL_POSTS[0],
    []
  );

  const filteredEntries = useMemo(() => {
    const rest = JOURNAL_POSTS.filter((entry) => entry.id !== featuredEntry.id);
    if (selectedSubject === "ALL") return rest;
    return JOURNAL_POSTS.filter((entry) => entry.category === selectedSubject);
  }, [selectedSubject, featuredEntry]);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!subscriberEmail.trim()) return;
    setSubscribed(true);
    setSubscriberEmail("");
  };

  return (
    <div className="relative z-10 text-[#ebe9ce]">
      <EditorialPageHero
        eyebrow="§ — THE JOURNAL"
        title="The Journal."
        italicSubtitle="Notes on fashion and everything around it."
        description="Essays, observations and considered perspectives on fashion, culture, design and the ideas that deserve a closer look."
      >
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="text-[10px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce]/80 mr-2">
            BY SUBJECT
          </span>
          {SUBJECT_FILTERS.map((subject) => {
            const active = selectedSubject === subject;
            return (
              <button
                key={subject}
                type="button"
                onClick={() => setSelectedSubject(subject)}
                className={`px-3.5 py-2 text-[10px] font-mono tracking-[0.18em] uppercase border transition-colors cursor-pointer ${
                  active
                    ? "bg-[#ebe9ce] text-[#3B0A10] border-[#ebe9ce]"
                    : "bg-transparent text-[#ebe9ce]/85 border-[#ebe9ce]/35 hover:border-[#ebe9ce]"
                }`}
              >
                {subject}
              </button>
            );
          })}
        </div>
      </EditorialPageHero>

      {/* Featured Essay */}
      {selectedSubject === "ALL" && featuredEntry && (
        <section className="max-w-7xl mx-auto px-6 md:px-12 py-14 md:py-18">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            <button
              type="button"
              onClick={() => setActiveArticle(featuredEntry)}
              className="lg:col-span-6 group relative aspect-[4/3] overflow-hidden border border-[#ebe9ce]/30 bg-[#3B0A10] cursor-pointer text-left"
            >
              <img
                src={featuredEntry.image}
                alt={featuredEntry.title}
                className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              />
            </button>

            <div className="lg:col-span-6 space-y-5">
              <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]/80">
                THE FEATURED ESSAY · {featuredEntry.monthYear} · {featuredEntry.readingTime}
              </p>

              <h2 className="font-serif text-3xl sm:text-4xl md:text-5xl leading-[1.06] text-[#ebe9ce]">
                {featuredEntry.title}
              </h2>

              <p className="text-base leading-relaxed text-[#ebe9ce]/85 font-light max-w-xl">
                {featuredEntry.excerpt}
              </p>

              <button
                type="button"
                onClick={() => setActiveArticle(featuredEntry)}
                className="inline-flex items-center gap-2 text-[11px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:opacity-75 transition-opacity cursor-pointer pt-1"
              >
                READ THE ESSAY →
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Recent Entries */}
      <section className="bg-[#3B0A10]/75 backdrop-blur-sm py-16 md:py-22 border-y border-[#ebe9ce]/20">
        <div className="max-w-7xl mx-auto px-6 md:px-12">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-3">
            RECENT ENTRIES
          </p>
          <h2 className="font-serif text-3xl sm:text-4xl text-[#ebe9ce] mb-10">
            Lately, in the Journal.
          </h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7">
            {filteredEntries.map((entry) => (
              <article
                key={entry.id}
                onClick={() => setActiveArticle(entry)}
                className="group cursor-pointer flex flex-col"
              >
                <div className="relative aspect-[4/3] overflow-hidden border border-[#ebe9ce]/25 bg-[#3B0A10] mb-4">
                  <img
                    src={entry.image}
                    alt={entry.title}
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                  />
                </div>
                <p className="text-[10px] font-mono tracking-[0.2em] uppercase text-[#ebe9ce]/80 mb-2">
                  {entry.category} · {entry.readingTime}
                </p>
                <h3 className="font-serif text-2xl leading-snug text-[#ebe9ce] group-hover:opacity-80 transition-opacity mb-2">
                  {entry.title}
                </h3>
                <p className="text-sm text-[#ebe9ce]/80 font-light leading-relaxed">
                  {entry.excerpt}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* THE LETTER */}
      <section className="py-16 md:py-24">
        <div className="max-w-2xl mx-auto px-6 text-center">
          <p className="text-[10px] font-mono tracking-[0.26em] uppercase text-[#ebe9ce]/80 mb-3">
            THE LETTER
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#ebe9ce] mb-4">
            The Journal, delivered.
          </h2>
          <p className="text-sm sm:text-base text-[#ebe9ce]/80 font-light mb-8">
            New essays and films, sent by letter. Never more than they deserve.
          </p>

          {subscribed ? (
            <p className="py-4 px-6 border border-[#ebe9ce]/45 bg-[#3B0A10]/75 text-sm text-[#ebe9ce] font-serif italic">
              You are on the list. The next dispatch will arrive by letter.
            </p>
          ) : (
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row items-stretch max-w-lg mx-auto gap-3"
            >
              <input
                type="email"
                required
                value={subscriberEmail}
                onChange={(e) => setSubscriberEmail(e.target.value)}
                placeholder="Your email"
                className="flex-1 px-4 py-3 bg-[#3B0A10]/80 border border-[#ebe9ce]/35 text-sm text-[#ebe9ce] placeholder:text-[#ebe9ce]/35 focus:outline-none focus:border-[#ebe9ce]"
              />
              <button
                type="submit"
                className="px-6 py-3 bg-[#ebe9ce] text-[#3B0A10] hover:opacity-90 text-[11px] font-mono font-medium tracking-[0.2em] uppercase transition-opacity cursor-pointer"
              >
                SUBSCRIBE ↗
              </button>
            </form>
          )}
        </div>
      </section>

      {/* Article Reader Modal */}
      {activeArticle && (
        <div
          className="modal-backdrop-enter fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-[#3B0A10]/85 backdrop-blur-md"
          onClick={() => setActiveArticle(null)}
        >
          <article
            className="modal-panel-enter relative w-full max-w-3xl max-h-[88vh] overflow-y-auto bg-[#3B0A10]/95 border border-[#ebe9ce]/35 p-6 sm:p-10 shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setActiveArticle(null)}
              className="absolute top-5 right-5 text-[#ebe9ce]/70 hover:text-[#ebe9ce] text-2xl leading-none p-2 cursor-pointer"
              aria-label="Close essay"
            >
              ✕
            </button>

            <p className="text-[10px] font-mono tracking-[0.24em] uppercase text-[#ebe9ce]/80 mb-3">
              {activeArticle.category} · {activeArticle.monthYear} · {activeArticle.readingTime}
            </p>
            <h2 className="font-serif text-3xl sm:text-4xl text-[#ebe9ce] leading-tight mb-6">
              {activeArticle.title}
            </h2>

            <div className="aspect-[16/9] overflow-hidden border border-[#ebe9ce]/25 mb-6">
              <img
                src={activeArticle.image}
                alt={activeArticle.title}
                className="w-full h-full object-cover"
              />
            </div>

            <blockquote className="font-serif italic text-xl text-[#ebe9ce] border-l-2 border-[#ebe9ce] pl-4 py-1 mb-6">
              “{activeArticle.leadQuote}”
            </blockquote>

            <div className="space-y-4 text-base leading-relaxed text-[#ebe9ce]/85 font-light">
              {activeArticle.body.map((paragraph, i) => (
                <p key={i}>{paragraph}</p>
              ))}
            </div>

            <div className="mt-8 pt-6 border-t border-[#ebe9ce]/20 flex flex-wrap justify-between items-center gap-4">
              {activeArticle.citySlug ? (
                <button
                  type="button"
                  onClick={() => {
                    const slug = activeArticle.citySlug!;
                    setActiveArticle(null);
                    navigateTo(`/cities/${slug}`);
                  }}
                  className="text-[11px] font-mono tracking-[0.18em] uppercase text-[#ebe9ce] hover:underline cursor-pointer"
                >
                  Open {activeArticle.citySlug} City Notes →
                </button>
              ) : (
                <span />
              )}

              <button
                type="button"
                onClick={() => setActiveArticle(null)}
                className="px-5 py-2.5 bg-[#ebe9ce] text-[#3B0A10] text-[11px] font-mono tracking-[0.18em] uppercase cursor-pointer"
              >
                Close Reader
              </button>
            </div>
          </article>
        </div>
      )}
    </div>
  );
};
