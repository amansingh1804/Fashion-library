export { CITIES } from "./citiesData";

export interface CraftPlate {
  plateNo: string;
  format: string;
  title: string;
  note: string;
  image?: string;
}

export interface StreetPortrait {
  index: string;
  question: string;
  answer: string;
  person: string;
  district: string;
  image?: string;
}

export interface CityPostcard {
  code: string;
  cityLabel: string;
  line: string;
  image?: string;
}

export interface CityEntry {
  code: string;
  slug: string;
  name: string;
  tagline: string;
  walkthroughTitle: string;
  walkthroughBody: string;
  walkthroughDuration: string;
  neighborhoods: string[];
  heroImage?: string;
  cityNotesImage?: string;
  craftIntro: string;
  craftPlates: CraftPlate[];
  peopleIntro: string;
  people: StreetPortrait[];
  postcards: CityPostcard[];
}

export interface FounderFilmEntry {
  id: string;
  code: string;
  title: string;
  brand: string;
  founder: string;
  role: string;
  category: string;
  citySlug: string;
  cityName: string;
  runtime: string;
  year: string;
  tagline: string;
  oneLine: string;
  summary: string;
  quote: string;
  locationNote: string;
  image: string;
  tags: string[];
  mainFeature?: boolean;
  primaryCollection?: boolean;
}

export interface JournalEntry {
  id: string;
  slug: string;
  category:
    | "ESSAYS"
    | "NOTES FROM THE ROAD"
    | "THE UNPLANNED ADVISOR"
    | "CRAFT"
    | "CONVERSATIONS";
  monthYear: string;
  readingTime: string;
  title: string;
  excerpt: string;
  leadQuote: string;
  citySlug?: string;
  image: string;
  featured?: boolean;
  body: string[];
}

export interface ShoppingAddress {
  no: string;
  name: string;
  neighbourhood: string;
  whatToBuy: string;
  note: string;
  featuredPartner?: boolean;
}

export interface ShoppingGuideEntry {
  code: string;
  cityCode: string;
  citySlug: string;
  cityName: string;
  readingTime: string;
  summary: string;
  coverImage: string;
  addresses: ShoppingAddress[];
}

export const FOUNDER_FILMS: FounderFilmEntry[] = [
  {
    id: "01",
    code: "FF.01",
    title: "Silhouettes in Transition",
    brand: "Yuna Kim Atelier",
    founder: "Yuna Kim",
    role: "Architectural Couturier",
    category: "Tailoring & Outerwear",
    citySlug: "seoul",
    cityName: "Seoul",
    runtime: "06 MIN 14 SEC",
    year: "2024",
    tagline: "Floral geometries meeting urban architectural minimalism.",
    oneLine: "Floral geometries meeting urban architectural minimalism.",
    summary:
      "Captured in front of Seoul's layered streetscapes, exploring how traditional botanical appliquÃ©s can transform contemporary tailored outerwear into protective architecture.",
    quote: "Botanical ornament only endures when the silhouette beneath it reads like architecture.",
    locationNote: "On location: Yuna Kim, Seoul",
    image: "/images/founder-1.png",
    tags: ["Tailoring", "Florals", "Seoul"],
    mainFeature: true,
    primaryCollection: true,
  },
  {
    id: "02",
    code: "FF.02",
    title: "Sculpting Whimsy & Millinery",
    brand: "Beatriz Moreno Studio",
    founder: "Beatriz Moreno",
    role: "Atelier Headpiece Designer",
    category: "Millinery & Objects",
    citySlug: "madrid",
    cityName: "Madrid",
    runtime: "05 MIN 48 SEC",
    year: "2024",
    tagline: "Hand-molded headwear crafted between tactile fantasy and haute couture.",
    oneLine: "Hand-molded headwear crafted between tactile fantasy and haute couture.",
    summary:
      "Inside her Madrid studio atelier surrounded by vintage blocks, sculpted felt crowns, and feather arrangements, Beatriz discusses elevating celebratory headwear into collectible art.",
    quote: "Every wooden block remembers the contour of a dozen silhouettes before yours.",
    locationNote: "On location: Beatriz Moreno, Madrid",
    image: "/images/founder-2.jpg",
    tags: ["Millinery", "Atelier", "Madrid"],
    mainFeature: true,
    primaryCollection: true,
  },
  {
    id: "03",
    code: "FF.03",
    title: "Rhythms of the Loom",
    brand: "Marco & Luca Rossi",
    founder: "Marco & Luca Rossi",
    role: "Textile Archivist & Menswear Founder",
    category: "Textiles & Menswear",
    citySlug: "milan",
    cityName: "Milan",
    runtime: "06 MIN 40 SEC",
    year: "2024",
    tagline: "Geometric jacquards and vintage block prints reviving heritage resortwear.",
    oneLine: "Geometric jacquards and vintage block prints reviving heritage resortwear.",
    summary:
      "Documenting rare Italian artisanal looms and modern bespoke printed shirts, examining how archival pattern cuts preserve generational textile lineage.",
    quote: "True pattern cuts never age; only the tempo of the loom shifts around them.",
    locationNote: "On location: Marco & Luca Rossi, Milan",
    image: "/images/founder-3.jpg",
    tags: ["Textiles", "Menswear", "Milan"],
    mainFeature: true,
    primaryCollection: true,
  },
  {
    id: "04",
    code: "FF.04",
    title: "Subtle Elegance & Pearl Adornment",
    brand: "Maison de Courcelles",
    founder: "HÃ©lÃ¨ne de Courcelles",
    role: "Jewelry & Minimalist Knitwear Curator",
    category: "Fine Jewelry & Cashmere",
    citySlug: "paris",
    cityName: "Paris",
    runtime: "05 MIN 55 SEC",
    year: "2024",
    tagline: "Multi-layered metallic pearls and liquid drape silhouettes.",
    oneLine: "Multi-layered metallic pearls and liquid drape silhouettes.",
    summary:
      "Filmed in a quiet Parisian salon, HÃ©lÃ¨ne redefines understated luxury through tactile contrastâ€”pairing deep black cashmere with cascades of tiered metallic pearls and sculpted brass.",
    quote: "Presence arrives when restraint in dark wool meets one luminous metallic line.",
    locationNote: "On location: HÃ©lÃ¨ne de Courcelles, Paris",
    image: "/images/founder-4.jpg",
    tags: ["Fine Jewelry", "Drape", "Paris"],
    mainFeature: true,
    primaryCollection: true,
  },
  {
    id: "05",
    code: "FF.05",
    title: "The Hand-Painted Blazer",
    brand: "Mei-Ling Chen",
    founder: "Mei-Ling Chen",
    role: "Wearable Art Pioneer & Tailor",
    category: "Hand-Painted Tailoring",
    citySlug: "hong-kong",
    cityName: "Hong Kong",
    runtime: "06 MIN 22 SEC",
    year: "2024",
    tagline: "Brushwork tailoring where individual canvases become everyday armor.",
    oneLine: "Brushwork tailoring where individual canvases become everyday armor.",
    summary:
      "Showcasing bespoke suiting featuring hand-painted mythical illustrations and expressive spiral motifs that turn classic menswear blazers into wearable modern art.",
    quote: "A structured lapel holds ink the exact way linen stretches over a frame.",
    locationNote: "On location: Mei-Ling Chen, Hong Kong",
    image: "/images/founder-5.jpg",
    tags: ["Wearable Art", "Hand-Painted", "Hong Kong"],
    mainFeature: true,
    primaryCollection: true,
  },
  {
    id: "06",
    code: "FF.06",
    title: "Sunlit Silks & Earth Tones",
    brand: "Kavita Rao",
    founder: "Kavita Rao",
    role: "Natural Dye & Sustainable Silk Innovator",
    category: "Sustainable Silk",
    citySlug: "goa",
    cityName: "Goa",
    runtime: "07 MIN 08 SEC",
    year: "2024",
    tagline: "Luminous raw silks and vibrant hand-dyed layers against ancient stone.",
    oneLine: "Luminous raw silks and vibrant hand-dyed layers against ancient stone.",
    summary:
      "Photographed against sun-drenched laterite stone in Goa, Kavita discusses slow fashion craftsmanship, sustainable dye extraction, and the radiant vitality of handwoven raw silks.",
    quote: "Colours drawn from earth and bark deepen every time coastal light meets the weave.",
    locationNote: "On location: Kavita Rao, Goa",
    image: "/images/founder-6.jpg",
    tags: ["Sustainable Silk", "Natural Dyes", "Goa"],
    mainFeature: true,
    primaryCollection: true,
  },
];

export const JOURNAL_POSTS: JournalEntry[] = [
  {
    id: "j-01",
    slug: "why-the-atelier-door-matters-more-than-the-lookbook",
    category: "ESSAYS",
    monthYear: "NOVEMBER 2025",
    readingTime: "6 MIN READ",
    title: "Why the atelier door still matters more than the lookbook.",
    excerpt:
      "After nine cities and dozens of fitting tables, the real story of a house is almost always written in chalk dust, light angles, and morning coffee.",
    leadQuote:
      "You only understand why a cuff turns just so once you see the window it was patterned beneath.",
    citySlug: "milan",
    image: "/images/burgundy-reading-flat-lay.jpg",
    featured: true,
    body: [
      "Every season produces thousands of lookbooks shot against interchangeable studio seamless paper. When removed from the humidity, language, and light that shaped a founder's decisions, garments begin to look eerily alikeâ€”as if design happens in a vacuum.",
      "Across nine citiesâ€”from Srinagar's quiet cedar rooms to Bangkok's sun-baked shophousesâ€”we chose never to ship a single box to a studio. Every portrait in The Fashion Library is filmed on location within the walls where the work is cut, dyed, or fitted.",
      "Once you stand beside a cutting table in Bern or wait out five o'clock monsoon rain in Assagao, proportion stops being an abstract trend word. It becomes an answer to temperature, stone corridors, bicycle commutes, and decades of local handcraft.",
    ],
  },
  {
    id: "j-02",
    slug: "morning-light-on-charoen-krung",
    category: "NOTES FROM THE ROAD",
    monthYear: "OCTOBER 2025",
    readingTime: "4 MIN READ",
    title: "Morning light on Charoen Krung, before the shutters lift.",
    excerpt:
      "Field dispatches from six Bangkok studios tucked above herb apothecaries and silk merchants.",
    leadQuote: "Bangkok teaches proportion through heat rather than minimalism.",
    citySlug: "bangkok",
    image: "/images/media_1795853636412_c9e9f14b.jpg",
    body: [
      "By half past seven, metal shutters begin rolling upward along Charoen Krung while steam rises from soy-milk carts outside heritage shophouses.",
      "Over ten days of filming six founders across Bangkok, the rhythm was unmistakable: unlined silk jackets cut wider through the blade, monochrome pleated silhouettes that hold shadow without clinging, and generational weaving houses quietly testing lighter weaves.",
    ],
  },
  {
    id: "j-03",
    slug: "what-founders-ask-when-nobody-is-recording",
    category: "THE UNPLANNED ADVISOR",
    monthYear: "OCTOBER 2025",
    readingTime: "5 MIN READ",
    title: "What founders ask once the microphone is packed away.",
    excerpt:
      "Notes from advisory tables in London, Dubai, and Mumbai on staying small without disappearing.",
    leadQuote: "Growth without memory turns an atelier into a warehouse.",
    citySlug: "paris",
    image: "/images/cue-1984-reference.jpg",
    body: [
      "Almost every conversation in our archive carries two halves: the public story of silhouette and origin, and the quieter reality of inventory, craft survival, and refusing premature scale.",
      "The houses that stay magnetic for decades share one habitâ€”they edit ruthlessly. Rather than chasing twelve deliveries a year, they allow a single textile or clasp to carry an entire point of view.",
    ],
  },
  {
    id: "j-04",
    slug: "twelve-stitches-per-centimetre-in-srinagar",
    category: "CRAFT",
    monthYear: "SEPTEMBER 2025",
    readingTime: "5 MIN READ",
    title: "Twelve stitches per centimetre under winter glass.",
    excerpt:
      "Inside Kashmiri needlework rooms where a single shawl outlives three fashion calendars.",
    leadQuote: "Patience is not slowness; it is density you can touch.",
    citySlug: "kashmir",
    image: "/images/film-noir.png",
    body: [
      "Hold an authentic Sozni shawl toward a north-facing Srinagar window and the reverse side reads almost as cleanly as the front.",
      "For Vien e Rose and Svelt, preserving master artisans means pacing orders around winter daylight rather than algorithmic demand peaks.",
    ],
  },
  {
    id: "j-05",
    slug: "conversation-with-raffaella-de-marquet",
    category: "CONVERSATIONS",
    monthYear: "AUGUST 2025",
    readingTime: "7 MIN READ",
    title: "Raffaella De Marquet on longevity beneath Bern's arcades.",
    excerpt:
      "Why Swiss precision and Italian leatherwork converged in one convertible silhouette.",
    leadQuote: "If a clasp clicks like a watch case, you treat the bag differently.",
    citySlug: "bern",
    image: "/images/founder-3.jpg",
    body: [
      "Sitting under Bern's stone vaults over espresso, Raffaella De Marquet laid three sample flaps across the table.",
      "Rather than persuading clients to buy five seasonal bags, her house built one timeless structure whose surface transforms effortlessly for decades.",
    ],
  },
  {
    id: "j-06",
    slug: "linen-rain-and-indigo-in-ubud",
    category: "NOTES FROM THE ROAD",
    monthYear: "AUGUST 2025",
    readingTime: "4 MIN READ",
    title: "Rainwater indigo and cedar drying racks in Ubud.",
    excerpt:
      "Three afternoons watching botanical pigments set along volcanic stone courtyards.",
    leadQuote: "Natural dye always remembers the afternoon it was dipped.",
    citySlug: "bali",
    image: "/images/founder-2.jpg",
    body: [
      "In Canggu and Ubud, rain stops conversation for twenty minutes every afternoon, drumming hard on terracotta before vanishing into steam.",
      "For RangoBali and Hormesis, that climate isn't sceneryâ€”it dictates leaf harvest schedules, oxidation speed, and every relaxed drape.",
    ],
  },
  {
    id: "j-07",
    slug: "why-shoes-decide-the-speed-of-a-city",
    category: "CRAFT",
    monthYear: "JULY 2025",
    readingTime: "5 MIN READ",
    title: "Wooden lasts, cobblestone, and why pace starts at the sole.",
    excerpt:
      "Stepping inside shoe parlours in Lucerne and Milan where footwear is built to be resoled.",
    leadQuote: "A stitched welt age-stamps every street you ever crossed.",
    citySlug: "lucerne",
    image: "/images/film-ivory.png",
    body: [
      "Compare how fast a street moves in sneakers versus Goodyear-welted leather. Footwear subtly scores posture, sound, and stride.",
      "Across Lucerne and Milan, cordwainers still keep beechwood lasts long enough to witness twenty years of repairs.",
    ],
  },
];

export const SHOPPING_GUIDES: ShoppingGuideEntry[] = [
  {
    code: "SG.01",
    cityCode: "CT.01",
    citySlug: "bangkok",
    cityName: "Bangkok",
    readingTime: "4 MIN READ",
    summary:
      "Independent shophouse ateliers along Charoen Krung, Chinatown ribbon stalls, and Bangkok's sharpest quiet tailoring rooms.",
    coverImage: "/images/media_1795853636412_c9e9f14b.jpg",
    addresses: [
      {
        no: "01",
        name: "Black Sugar Concept Space",
        neighbourhood: "Ladprao",
        whatToBuy: "Monochrome pleated tailoring & tea tasting",
        note: "Architectural garments staged beside single-estate roasted oolong.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Jim Thompson Surawong Flagship",
        neighbourhood: "Bang Rak",
        whatToBuy: "Handwoven Thai silk & archival scarves",
        note: "Essential stop for colour-fast northeastern silk textiles.",
      },
      {
        no: "03",
        name: "Stolen Stores",
        neighbourhood: "Silom Backlanes",
        whatToBuy: "Upcycled shirting & small-batch Thai labels",
        note: "Sunlight-filled warehouse curating emerging Bangkok voices.",
        featuredPartner: true,
      },
      {
        no: "04",
        name: "Sampheng Trim & Haberdashery",
        neighbourhood: "Chinatown",
        whatToBuy: "Vintage brass buttons, silk piping & trims",
        note: "Arrive before ten before wholesale alleys fill.",
      },
    ],
  },
  {
    code: "SG.02",
    cityCode: "CT.02",
    citySlug: "bali",
    cityName: "Bali",
    readingTime: "4 MIN READ",
    summary:
      "Botanical dye houses in Ubud, relaxed resort ateliers in Canggu, and handwoven Gianyar ikat worth crossing the island for.",
    coverImage: "/images/media_1795853636413_293bca8c.jpg",
    addresses: [
      {
        no: "01",
        name: "RangoBali Studio",
        neighbourhood: "Canggu",
        whatToBuy: "Block-printed resort shirts & indigo linen",
        note: "Small-run botanical prints made in-house.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Samara Resortwear Showroom",
        neighbourhood: "Ubud",
        whatToBuy: "Bias-cut resort dresses & raw gauze sets",
        note: "Weightless island silhouettes washed in soft rainwater.",
      },
      {
        no: "03",
        name: "Threads of Life",
        neighbourhood: "Ubud",
        whatToBuy: "Collector Indonesian ikat & natural dye textiles",
        note: "Museum-calibre weaving cooperative supporting regional weavers.",
      },
    ],
  },
  {
    code: "SG.03",
    cityCode: "CT.03",
    citySlug: "goa",
    cityName: "Goa",
    readingTime: "3 MIN READ",
    summary:
      "Portuguese villas converted into quiet linen ateliers, bespoke resort salons, and ceramic shops across Assagao and Fontainhas.",
    coverImage: "/images/media_1795853636410_7c47fe6f.jpg",
    addresses: [
      {
        no: "01",
        name: "Philu Martins Atelier",
        neighbourhood: "Assagao",
        whatToBuy: "Coastal silk separates & embroidered caftans",
        note: "By appointment inside an airy restored courtyard house.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Paperboat Collective",
        neighbourhood: "Sangolda",
        whatToBuy: "Indian handloom clothing & slow craft objects",
        note: "Thoughtful regional craft edit under tiled roofs.",
      },
      {
        no: "03",
        name: "Barefoot Gallery & CafÃ©",
        neighbourhood: "Panjim",
        whatToBuy: "Architectural cotton shirts & rare art books",
        note: "Best combined with late morning coffee in Fontainhas.",
      },
    ],
  },
  {
    code: "SG.04",
    cityCode: "CT.04",
    citySlug: "kashmir",
    cityName: "Kashmir",
    readingTime: "4 MIN READ",
    summary:
      "Multi-generation Pashmina workshops, contemporary mountain outerwear studios, and old-city walnut ateliers around Srinagar.",
    coverImage: "/images/media_1795853636425_7caebb14.png",
    addresses: [
      {
        no: "01",
        name: "Vien e Rose Salon",
        neighbourhood: "Srinagar",
        whatToBuy: "Sozni-embroidered Pashmina coats & wraps",
        note: "Collector pieces stitched over seasons.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Svelt Kashmir Atelier",
        neighbourhood: "Dal Lake Road",
        whatToBuy: "Minimalist cashmere outerwear & knit layers",
        note: "Modern silhouettes cut from unbleached highland wool.",
      },
      {
        no: "03",
        name: "Kani Guild Room",
        neighbourhood: "Rainawari",
        whatToBuy: "Spool-woven Kani heritage textiles",
        note: "Witness the wooden spool looms before selecting a shawl.",
      },
    ],
  },
  {
    code: "SG.05",
    cityCode: "CT.05",
    citySlug: "milan",
    cityName: "Milan",
    readingTime: "5 MIN READ",
    summary:
      "Hidden courtyard showrooms in Brera, master cordwainers near Via GesÃ¹, and Milan's sharpest independent knitwear counters.",
    coverImage: "/images/media_1795853636412_f0478e62.jpg",
    addresses: [
      {
        no: "01",
        name: "Its Milly Showroom",
        neighbourhood: "Brera",
        whatToBuy: "Tactile Italian knitwear & sculpted trousers",
        note: "Crisp Milanese proportion with playful knit texture.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Artioli Boutique",
        neighbourhood: "Via GesÃ¹",
        whatToBuy: "Hand-lasted Italian dress & leisure shoes",
        note: "Historic family shoemaking in the Quadrilatero.",
      },
      {
        no: "03",
        name: "Bergie Studio",
        neighbourhood: "Porta Venezia",
        whatToBuy: "Double-faced wool coats & minimal leather bags",
        note: "Ring the courtyard bell for fourth-floor fittings.",
        featuredPartner: true,
      },
    ],
  },
  {
    code: "SG.06",
    cityCode: "CT.06",
    citySlug: "paris",
    cityName: "Paris",
    readingTime: "4 MIN READ",
    summary:
      "Deadstock silk ateliers in the Haut-Marais, perfumers beneath Palais Royal arcades, and quiet independent tailors.",
    coverImage: "/images/media_1795853636419_aed1f5be.jpg",
    addresses: [
      {
        no: "01",
        name: "Rue de Turenne Workrooms",
        neighbourhood: "Haut-Marais",
        whatToBuy: "Deadstock French jacquard tailoring",
        note: "Numbered runs cut strictly from remaining mill rolls.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Galerie Vivienne Bookshop",
        neighbourhood: "2nd Arr.",
        whatToBuy: "Out-of-print couture monographs & plates",
        note: "Essential visual reference library for costume and pattern lovers.",
      },
      {
        no: "03",
        name: "Saint-Germain Glove & Scent Houses",
        neighbourhood: "6th Arr.",
        whatToBuy: "Unlined lambskin gloves & botanical extraits",
        note: "Tiny heritage storefronts unchanged for sixty years.",
      },
    ],
  },
  {
    code: "SG.07",
    cityCode: "CT.07",
    citySlug: "zurich",
    cityName: "Zurich",
    readingTime: "3 MIN READ",
    summary:
      "Swiss fine jewellers in Kreis 4, storm-tested technical coats, and design object rooms bordering the Limmat.",
    coverImage: "/images/film-cobalt.png",
    addresses: [
      {
        no: "01",
        name: "PavÃ© PavÃ© Workshop",
        neighbourhood: "Kreis 4",
        whatToBuy: "Architectural 18k gold & sculptural rings",
        note: "Daylight bench where custom stones are set on site.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Seefeld Textile Edit",
        neighbourhood: "Seefeld",
        whatToBuy: "Storm-sealed Swiss gabardine trenchcoats",
        note: "Uncompromising stitch precision for alpine drizzle.",
      },
      {
        no: "03",
        name: "Altstadt Paper & Bindery",
        neighbourhood: "Altstadt",
        whatToBuy: "Linen-bound field notebooks & brass pens",
        note: "Where our own city notes notebooks are sourced.",
      },
    ],
  },
  {
    code: "SG.08",
    cityCode: "CT.08",
    citySlug: "bern",
    cityName: "Bern",
    readingTime: "3 MIN READ",
    summary:
      "Sandstone arcade salons, modular Swiss-Italian leather bags, and quiet craftsmanship along Kramgasse.",
    coverImage: "/images/film-noir.png",
    addresses: [
      {
        no: "01",
        name: "De Marquet Flagship",
        neighbourhood: "Altstadt Arcades",
        whatToBuy: "Convertible Italian calfskin bags & flaps",
        note: "One architectural bag designed to adapt across decades.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Matte Knit & Mill Room",
        neighbourhood: "Mattequartier",
        whatToBuy: "Heavy merino fishermen sweaters & scarves",
        note: "Spun just upriver using alpine wool.",
      },
      {
        no: "03",
        name: "Kramgasse Antiquarian Prints",
        neighbourhood: "Kramgasse",
        whatToBuy: "Archival Swiss typography & textile plates",
        note: "Cellar stairs opening beneath vaulted limestone arches.",
      },
    ],
  },
  {
    code: "SG.09",
    cityCode: "CT.09",
    citySlug: "lucerne",
    cityName: "Lucerne",
    readingTime: "3 MIN READ",
    summary:
      "Bespoke footwear parlours, alpine wool weavers, and serene object rooms steps from Lake Lucerne.",
    coverImage: "/images/film-ivory.png",
    addresses: [
      {
        no: "01",
        name: "Mr Dapper Salon",
        neighbourhood: "Neustadt",
        whatToBuy: "Goodyear-welted dress shoes & bespoke care",
        note: "Hand-patinated calfskin fitted to individual lasts.",
        featuredPartner: true,
      },
      {
        no: "02",
        name: "Hirschmatt Leather Goods",
        neighbourhood: "Hirschmatt",
        whatToBuy: "Saddle-stitched belts & travel watch rolls",
        note: "Vegetable-tanned hides that darken slowly in daylight.",
      },
      {
        no: "03",
        name: "Old Town Silk & Wool Haberdashery",
        neighbourhood: "Old Town",
        whatToBuy: "Swiss embroidered collars & pocket squares",
        note: "Three floors of quietly kept alpine finishing.",
      },
    ],
  },
];

export const SITE_CONTACT = {
  email: "contact@the-fashion-library.com",
  whatsapp: "+41 44 580 19 84",
  basedIn: "London Â· Dubai Â· Mumbai Â· Filming worldwide.",
  socials: [
    { label: "Instagram", href: "https://instagram.com" },
    { label: "YouTube", href: "https://youtube.com" },
    { label: "Apple Podcasts", href: "https://podcasts.apple.com" },
    { label: "Substack", href: "https://substack.com" },
    { label: "LinkedIn", href: "https://linkedin.com" },
    { label: "Facebook", href: "https://facebook.com" },
  ],
};

export interface MediaAppearance {
  id: string;
  code: string;
  kind: "PRESS" | "CONVERSATIONS" | "MENTIONS" | "SCREENINGS";
  publication: string;
  title: string;
  date: string;
  cityName: string;
  summary: string;
  excerpt: string;
  image: string;
}

export const MEDIA_APPEARANCES: MediaAppearance[] = [
  {
    id: "m-01",
    code: "PR.01",
    kind: "PRESS",
    publication: "Wallpaper* City Dispatches",
    title: "Inside The Fashion Library's Nine-City Archive of Independent Ateliers",
    date: "NOVEMBER 2025",
    cityName: "London / Bangkok",
    summary:
      "A profile examining why Shalika Sharma trades seasonal fashion weeks for intimate, on-location founder films.",
    excerpt:
      "Rather than reducing regional designers to trend forecasts, The Fashion Library treats each city as an architectural and tactile textbook.",
    image: "/images/burgundy-reading-flat-lay.jpg",
  },
  {
    id: "m-02",
    code: "PR.02",
    kind: "CONVERSATIONS",
    publication: "Business of Craft Podcast",
    title: "Why Brevity and Location Change How Founders Speak",
    date: "OCTOBER 2025",
    cityName: "Dubai",
    summary:
      "An extended audio conversation on building an independent institution between luxury advisory and documentary cinema.",
    excerpt:
      "When you interview a shoemaker beside his wooden lasts in Lucerne, the conversation loses every rehearsed talking point.",
    image: "/images/founder.png",
  },
  {
    id: "m-03",
    code: "PR.03",
    kind: "SCREENINGS",
    publication: "Milan Design & Film Salon",
    title: "Letters From Elsewhere: Private Screening of Asian & Alpine Founder Films",
    date: "SEPTEMBER 2025",
    cityName: "Milan",
    summary:
      "Evening projection of selected short portraits from Bangkok, Kashmir, Bern, and Milan hosted for independent houses.",
    excerpt:
      "Sixteen-millimetre sensibility paired with unhurried founder narration across two continents.",
    image: "/images/media_1795853636412_f0478e62.jpg",
  },
  {
    id: "m-04",
    code: "PR.04",
    kind: "MENTIONS",
    publication: "Financial Times â€” How To Spend It Notes",
    title: "Quiet Address Books Worth Bookmarking Before Leaving for Southeast Asia",
    date: "AUGUST 2025",
    cityName: "Bangkok / Bali",
    summary:
      "Mentioning The Fashion Library's curated shopping guides for independent silk, botanical linen, and design spaces.",
    excerpt:
      "Every address is walked in personâ€”filtering out tourist spectacle in favour of working studios.",
    image: "/images/cue-1984-reference.jpg",
  },
];

export interface MicroFashionFilm {
  id: string;
  code: string;
  title: string;
  duration: string;
  citySlug: string;
  cityName: string;
  caption: string;
  image: string;
  platform: string;
}

export const MICRO_FASHION_FILMS: MicroFashionFilm[] = [
  {
    id: "mf-01",
    code: "MF.01",
    title: "Bangkok in Raw Silk & Evening Rain",
    duration: "00:48",
    citySlug: "bangkok",
    cityName: "Bangkok",
    caption: "A micro fashion film pacing Charoen Krung shophouses between tailored pleat study and canal ferry light.",
    image: "/images/founder.png",
    platform: "Instagram Reels Â· YouTube Shorts",
  },
  {
    id: "mf-02",
    code: "MF.02",
    title: "Arcades After Noon",
    duration: "00:54",
    citySlug: "bern",
    cityName: "Bern",
    caption: "Movement study beneath Bern's limestone arches pairing structured outerwear with Italian calfskin.",
    image: "/images/film-noir.png",
    platform: "Instagram Â· Substack",
  },
  {
    id: "mf-03",
    code: "MF.03",
    title: "Dal Lake Frost & Sozni",
    duration: "01:02",
    citySlug: "kashmir",
    cityName: "Kashmir",
    caption: "Early morning stillness over Kashmiri wool wraps, filmed between cedar houseboats and loom windows.",
    image: "/images/film-ivory.png",
    platform: "Instagram Â· YouTube",
  },
  {
    id: "mf-04",
    code: "MF.04",
    title: "Monsoon Linen Study",
    duration: "00:41",
    citySlug: "goa",
    cityName: "Goa",
    caption: "Unlined resort draping tested against sea wind and ochre laterite walls in Assagao.",
    image: "/images/film-cobalt.png",
    platform: "Instagram Â· Substack",
  },
];
