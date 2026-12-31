import React from "react";
import { navigateTo } from "../utils/navigation";

export interface MediaEditorialSectionProps {
  id?: string;
  className?: string;
}

export default function MediaEditorialSection({
  id = "editorial-media",
  className = "",
}: MediaEditorialSectionProps) {
  return (
    <section id={id} className={`media-editorial-section ${className}`}>
      {/* Ambient background glow matching hero & founder films */}
      <div className="media-editorial-glow" aria-hidden="true" />

      <div className="media-editorial-container">
        {/* Section Index / Eyebrow */}
        <div className="media-editorial-topline">
          <p className="eyebrow">02 / THE JOURNAL</p>
          <span className="media-editorial-year hidden sm:inline">EST. 2018 · JOURNAL ISSUE</span>
        </div>

        {/* Top Header Row: Headline on Left, Editorial Note on Right */}
        <div className="media-editorial-header reveal">
          <div className="media-editorial-title-col">
            <h2 className="media-editorial-headline">
              <span className="sm:whitespace-nowrap">Notes on <em>Fashion</em></span>
              <br />
              <span className="sm:whitespace-nowrap">and <em>Everything</em> around it</span>
            </h2>
          </div>
          <div className="media-editorial-note-col">
            <a
              href="#/journal"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/journal");
              }}
              className="group relative inline-flex items-center gap-2 self-start md:self-end text-[11px] font-mono tracking-[0.22em] uppercase text-[#ebe9ce] hover:text-[#ebe9ce]/80 transition-colors duration-300 cursor-pointer pb-1"
            >
              <span>Read More</span>
              <span className="inline-block transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                →
              </span>
              <span className="pointer-events-none absolute left-0 bottom-0 h-px w-0 bg-[#ebe9ce] transition-all duration-300 ease-out group-hover:w-full" />
            </a>
            <p className="media-editorial-intro">
              Essays, observations and considered perspectives on fashion, culture, design and the
              ideas that deserve a closer look.
            </p>
          </div>
        </div>

        {/* Dynamic Asymmetric Grid */}
        <div className="media-editorial-grid">
          {/* Left Column: Full-Height Dramatic Vertical Portrait */}
          <div className="media-col-left">
            <div
              className="media-card media-card-hero reveal cursor-pointer group"
              onClick={() => navigateTo("/journal")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigateTo("/journal")}
            >
              <div className="media-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85"
                  alt="Featured essay from The Journal"
                  loading="lazy"
                />
              </div>
              <div className="media-card-badge">FEATURED ESSAY · READ ARTICLE →</div>
            </div>
          </div>

          {/* Middle Column: Top Text Block + Square Atmospheric Portrait */}
          <div className="media-col-mid">
            <div
              className="media-text-card reveal cursor-pointer"
              onClick={() => navigateTo("/journal")}
            >
              <span className="media-kicker">ESSAYS · 6 MIN READ</span>
              <h3 className="media-caption-title">THE ATELIER DOOR MATTERS MOST</h3>
              <p className="media-caption-desc">
                What the films leave unsaid: why chalk dust, workshop light, and daily craft reveal
                more than any seasonal lookbook.
              </p>
            </div>

            <div
              className="media-card media-card-mid-img reveal cursor-pointer group"
              onClick={() => navigateTo("/journal")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigateTo("/journal")}
            >
              <div className="media-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85"
                  alt="Notes from the Road dispatch"
                  loading="lazy"
                />
              </div>
              <div className="media-card-badge">NOTES FROM THE ROAD · 4 MIN →</div>
            </div>
          </div>

          {/* Right Column: Wide Cinematic Top Photo + Staggered Captions */}
          <div className="media-col-right">
            <div
              className="media-card media-card-wide reveal cursor-pointer group"
              onClick={() => navigateTo("/journal")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigateTo("/journal")}
            >
              <div className="media-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?auto=format&fit=crop&w=1400&q=85"
                  alt="The Unplanned Advisor journal column"
                  loading="lazy"
                />
              </div>
              <div className="media-card-badge">CONVERSATIONS &amp; CRAFT · 5 MIN →</div>
            </div>

            <div className="media-right-captions reveal">
              <div
                className="media-caption-block text-right cursor-pointer"
                onClick={() => navigateTo("/journal")}
              >
                <span className="media-kicker">NOTES FROM THE ROAD</span>
                <h3 className="media-caption-title">MORNING LIGHT ON LOCATION</h3>
                <p className="media-caption-desc">
                  Field dispatches recorded across nine cities—from silk merchants before sunrise to
                  quiet sandstone arcades at dusk.
                </p>
              </div>

              <div
                className="media-caption-block text-left cursor-pointer"
                onClick={() => navigateTo("/journal")}
              >
                <span className="media-kicker">THE UNPLANNED ADVISOR</span>
                <h3 className="media-caption-title">STAYING SMALL BY DESIGN</h3>
                <p className="media-caption-desc">
                  What independent founders ask once the microphone is packed away—on patience,
                  craft longevity, and editing ruthlessly.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
