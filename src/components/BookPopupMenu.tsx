import React, { useEffect } from "react";

interface BookPopupMenuProps {
  open: boolean;
  onClose: () => void;
}

const CHAPTERS = [
  { num: "00", title: "Home / Entrance", href: "#top", page: "p. 01" },
  { num: "01", title: "Founder Films", href: "#films", page: "p. 14" },
  { num: "02", title: "The 3D Catalogue", href: "#catalogue", page: "p. 28" },
  { num: "03", title: "Archive & Reading Room", href: "#about", page: "p. 42" },
  { num: "04", title: "Membership & Finale", href: "#footer", page: "p. 56" },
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
                  src="/brand-logo.png"
                  alt="The Fashion Library"
                  className="book-brand-logo"
                />
                <span className="book-edition-stamp">EST. 2019 · ARCHIVE EDITION</span>
              </div>

              <div className="book-plate-frame">
                <img
                  src="/images/founder.png"
                  alt="The Fashion Library Archive"
                  className="book-plate-img"
                />
                <div className="book-plate-caption">
                  <span>PLATE I</span>
                  <span>THE LIVING INSTITUTION</span>
                </div>
              </div>

              <blockquote className="book-epigraph">
                “Part cinema, part publishing house, part gathering place—preserving the voices shaping visual culture.”
              </blockquote>

              <div className="book-colophon-grid">
                <div>
                  <h4>Archive Locations</h4>
                  <p>Lagos · Paris · London · Milan · New York</p>
                </div>
                <div>
                  <h4>Inquiries &amp; Editions</h4>
                  <p>curator@thefashionlibrary.org</p>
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
                    href={chapter.href}
                    className="book-chapter-row"
                    style={{ transitionDelay: open ? `${120 + idx * 55}ms` : "0ms" }}
                    onClick={onClose}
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
                <p className="book-mobile-locs">Lagos · Paris · London · Milan · New York</p>
                <p className="book-mobile-mail">curator@thefashionlibrary.org</p>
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
