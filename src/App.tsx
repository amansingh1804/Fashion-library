import { useEffect, useRef, useState, type CSSProperties } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import BookCarousel3D from "./components/BookCarousel3D";
import EditorialScrollHero from "./components/EditorialScrollHero";
import ExpandingCards, { ARCHIVE_CITIES } from "./components/ExpandingCards";
import SkylineFooter from "./components/SkylineFooter";
import MediaEditorialSection from "./components/MediaEditorialSection";
import LibraryVideoSection from "./components/LibraryVideoSection";
import Auralis from "./components/ui/Auralis";
import CircularGallery, { type GalleryItem } from "./components/ui/CircularGallery";
import FilmReel from "./components/ui/FilmReel";
import BookPopupMenu from "./components/BookPopupMenu";
import MovingBanner from "./components/MovingBanner";
import LoadingScreen from "./components/LoadingScreen";
import { FOUNDER_FILMS, FounderFilmEntry } from "./data/archiveData";
import { FilmDetailModal } from "./components/FilmDetailModal";
import { navigateTo, useRoute } from "./utils/navigation";
import { AboutPage } from "./pages/AboutPage";
import { BrandsPage } from "./pages/BrandsPage";
import { CityPage } from "./pages/CityPage";
import { ContactPage } from "./pages/ContactPage";
import { CraftPage } from "./pages/CraftPage";
import { FounderFilmsPage } from "./pages/FounderFilmsPage";
import { JournalPage } from "./pages/JournalPage";
import { MediaPage } from "./pages/MediaPage";
import { PeoplePage } from "./pages/PeoplePage";
import { ShoppingGuidesPage } from "./pages/ShoppingGuidesPage";
import { SocialPage } from "./pages/SocialPage";

gsap.registerPlugin(ScrollTrigger);

const films = FOUNDER_FILMS;

const catalogue = [
  { no: "001", title: "The Origin Issue", image: "/images/founder.png", tone: "#3B0A10" },
  { no: "002", title: "New Silhouettes", image: "/images/film-ivory.png", tone: "#3B0A10" },
  { no: "003", title: "The Velvet Issue", image: "/images/film-cobalt.png", tone: "#3B0A10" },
  { no: "004", title: "Night Studies", image: "/images/film-noir.png", tone: "#3B0A10" },
];

const cities = [
  ["LAGOS", "#3B0A10", "01"],
  ["PARIS", "#ebe9ce", "02"],
  ["LONDON", "#3B0A10", "03"],
  ["SEOUL", "#3B0A10", "04"],
  ["ACCRA", "#ebe9ce", "05"],
  ["BERLIN", "#3B0A10", "06"],
  ["NEW YORK", "#3B0A10", "07"],
  ["COPENHAGEN", "#ebe9ce", "08"],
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
  const citySection = useRef<HTMLElement>(null);
  const cityTrack = useRef<HTMLDivElement>(null);
  const [catalogueIndex, setCatalogueIndex] = useState(0);
  const [openFaq, setOpenFaq] = useState(0);
  const [activeCity, setActiveCity] = useState(0);
  const [selectedFilm, setSelectedFilm] = useState<FounderFilmEntry | null>(null);
  const [isAtTop, setIsAtTop] = useState(true);
  const [menuOpen, setMenuOpen] = useState(false);
  const [showLoader, setShowLoader] = useState(true);
  const route = useRoute();

  useEffect(() => {
    const handleScroll = () => {
      setIsAtTop(window.scrollY <= 20);
    };
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (route.path !== "/") return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) return;
    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>(".reveal").forEach((element, idx) => {
        gsap.from(element, {
          y: 34,
          opacity: 0,
          duration: 0.9,
          delay: (idx % 3) * 0.06,
          ease: "power3.out",
          clearProps: "transform",
          scrollTrigger: { trigger: element, start: "top 90%", once: true },
        });
      });
    }, root);
    return () => ctx.revert();
  }, [route.path]);

  const moveCatalogue = (step: number) =>
    setCatalogueIndex((index) => (index + step + catalogue.length) % catalogue.length);

  return (
    <div ref={root} className="site-shell relative">
      {showLoader && <LoadingScreen onComplete={() => setShowLoader(false)} />}

      {/* Whole-website WebGL Auralis ambient background */}
      <div className="fixed inset-0 pointer-events-none z-0">
        <Auralis
          colors={["#3B0A10", "#3B0A10", "#3B0A10"]}
          speed={0.3}
          grain={0.6}
          height="100vh"
          className="w-full h-full"
        />
      </div>
      <header
        className={`editorial-header header-visible ${
          isAtTop ? "header-at-top" : "header-scrolled"
        }`}
      >
        <div className="editorial-header-inner">
          {/* Left: Brand Identity with Brand Logo */}
          <div className="editorial-header-left">
            <a
              href="#/"
              className="editorial-logo-link"
              aria-label="The Fashion Library Home"
              onClick={(e) => {
                e.preventDefault();
                navigateTo("/");
              }}
            >
              <img
                src="/brand-logo.png"
                alt="The Fashion Library"
                className="editorial-header-logo"
              />
            </a>
          </div>

          {/* Right: Social Icons (YouTube, Instagram) + Burger Menu Button */}
          <div className="editorial-header-right">
            <div className="editorial-socials" aria-label="Social media links">
              {/* YouTube */}
              <a
                href="https://www.youtube.com/@TheFashionLibrary26"
                target="_blank"
                rel="noreferrer"
                className="social-icon-btn"
                aria-label="YouTube"
              >
                <svg viewBox="0 0 24 24" width="16" height="16" fill="currentColor">
                  <path d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z" />
                </svg>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/shalika_consult/"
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

      {/* 3D Book-Style Popup Navigation Menu */}
      <BookPopupMenu open={menuOpen} onClose={() => setMenuOpen(false)} />

      <main className="relative z-10">
        {route.path === "/founder-films" ? (
          <FounderFilmsPage />
        ) : route.path.startsWith("/cities/") ? (
          <CityPage citySlug={route.citySlug} />
        ) : route.path === "/brands" ? (
          <BrandsPage />
        ) : route.path === "/craft" ? (
          <CraftPage />
        ) : route.path === "/people" ? (
          <PeoplePage />
        ) : route.path === "/shopping-guides" ? (
          <ShoppingGuidesPage />
        ) : route.path === "/journal" ? (
          <JournalPage />
        ) : route.path === "/about" ? (
          <AboutPage />
        ) : route.path === "/media" ? (
          <MediaPage />
        ) : route.path === "/social" ? (
          <SocialPage />
        ) : route.path === "/contact" ? (
          <ContactPage />
        ) : (
          <>
            {/* Full Viewport Library Video Section */}
            <LibraryVideoSection id="top" />

            {/* Straight 35mm Film Negative Reel — Constant Left-to-Right, Pauses on Hover */}
            <section aria-label="Cities Film Reel" className="relative w-full bg-transparent">
              <FilmReel
                items={ARCHIVE_CITIES.map((city) => ({
                  src: city.imgSrc,
                  alt: city.title,
                  title: city.title,
                }))}
                bend={0}
                drift={38}
                onSelect={(idx) => {
                  const city = ARCHIVE_CITIES[idx];
                  if (city) {
                    const slugMap: Record<string, string> = {
                      lagos: "seoul",
                      paris: "paris",
                      london: "madrid",
                      seoul: "seoul",
                      accra: "goa",
                      berlin: "milan",
                      newyork: "hong-kong",
                      copenhagen: "paris",
                    };
                    navigateTo(`/cities/${slugMap[city.id] || "paris"}`);
                  }
                }}
              />
            </section>

            <section id="films" className="films relative min-h-[90vh] py-16 flex flex-col justify-between overflow-hidden">
              <div className="section-intro reveal relative z-20">
                <div>
                  <p className="eyebrow" style={{ color: "#ebe9ce" }}>01 / Index of global voices</p>
                  <h2 style={{ whiteSpace: "nowrap" }}>
                    Founder <em>Films</em>
                  </h2>
                </div>
                <p>
                  Intimate portraits of the people building fashion’s new institutions—one conversation,
                  one city and one uncompromising vision at a time.
                </p>
              </div>
              <div className="w-full h-[500px] sm:h-[560px] md:h-[620px] relative z-10 my-2">
                <CircularGallery
                  items={films.map((f) => ({
                    id: f.id,
                    common: f.title,
                    binomial: f.founder,
                    role: f.role,
                    city: `${f.cityName} / ${f.year}`,
                    tagline: f.tagline,
                    summary: f.summary,
                    tags: f.tags,
                    photo: { url: f.image, text: f.title },
                  }))}
                  initialStop={0}
                  autoSpinDefault={true}
                  onItemClick={(item) => {
                    const found = films.find((f) => f.id === item.id || f.title === item.common);
                    if (found) setSelectedFilm(found);
                  }}
                />
              </div>
            </section>

            {/* Media Editorial Section: Crafted for the Ones Who Live Between Light & Shadow */}
            <MediaEditorialSection />

            <section id="catalogue" className="catalogue-fullscreen">
              <BookCarousel3D initialIndex={2} />
            </section>

            <section ref={citySection} id="cities" className="cities">
              <div className="city-heading reveal">
                <div>
                  <p className="eyebrow">03 / The travelling archive</p>
                  <h2 style={{ whiteSpace: "nowrap" }}>
                    Eight cities <em>So far</em>
                  </h2>
                </div>
                <p className="city-index">
                  {String(activeCity + 1).padStart(2, "0")} <span>/ 08</span>
                </p>
              </div>
              <div className="city-cards-stage reveal px-4 md:px-12 py-8 md:py-12">
                <ExpandingCards
                  items={ARCHIVE_CITIES}
                  defaultActiveIndex={activeCity}
                  onCityChange={(idx) => setActiveCity(idx)}
                />
              </div>
            </section>

            {/* Scroll-driven atmospheric moving banner below Eight Cities So Far */}
            <MovingBanner />

            <EditorialScrollHero
              maskWord="THE ARCHIVE"
              eyebrow="04 / LIVING INSTITUTION"
              headlineLines={["Craft meets", "conviction.", "Made", "eternal."]}
              imageUrl="/images/founder.png"
            />

            <section id="about" className="founder">
              <div
                className="founder-image reveal cursor-pointer"
                onClick={() => navigateTo("/about")}
                role="link"
                tabIndex={0}
                onKeyDown={(e) => e.key === "Enter" && navigateTo("/about")}
              >
                <img src="/images/founder.png" alt="Shalika Sharma, founder of The Fashion Library" />
                <span>Portrait, 2024 · About Shalika →</span>
              </div>
              <div className="founder-copy reveal">
                <p className="eyebrow" style={{ color: "#ebe9ce" }}>05 / A note from the founder</p>
                <h2>
                  Shalika
                  <br />
                  <em>Sharma</em>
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
                <a
                  className="text-link"
                  href="#/about"
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo("/about");
                  }}
                >
                  Read our story <Arrow />
                </a>
              </div>
            </section>

            <section className="faq">
              <div className="smoke" />
              <p className="eyebrow">06 / Inquiries</p>
              <h2 className="reveal">
                Questions,
                <br />
                <em>Answered</em>
              </h2>
              <div className="faq-grid">
                <div
                  className="faq-image reveal cursor-pointer"
                  onClick={() => navigateTo("/shopping-guides")}
                  role="link"
                  tabIndex={0}
                  onKeyDown={(e) => e.key === "Enter" && navigateTo("/shopping-guides")}
                >
                  <img src="/images/film-noir.png" alt="Inside the archive shopping guides" />
                  <span>Explore the Address Book →</span>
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
          </>
        )}
      </main>

      <SkylineFooter foundingYear="2018" />

      <FilmDetailModal film={selectedFilm} onClose={() => setSelectedFilm(null)} />
    </div>
  );
}
