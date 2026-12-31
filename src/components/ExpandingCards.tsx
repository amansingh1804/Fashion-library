import * as React from "react";
import {
  Compass,
  MapPin,
  Globe,
  Sparkles,
  BookOpen,
  Camera,
  Layers,
  Flag,
} from "lucide-react";
import { navigateTo } from "../utils/navigation";

const CITY_ROUTE_MAP: Record<string, string> = {
  lagos: "/cities/seoul",
  paris: "/cities/paris",
  london: "/cities/madrid",
  seoul: "/cities/seoul",
  accra: "/cities/goa",
  berlin: "/cities/milan",
  newyork: "/cities/hong-kong",
  copenhagen: "/cities/paris",
};

export interface CityCardItem {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  imgSrc: string;
  icon: React.ReactNode;
  color: string;
}

export const ARCHIVE_CITIES: CityCardItem[] = [
  {
    id: "lagos",
    number: "01",
    title: "Lagos",
    subtitle: "FIELD NOTES · VOL. 01",
    description: "The origin point of the archive. Exploring sovereign textiles, Alára gatherings, and subverting industrial fast-fashion systems.",
    imgSrc: "https://images.unsplash.com/photo-1618828665011-0abd973f7bb8?auto=format&fit=crop&w=1200&q=80",
    icon: <Compass className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
  {
    id: "paris",
    number: "02",
    title: "Paris",
    subtitle: "FIELD NOTES · VOL. 02",
    description: "Hidden salons off Boulevard Saint-Germain, preserving tactile couture craft away from commercial runway spectacles.",
    imgSrc: "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
    icon: <Sparkles className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
  {
    id: "london",
    number: "03",
    title: "London",
    subtitle: "FIELD NOTES · VOL. 03",
    description: "East London design collectives, radical upcycling ateliers, and the lineage of subcultural tailoring.",
    imgSrc: "https://images.unsplash.com/photo-1513635269975-59663e0ac1ad?auto=format&fit=crop&w=1200&q=80",
    icon: <Layers className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
  {
    id: "seoul",
    number: "04",
    title: "Seoul",
    subtitle: "FIELD NOTES · VOL. 04",
    description: "Hannam-dong studios bridging centuries-old botanical hanbok dyeing with avant-garde architectural suiting.",
    imgSrc: "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80",
    icon: <MapPin className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
  {
    id: "accra",
    number: "05",
    title: "Accra",
    subtitle: "FIELD NOTES · VOL. 05",
    description: "Osu coastal ateliers celebrating generational hand-spun organic cottons and bespoke narrative embroidery.",
    imgSrc: "https://images.unsplash.com/photo-1596401057633-54a8fe8ef647?auto=format&fit=crop&w=1200&q=80",
    icon: <BookOpen className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
  {
    id: "berlin",
    number: "06",
    title: "Berlin",
    subtitle: "FIELD NOTES · VOL. 06",
    description: "Kreuzberg industrial lofts dedicated to brutalist silhouettes, deadstock leather, and zero-waste pattern-cutting.",
    imgSrc: "https://images.unsplash.com/photo-1560969184-10fe8719e047?auto=format&fit=crop&w=1200&q=80",
    icon: <Camera className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
  {
    id: "newyork",
    number: "07",
    title: "New York",
    subtitle: "FIELD NOTES · VOL. 07",
    description: "Garment District micro-mills and downtown independent designers redefining domestic American luxury production.",
    imgSrc: "https://images.unsplash.com/photo-1496442226666-8d4d0e62e6e9?auto=format&fit=crop&w=1200&q=80",
    icon: <Globe className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
  {
    id: "copenhagen",
    number: "08",
    title: "Copenhagen",
    subtitle: "FIELD NOTES · VOL. 08",
    description: "Circular textile laboratories, Scandinavian regenerative wools, and intimate design salon readings.",
    imgSrc: "https://images.unsplash.com/photo-1513622470522-26c3c8a854bc?auto=format&fit=crop&w=1200&q=80",
    icon: <Flag className="w-5 h-5 text-[#ebe9ce]" />,
    color: "#3B0A10",
  },
];

interface ExpandingCardsProps extends React.HTMLAttributes<HTMLUListElement> {
  items?: CityCardItem[];
  defaultActiveIndex?: number;
  onCityChange?: (index: number) => void;
}

export const ExpandingCards = React.forwardRef<
  HTMLUListElement,
  ExpandingCardsProps
>(({ className, items = ARCHIVE_CITIES, defaultActiveIndex = 0, onCityChange, ...props }, ref) => {
  const [activeIndex, setActiveIndex] = React.useState<number>(defaultActiveIndex);
  const [isDesktop, setIsDesktop] = React.useState(false);

  React.useEffect(() => {
    const handleResize = () => {
      setIsDesktop(window.innerWidth >= 768);
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const gridStyle = React.useMemo(() => {
    if (activeIndex === null) return {};

    if (isDesktop) {
      const columns = items
        .map((_, index) => (index === activeIndex ? "4.5fr" : "1fr"))
        .join(" ");
      return { gridTemplateColumns: columns };
    } else {
      const rows = items
        .map((_, index) =>
          index === activeIndex ? "minmax(320px, 5.5fr)" : "minmax(50px, 1fr)"
        )
        .join(" ");
      return { gridTemplateRows: rows };
    }
  }, [activeIndex, items.length, isDesktop]);

  const handleInteraction = (index: number) => {
    setActiveIndex(index);
    onCityChange?.(index);
  };

  return (
    <ul
      className={`w-full max-w-7xl mx-auto grid gap-2.5 md:gap-3 h-auto md:h-[520px] transition-[grid-template-columns,grid-template-rows] duration-500 ease-out select-none ${className || ""}`}
      style={{
        ...gridStyle,
        ...(isDesktop
          ? { gridTemplateRows: "1fr" }
          : { gridTemplateColumns: "1fr" }),
      }}
      ref={ref}
      {...props}
    >
      {items.map((item, index) => {
        const isActive = activeIndex === index;
        return (
          <li
            key={item.id}
            className={`group relative cursor-pointer overflow-hidden rounded-md border border-[#ebe9ce]/15 bg-black text-[#ebe9ce] shadow-xl transition-all duration-300 md:min-w-[70px] min-h-0 min-w-0`}
            onPointerEnter={(e) => {
              if (isDesktop && e.pointerType === "mouse") {
                handleInteraction(index);
              }
            }}
            onClick={() => {
              if (isActive) {
                navigateTo(CITY_ROUTE_MAP[item.id] || "/cities/bangkok");
              } else {
                handleInteraction(index);
              }
            }}
            onKeyDown={(e) => {
              if (e.key === "Enter" || e.key === " ") {
                e.preventDefault();
                if (isActive) {
                  navigateTo(CITY_ROUTE_MAP[item.id] || "/cities/bangkok");
                } else {
                  handleInteraction(index);
                }
              }
            }}
            tabIndex={0}
            data-active={isActive}
          >
            {/* Background Image */}
            <img
              src={item.imgSrc}
              alt={item.title}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-500 ease-out ${
                isActive
                  ? "scale-100 grayscale-0 opacity-70"
                  : "scale-110 grayscale brightness-50 opacity-50 group-hover:opacity-70"
              }`}
            />

            {/* Black tint scrim for clean contrast */}
            <div className={`absolute inset-0 transition-opacity duration-300 ${
              isActive
                ? "bg-gradient-to-t from-black/55 via-black/25 to-black/15"
                : "bg-black/35 group-hover:bg-black/20"
            }`} />

            {/* Inactive Vertical Spine Title (Desktop) */}
            <div className="absolute inset-0 hidden md:flex items-center justify-center pointer-events-none">
              <span className={`origin-center -rotate-90 whitespace-nowrap text-xs font-medium tracking-[0.22em] uppercase text-[#ebe9ce]/75 transition-opacity duration-300 ${
                isActive ? "opacity-0" : "opacity-100"
              }`}>
                <span className="text-[#ebe9ce] font-serif italic mr-2">{item.number}</span>
                {item.title}
              </span>
            </div>

            {/* Inactive Label (Mobile) */}
            <div className="absolute inset-0 flex md:hidden items-center justify-between px-4 pointer-events-none">
              <span className={`text-xs font-medium tracking-[0.2em] uppercase text-[#ebe9ce]/75 transition-opacity duration-300 ${
                isActive ? "opacity-0" : "opacity-100"
              }`}>
                {item.number} · {item.title}
              </span>
            </div>

            {/* Active Content Overlay */}
            <article
              className={`absolute inset-0 flex flex-col justify-end p-4 sm:p-5 md:p-7 transition-all duration-300 ${
                isActive ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
              }`}
            >
              <div className="flex items-center mb-2 md:mb-4 text-[10px] sm:text-xs font-medium tracking-[0.18em] uppercase text-[#ebe9ce]/90">
                <span>{item.subtitle}</span>
              </div>

              <h3 className="font-amsterdam text-2xl sm:text-3xl md:text-5xl text-[#ebe9ce] mb-2 md:mb-4 leading-[1.5] md:leading-[1.7] py-1">
                {item.title}
              </h3>

              <p className="max-w-md text-[13px] sm:text-sm md:text-base text-[#ebe9ce]/90 leading-snug md:leading-relaxed font-serif font-normal">
                {item.description}
              </p>

              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  navigateTo(CITY_ROUTE_MAP[item.id] || "/cities/bangkok");
                }}
                className="mt-2.5 md:mt-3.5 inline-flex items-center gap-1.5 self-start px-3 py-1.5 rounded-full border border-[#ebe9ce]/50 bg-[#3B0A10]/80 text-[10.5px] sm:text-[11px] font-mono tracking-[0.14em] uppercase leading-tight text-[#ebe9ce] hover:bg-[#ebe9ce] hover:text-[#3B0A10] transition-colors cursor-pointer"
              >
                Open City Index →
              </button>
            </article>
          </li>
        );
      })}
    </ul>
  );
});
ExpandingCards.displayName = "ExpandingCards";

export default ExpandingCards;
