import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BookCarousel3D from "./components/BookCarousel3D";
import EditorialScrollHero from "./components/EditorialScrollHero";
import ExpandingCards, { ARCHIVE_CITIES } from "./components/ExpandingCards";
import StrobeDivaFooter from "./components/StrobeDivaFooter";
import MediaEditorialSection from "./components/MediaEditorialSection";
import LibraryVideoSection from "./components/LibraryVideoSection";
import Auralis from "./components/ui/Auralis";

gsap.registerPlugin(ScrollTrigger);

const films = [
  {
    id: "01",
    title: "Silhouettes in Transition",
    founder: "Yuna Kim",
    role: "Architectural Couturier",
    city: "Seoul / 2024",
    image: "/images/founder-1.png",
    tagline: "Floral geometries meeting urban architectural minimalism.",
    summary:
      "Captured in front of Seoul's layered streetscapes, exploring how traditional botanical appliqués can transform contemporary tailored outerwear into protective architecture.",
    tags: ["Tailoring", "Florals", "Seoul"],
  },
  {
    id: "02",
    title: "Sculpting Whimsy & Millinery",
    founder: "Beatriz Moreno",
    role: "Atelier Headpiece Designer",
    city: "Madrid / 2024",
    image: "/images/founder-2.jpg",
    tagline: "Hand-molded headwear crafted between tactile fantasy and haute couture.",
    summary:
      "Inside her Madrid studio atelier surrounded by vintage blocks, sculpted felt crowns, and feather arrangements, Beatriz discusses elevating celebratory headwear into collectible art.",
    tags: ["Millinery", "Atelier", "Madrid"],
  },
  {
    id: "03",
    title: "Rhythms of the Loom",
    founder: "Marco & Luca Rossi",
    role: "Textile Archivist & Menswear Founder",
    city: "Milan / 2024",
    image: "/images/founder-3.jpg",
    tagline: "Geometric jacquards and vintage block prints reviving heritage resortwear.",
    summary:
      "Documenting rare Italian artisanal looms and modern bespoke printed shirts, examining how archival pattern cuts preserve generational textile lineage.",
    tags: ["Textiles", "Menswear", "Milan"],
  },
  {
    id: "04",
    title: "Subtle Elegance & Pearl Adornment",
    founder: "Hélène de Courcelles",
    role: "Jewelry & Minimalist Knitwear Curator",
    city: "Paris / 2024",
    image: "/images/founder-4.jpg",
    tagline: "Multi-layered metallic pearls and liquid drape silhouettes.",
    summary:
      "Filmed in a quiet Parisian salon, Hélène redefines understated luxury through tactile contrast—pairing deep black cashmere with cascades of tiered metallic pearls and sculpted brass.",
    tags: ["Fine Jewelry", "Drape", "Paris"],
  },
  {
    id: "05",
    title: "The Hand-Painted Blazer",
    founder: "Mei-Ling Chen",
    role: "Wearable Art Pioneer & Tailor",
    city: "Hong Kong / 2024",
    image: "/images/founder-5.jpg",
    tagline: "Brushwork tailoring where individual canvases become everyday armor.",
    summary:
      "Showcasing bespoke suiting featuring hand-painted mythical illustrations and expressive spiral motifs that turn classic menswear blazers into wearable modern art.",
    tags: ["Wearable Art", "Hand-Painted", "Hong Kong"],
  },
  {
    id: "06",
    title: "Sunlit Silks & Earth Tones",
    founder: "Kavita Rao",
    role: "Natural Dye & Sustainable Silk Innovator",
    city: "Goa / 2024",
    image: "/images/founder-6.jpg",
    tagline: "Luminous raw silks and vibrant hand-dyed layers against ancient stone.",
    summary:
      "Photographed against sun-drenched laterite stone in Goa, Kavita discusses slow fashion craftsmanship, sustainable dye extraction, and the radiant vitality of handwoven raw silks.",
    tags: ["Sustainable Silk", "Natural Dyes", "Goa"],
  },
];

const catalogue = [
  { no: "001", title: "The Origin Issue", image: "/images/founder.png", tone: "#4a0e1e" },
  { no: "002", title: "New Silhouettes", image: "/images/film-ivory.png", tone: "#2e0f17" },
  { no: "003", title: "The Velvet Issue", image: "/images/film-cobalt.png", tone: "#4a0e1e" },
  { no: "004", title: "Night Studies", image: "/images/film-noir.png", tone: "#1b0b10" },
];

const cities = [
  ["LAGOS", "#4a0e1e", "01"],
  ["PARIS", "#c6a36a", "02"],
  ["LONDON", "#38111a", "03"],
  ["SEOUL", "#731b2f", "04"],
  ["ACCRA", "#c6a36a", "05"],
  ["BERLIN", "#240b12", "06"],
  ["NEW YORK", "#4a0e1e", "07"],
  ["COPENHAGEN", "#8f6e3c", "08"],
];

const faqs = [
  [
    "What is The Fashion Library?",
    "An evolving archive of independent fashion thinking—told through films, printed editions and intimate city gatherings.",
  ],
  [
    "Can I access the complete archive?",
    "Members receive digital access to every Founder Film and priority access to limited print editions.",
  ],
  [
    "How are founders selected?",
    "We look for singular voices shaping culture through craft, conviction and a distinct point of view.",
  ],
  [
    "Where will the library travel next?",
    "Our next city is revealed to members first. Join the reading list for invitations and field notes.",
  ],
];

function Arrow({ direction = "right" }: { direction?: "left" | "right" }) {
  return <span aria-hidden="true">{direction === "left" ? "←" : "→"}</span>;
}

export default function App() {
  const root = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const filmSection = useRef<HTMLElement>(null);
  const filmTrack = useRef<HTMLDivElement>(null);
  const citySection = useRef<HTMLElement>(null);
  const cityTrack = useRef<HTMLDivElement>(null);
  const [catalogueIndex, setCatalogueIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeCity, setActiveCity] = useState(0);
  const [selectedFilm, setSelectedFilm] = useState<(typeof films)[0] | null>(null);
  const [headerVisible, setHeaderVisible] = useState(true);
  const [isAtTop, setIsAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;
      const atTop = currentScrollY <= 20;
      setIsAtTop(atTop);

      if (atTop) {
        setHeaderVisible(true);
      } else if (currentScrollY > lastScrollY && currentScrollY > 60) {
        // Scrolling down: hide header
        setHeaderVisible(false);
      } else if (currentScrollY < lastScrollY) {
        // Scrolling up: reveal header across all sections
        setHeaderVisible(true);
      }
      lastScrollY = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      if (filmSection.current && filmTrack.current) {
        const distance = () => Math.max(0, filmTrack.current!.scrollWidth - window.innerWidth + 60);
        gsap.to(filmTrack.current, {
          x: () => -distance(),
          ease: "none",
          scrollTrigger: {
            trigger: filmSection.current,
            start: "top top",
            end: () => `+=${distance() + window.innerWidth * 0.7}`,
            scrub: 0.7,
            pin: true,
            invalidateOnRefresh: true,
          },
        });
      }

      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element) => {
        gsap.from(element, {
          y: 70,
          opacity: 0,
          duration: 1.1,
          ease: "power3.out",
          scrollTrigger: { trigger: element, start: "top 88%" },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const moveCatalogue = (step: number) =>
    setCatalogueIndex((index) => (index + step + catalogue.length) % catalogue.length);

  return (
    <div ref={root} className="site-shell relative">
      {/* Whole-website WebGL Auralis ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Auralis
          colors={["#ef4444", "#dc2626", "#b91c1c"]}
          speed={0.3}
          grain={0.6}
          height="100vh"
          className="w-full h-full"
        />
      </div>
      <header
        className={`editorial-header ${headerVisible ? "header-visible" : "header-hidden"} ${
          isAtTop ? "header-at-top" : "header-scrolled"
        }`}
      >
        <div className="editorial-header-inner">
          {/* Left: Brand Identity with Brand Logo */}
          <div className="editorial-header-left">
            <a href="#top" className="editorial-logo-link" aria-label="The Fashion Library Home">
              <img
                src="/brand-logo.png"
                alt="The Fashion Library"
                className="editorial-header-logo"
              />
            </a>
          </div>

          {/* Right: Social Icons + Burger Menu Button */}
          <div className="editorial-header-right">
            <div className="editorial-socials" aria-label="Social media links">
              {/* TikTok */}
              <a
                href="https://tiktok.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="TikTok"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64c.29 0 .58.04.85.12V9.4a6.33 6.33 0 0 0-.85-.06A6.34 6.34 0 0 0 3.1 15.68a6.34 6.34 0 0 0 10.83 4.48c1.69-1.68 2.62-3.96 2.62-6.34V8.41a8.27 8.27 0 0 0 4.84 1.55v-3.4a4.85 4.85 0 0 1-1.8-.87z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://instagram.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Instagram"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.9">
                  <rect x="2" y="2" width="20" height="20" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" y1="6.5" x2="17.51" y2="6.5" />
                </svg>
              </a>

              {/* Spotify */}
              <a
                href="https://spotify.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="Spotify"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M12 2C6.477 2 2 6.477 2 12s4.477 10 10 10 10-4.477 10-10S17.523 2 12 2zm4.586 14.424a.623.623 0 0 1-.857.207c-2.348-1.435-5.304-1.76-8.785-.964a.624.624 0 1 1-.277-1.217c3.808-.87 7.076-.496 9.712 1.117.294.18.387.564.207.857zm1.224-2.719a.78.78 0 0 1-1.072.257c-2.687-1.652-6.785-2.131-9.965-1.166a.78.78 0 0 1-.95-.55.782.782 0 0 1 .55-.95c3.633-1.103 8.147-.568 11.18 1.337.348.214.457.67.257 1.072zm.105-2.835C14.693 8.95 9.387 8.773 6.31 9.707a.936.936 0 1 1-.54-1.794c3.526-1.07 9.39-.868 13.197 1.393a.936.936 0 1 1-.983 1.597z" />
                </svg>
              </a>

              {/* YouTube */}
              <a
                href="https://youtube.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* X / Twitter */}
              <a
                href="https://x.com"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="X (Twitter)"
              >
                <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor">
                  <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
                </svg>
              </a>
            </div>

            {/* Hamburger Button */}
            <button
              type="button"
              className={`editorial-burger-btn ${menuOpen ? "burger-active" : ""}`}
              onClick={() => setMenuOpen(!menuOpen)}
              aria-label={menuOpen ? "Close menu" : "Open menu"}
              aria-expanded={menuOpen}
            >
              <span className="burger-line burger-line-top" />
              <span className="burger-line burger-line-mid" />
              <span className="burger-line burger-line-bot" />
            </button>
          </div>
        </div>
      </header>

      {/* Fullscreen Editorial Drawer Menu */}
      <div
        className={`editorial-drawer-overlay ${menuOpen ? "drawer-open" : "drawer-closed"}`}
        onClick={() => setMenuOpen(false)}
      >
        <div
          className="editorial-drawer-content"
          onClick={(e) => e.stopPropagation()}
        >
          <div className="drawer-top-bar">
            <img
              src="/brand-logo.png"
              alt="The Fashion Library"
              className="drawer-logo"
            />
            <button
              type="button"
              className="drawer-close-btn"
              onClick={() => setMenuOpen(false)}
              aria-label="Close menu"
            >
              &times;
            </button>
          </div>

          <div className="drawer-nav-grid">
            <nav className="drawer-nav-links" aria-label="Main Drawer Navigation">
              <span className="drawer-section-label">Index &amp; Navigation</span>
              <a
                href="#top"
                className="drawer-nav-item"
                onClick={() => setMenuOpen(false)}
              >
                <span className="drawer-num">00</span>
                <span className="drawer-text">Home / Entrance</span>
              </a>
              <a
                href="#films"
                className="drawer-nav-item"
                onClick={() => setMenuOpen(false)}
              >
                <span className="drawer-num">01</span>
                <span className="drawer-text">Founder Films</span>
              </a>
              <a
                href="#catalogue"
                className="drawer-nav-item"
                onClick={() => setMenuOpen(false)}
              >
                <span className="drawer-num">02</span>
                <span className="drawer-text">The 3D Catalogue</span>
              </a>
              <a
                href="#about"
                className="drawer-nav-item"
                onClick={() => setMenuOpen(false)}
              >
                <span className="drawer-num">03</span>
                <span className="drawer-text">Archive &amp; Reading Room</span>
              </a>
              <a
                href="#footer"
                className="drawer-nav-item"
                onClick={() => setMenuOpen(false)}
              >
                <span className="drawer-num">04</span>
                <span className="drawer-text">Membership &amp; Finale</span>
              </a>
            </nav>

            <div className="drawer-extra-info">
              <div className="drawer-info-block">
                <h4>Archive Locations</h4>
                <p>Lagos · Paris · London · Milan · New York</p>
              </div>
              <div className="drawer-info-block">
                <h4>Inquiries &amp; Editions</h4>
                <p>curator@thefashionlibrary.org</p>
              </div>
              <div className="drawer-info-block">
                <h4>Follow Our Moving Image</h4>
                <div className="drawer-social-row">
                  <a href="https://instagram.com" target="_blank" rel="noreferrer">Instagram</a>
                  <a href="https://tiktok.com" target="_blank" rel="noreferrer">TikTok</a>
                  <a href="https://spotify.com" target="_blank" rel="noreferrer">Spotify</a>
                  <a href="https://youtube.com" target="_blank" rel="noreferrer">YouTube</a>
                  <a href="https://x.com" target="_blank" rel="noreferrer">X (Twitter)</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <main className="relative z-10">
        {/* Full Viewport Library Video Section */}
        <LibraryVideoSection id="top" />

        <section ref={filmSection} id="films" className="films">
          <div className="section-intro">
            <div>
              <p className="eyebrow">01 / Moving image</p>
              <h2>
                FOUNDER
                <br />
                <em>FILMS</em>
              </h2>
            </div>
            <p>
              Intimate portraits of the people building fashion’s new institutions—one conversation,
              one city and one uncompromising vision at a time.
            </p>
          </div>
          <div ref={filmTrack} className="film-track">
            {films.map((film, index) => (
              <article
                className="film-card group cursor-pointer"
                key={film.title}
                onClick={() => setSelectedFilm(film)}
              >
                <img src={film.image} alt={film.title} />
                <span className="film-number">0{index + 1}</span>
                <span className="film-tag-pill">{film.founder}</span>
                <div className="film-meta">
                  <div className="film-meta-header">
                    <span className="film-role">{film.role}</span>
                    <span className="film-city-badge">{film.city}</span>
                  </div>
                  <h3>{film.title}</h3>
                  <p className="film-tagline">{film.tagline}</p>
                </div>
              </article>
            ))}
          </div>
        </section>

        {/* Media Editorial Section: Crafted for the Ones Who Live Between Light & Shadow */}
        <MediaEditorialSection />

        <section id="catalogue" className="catalogue-fullscreen">
          <BookCarousel3D initialIndex={7} />
        </section>

        <section ref={citySection} className="cities">
          <div className="city-heading">
            <p className="eyebrow">03 / The travelling archive</p>
            <h2>
              EIGHT CITIES
              <br />
              <em>SO FAR</em>
            </h2>
            <p className="city-index">
              {String(activeCity + 1).padStart(2, "0")} <span>/ 08</span>
            </p>
          </div>
          <div className="city-cards-stage px-4 md:px-12 py-8 md:py-12">
            <ExpandingCards
              items={ARCHIVE_CITIES}
              defaultActiveIndex={activeCity}
              onCityChange={(idx) => setActiveCity(idx)}
            />
          </div>
        </section>

        <EditorialScrollHero
          maskWord="THE ARCHIVE"
          eyebrow="04 / LIVING INSTITUTION"
          headlineLines={["CRAFT MEETS", "CONVICTION.", "MADE", "ETERNAL."]}
          imageUrl="/images/founder.png"
        />

        <section id="about" className="founder">
          <div className="founder-image reveal">
            <img src="/images/founder.png" alt="Shalika Sharma, founder of The Fashion Library" />
            <span>Portrait, 2024</span>
          </div>
          <div className="founder-copy reveal">
            <p className="eyebrow" style={{ color: "#c6a36a" }}>05 / A note from the founder</p>
            <h2>
              SHALIKA
              <br />
              <em>SHARMA</em>
            </h2>
            <p className="founder-lede">
              “The archive isn’t about looking back. It is a way to make sure the future remembers
              who built it.”
            </p>
            <div className="story">
              <p>
                Founded in 2019, The Fashion Library began with a question: where do the stories of
                independent fashion live when the season is over?
              </p>
              <p>
                Shalika created a living institution—part cinema, part publishing house, part
                gathering place—to preserve the voices shaping our visual culture.
              </p>
            </div>
            <a className="text-link" href="#footer">
              Read our story <Arrow />
            </a>
          </div>
        </section>

        <section className="faq">
          <div className="smoke" />
          <p className="eyebrow">06 / Inquiries</p>
          <h2 className="reveal">
            QUESTIONS,
            <br />
            <em>ANSWERED</em>
          </h2>
          <div className="faq-grid">
            <div className="faq-image reveal">
              <img src="/images/film-noir.png" alt="" />
              <span>Inside the archive</span>
            </div>
            <div className="accordion">
              {faqs.map(([question, answer], index) => {
                const open = openFaq === index;
                return (
                  <div className={`faq-item ${open ? "open" : ""}`} key={question}>
                    <button onClick={() => setOpenFaq(open ? -1 : index)} aria-expanded={open}>
                      <span>
                        <i>0{index + 1}</i>
                        {question}
                      </span>
                      <b aria-hidden="true" />
                    </button>
                    <div className="answer">
                      <p>{answer}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>
      </main>

      <StrobeDivaFooter
        wordmark="THE FASHION LIBRARY"
        wordmarkSecondary="ARCHIVE & READING ROOM"
        foundingYear="2025"
        edition="AUTUMN / WINTER ISSUE"
        onReplay={() => console.log("Replay footer entrance")}
      />

      {selectedFilm && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center p-4 md:p-8 bg-black/85 backdrop-blur-md animate-fade-in"
          onClick={() => setSelectedFilm(null)}
        >
          <div
            className="relative w-full max-w-4xl max-h-[90vh] overflow-y-auto bg-[#121214] border border-white/20 rounded-lg p-6 md:p-10 shadow-2xl text-left"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              onClick={() => setSelectedFilm(null)}
              className="absolute top-5 right-5 text-zinc-400 hover:text-white p-2 text-2xl leading-none transition-colors"
              aria-label="Close dialog"
            >
              ✕
            </button>
            <div className="grid md:grid-cols-2 gap-8 items-center">
              <div className="overflow-hidden rounded-md border border-white/10 aspect-[3/4] bg-neutral-900">
                <img
                  src={selectedFilm.image}
                  alt={selectedFilm.title}
                  className="w-full h-full object-cover"
                />
              </div>
              <div className="flex flex-col justify-between space-y-6">
                <div>
                  <div className="flex items-center gap-3 text-xs tracking-widest text-[#c6a36a] uppercase mb-2">
                    <span>FILM #{selectedFilm.id}</span>
                    <span>•</span>
                    <span>{selectedFilm.city}</span>
                  </div>
                  <h3 className="text-3xl md:text-4xl font-serif text-white tracking-tight leading-tight mb-2">
                    {selectedFilm.title}
                  </h3>
                  <p className="text-sm font-medium text-amber-200 tracking-wide uppercase mb-4">
                    {selectedFilm.founder} — {selectedFilm.role}
                  </p>
                  <p className="text-neutral-300 text-base leading-relaxed mb-4">
                    {selectedFilm.summary}
                  </p>
                  <p className="text-xs italic text-neutral-400 border-l-2 border-[#c6a36a] pl-3 py-1">
                    "{selectedFilm.tagline}"
                  </p>
                </div>
                <div className="pt-4 border-t border-white/10 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex gap-2">
                    {selectedFilm.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[10px] tracking-wider uppercase px-2.5 py-1 bg-white/5 border border-white/10 rounded text-neutral-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>
                  <button
                    onClick={() => setSelectedFilm(null)}
                    className="px-5 py-2.5 bg-white text-black hover:bg-neutral-200 text-xs font-medium uppercase tracking-widest rounded transition-colors"
                  >
                    Close Window
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
