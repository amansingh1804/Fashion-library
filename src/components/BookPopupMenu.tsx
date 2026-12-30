import React, { useEffect } from "react";
import { navigateTo } from "../utils/navigation";

interface BookPopupMenuProps {
  open: boolean;
  onClose: () => void;
}

const CHAPTERS = [
  { num: "00", title: "Home / Entrance", href: "/", page: "Index" },
  { num: "01", title: "Founder Films", href: "/founder-films", page: "FF.01–06" },
  { num: "02", title: "Cities · Notes", href: "/cities/seoul", page: "CT.01–06" },
  { num: "03", title: "Brands A–Z", href: "/brands", page: "A–Z" },
  { num: "04", title: "Craft", href: "/craft", page: "Notes" },
  { num: "05", title: "People", href: "/people", page: "Portraits" },
  { num: "06", title: "Shopping Guides", href: "/shopping-guides", page: "SG.01–09" },
  { num: "07", title: "Journal", href: "/journal", page: "Essays" },
  { num: "08", title: "About Us", href: "/about", page: "§ I–III" },
  { num: "09", title: "Media", href: "/media", page: "Press" },
  { num: "10", title: "Social", href: "/social", page: "Micro Films" },
  { num: "11", title: "Contact", href: "/contact", page: "Enquiry" },
];

const SOCIALS = [
  { label: "Instagram", href: "https://instagram.com" },
  { label: "TikTok", href: "https://tiktok.com" },
  { label: "Spotify", href: "https://spotify.com" },
  { label: "YouTube", href: "https://youtube.com" },
  { label: "X (Twitter)", href: "https://x.com" },
];

export const BookPopupMenu: React.FC<BookPopupMenuProps> = ({ open, onClose }) => {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open, onClose]);

  return (
    <div
      className={`book-menu-overlay ${open ? "book-menu-open" : "book-menu-closed"}`}
      onClick={onClose}
      aria-hidden={!open}
      role="dialog"
      aria-modal="true"
      aria-label="Archive Navigation Book"
    >
      <div
        className="book-menu-stage"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Hardcover Binding Shell */}
        <div className="book-hardcover">
          {/* Crimson Ribbon Bookmark */}
          <div className="book-ribbon" aria-hidden="true">
            <span>VOL. VI</span>
          </div>

          {/* Left Page (Unfolds outward in 3D on desktop) */}
          <div className="book-page book-page-left">
            <div className="book-page-inner book-left-content">
              <div className="book-folio-top">
                <img
                  src="/brand-logo-official.png"
                  alt="FL — The Fashion Library estd 2026"
                  className="book-brand-logo"
                />
                <span className="book-edition-stamp">EST. 2018 · ARCHIVE EDITION</span>
              </div>

              <div
                className="book-plate-frame cursor-pointer"
                onClick={() => {
                  onClose();
                  navigateTo("/about");
                }}
              >
                <img
                  src="/images/founder.png"
                  alt="Shalika Sharma — The Fashion Library"
                  className="book-plate-img"
                />
                <div className="book-plate-caption">
                  <span>PLATE I</span>
                  <span>ABOUT SHALIKA SHARMA →</span>
                </div>
              </div>

              <blockquote className="book-epigraph">
                “Part cinema, part publishing house, part gathering place—preserving the voices shaping visual culture.”
              </blockquote>

              <div className="book-colophon-grid">
                <div>
                  <h4>Index of Places</h4>
                  <p>Seoul · Madrid · Milan · Paris · Hong Kong · Goa</p>
                </div>
                <div>
                  <h4>Correspondence</h4>
                  <button
                    type="button"
                    onClick={() => {
                      onClose();
                      navigateTo("/contact");
                    }}
                    className="text-left underline decoration-[#3B0A10]/50 hover:opacity-80 cursor-pointer"
                  >
                    contact@the-fashion-library.com
                  </button>
                </div>
              </div>

              <div className="book-page-number book-page-number-left">ii</div>
            </div>
          </div>

          {/* Center Bound Spine Crease */}
          <div className="book-spine" aria-hidden="true">
            <span className="book-spine-stitch" />
          </div>

          {/* Right Page (Table of Contents) */}
          <div className="book-page book-page-right">
            <div className="book-page-inner book-right-content">
              <div className="book-toc-header">
                <div>
                  <span className="book-toc-kicker">INDEX &amp; NAVIGATION</span>
                  <h2 className="book-toc-title">Table of <em>Contents</em></h2>
                </div>
                <button
                  type="button"
                  className="book-close-btn"
                  onClick={onClose}
                  aria-label="Close menu"
                >
                  &times;
                </button>
              </div>

              <nav className="book-toc-list" aria-label="Main Book Navigation">
                {CHAPTERS.map((chapter, idx) => (
                  <a
                    key={chapter.href}
                    href={`#${chapter.href}`}
                    className="book-chapter-row"
                    style={{ transitionDelay: open ? `${120 + idx * 45}ms` : "0ms" }}
                    onClick={(e) => {
                      e.preventDefault();
                      onClose();
                      navigateTo(chapter.href);
                    }}
                  >
                    <span className="book-chapter-num">{chapter.num}</span>
                    <span className="book-chapter-name">{chapter.title}</span>
                    <span className="book-chapter-dots" aria-hidden="true" />
                    <span className="book-chapter-page">{chapter.page}</span>
                    <span className="book-chapter-arrow" aria-hidden="true">→</span>
                  </a>
                ))}
              </nav>

              {/* Mobile-only compact colophon info */}
              <div className="book-mobile-meta">
                <p className="book-mobile-locs">Seoul · Madrid · Milan · Paris · Hong Kong · Goa</p>
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    navigateTo("/contact");
                  }}
                  className="book-mobile-mail underline cursor-pointer"
                >
                  contact@the-fashion-library.com
                </button>
              </div>

              <div className="book-toc-footer">
                <div className="book-socials-block">
                  <span className="book-socials-label">Follow Our Moving Image</span>
                  <div className="book-socials-links">
                    {SOCIALS.map((s) => (
                      <a
                        key={s.label}
                        href={s.href}
                        target="_blank"
                        rel="noreferrer"
                      >
                        {s.label}
                      </a>
                    ))}
                  </div>
                </div>
                <div className="book-page-number book-page-number-right">iii</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookPopupMenu;
