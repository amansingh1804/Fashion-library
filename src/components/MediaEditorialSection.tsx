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
          <p className="eyebrow">02 / VISUAL ARCHIVE: LIGHT &amp; SHADOW</p>
          <span className="media-editorial-year">EST. 2019 · ARCHIVE ISSUE</span>
        </div>

        {/* Top Header Row: Headline on Left, Editorial Note on Right */}
        <div className="media-editorial-header reveal">
          <div className="media-editorial-title-col">
            <h2 className="media-editorial-headline">
              CRAFTED FOR THE
              <br />
              ONES WHO LIVE <em>BETWEEN</em>
              <br />
              LIGHT <em>&amp; SHADOW</em>
            </h2>
          </div>
          <div className="media-editorial-note-col">
            <p className="media-editorial-intro">
              Each piece blends archival memory with architectural cutting. Material is forged,
              founders documented, and details awaken when direct light strikes raw textile.
            </p>
          </div>
        </div>

        {/* Dynamic Asymmetric Grid */}
        <div className="media-editorial-grid">
          {/* Left Column: Full-Height Dramatic Vertical Portrait */}
          <div className="media-col-left">
            <div
              className="media-card media-card-hero reveal cursor-pointer group"
              onClick={() => navigateTo("/founder-films")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigateTo("/founder-films")}
            >
              <div className="media-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1509631179647-0177331693ae?auto=format&fit=crop&w=1200&q=85"
                  alt="Sculptural couture gown captured between light and shadow"
                  loading="lazy"
                />
              </div>
              <div className="media-card-badge">PLATE No. 01 / FOUNDER FILMS →</div>
            </div>
          </div>

          {/* Middle Column: Top Text Block + Square Atmospheric Portrait */}
          <div className="media-col-mid">
            <div className="media-text-card reveal">
              <span className="media-kicker">ATELIER CRAFT</span>
              <h3 className="media-caption-title">HAND-FORGED SILHOUETTES</h3>
              <p className="media-caption-desc">
                Each piece is shaped individually by hand, preserving historic tactile codes rather
                than uniform mass-production.
              </p>
            </div>

            <div
              className="media-card media-card-mid-img reveal cursor-pointer group"
              onClick={() => navigateTo("/craft")}
              role="link"
              tabIndex={0}
              onKeyDown={(e) => e.key === "Enter" && navigateTo("/craft")}
            >
              <div className="media-img-wrap">
                <img
                  src="https://images.unsplash.com/photo-1539109136881-3be0616acf4b?auto=format&fit=crop&w=900&q=85"
                  alt="Draped violet and dark silhouettes in dramatic spotlight"
                  loading="lazy"
                />
              </div>
              <div className="media-card-badge">PLATE No. 02 / CRAFT →</div>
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
                  alt="Bold fashion silhouettes illuminated in architectural space"
                  loading="lazy"
                />
              </div>
              <div className="media-card-badge">PLATE No. 03 / THE JOURNAL →</div>
            </div>

            <div className="media-right-captions reveal">
              <div className="media-caption-block text-right">
                <span className="media-kicker">PHILOSOPHY</span>
                <h3 className="media-caption-title">TIMELESS DARK AESTHETIC</h3>
                <p className="media-caption-desc">
                  Art that transcends seasonal churn—deep monochrome palettes, structural resonance,
                  and uncompromised permanence.
                </p>
              </div>

              <div className="media-caption-block text-left">
                <span className="media-kicker">PROVENANCE</span>
                <h3 className="media-caption-title">CURATED MATERIALS</h3>
                <p className="media-caption-desc">
                  Raw silk, metallic weaves, and organic dyes sourced directly from master ateliers
                  across the library’s global chapters.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
