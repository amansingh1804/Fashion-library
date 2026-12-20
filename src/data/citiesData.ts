import type { CityEntry } from "./archiveData";

const makePlaceholderCity = (cfg: {
  code: string;
  slug: string;
  name: string;
  tagline: string;
  walkthroughBody: string;
  neighborhoods: string[];
  heroImage?: string;
}): CityEntry => {
  const upper = cfg.name.toUpperCase();
  return {
    code: cfg.code,
    slug: cfg.slug,
    name: cfg.name,
    tagline: cfg.tagline,
    walkthroughTitle: `A walk through ${cfg.name}.`,
    walkthroughBody: cfg.walkthroughBody,
    walkthroughDuration: "1 MIN · VISUAL ESSAY",
    neighborhoods: cfg.neighborhoods,
    heroImage: cfg.heroImage,
    cityNotesImage: undefined,
    craftIntro: `[Craft, textile or atelier story from ${cfg.name} — placeholder.]`,
    craftPlates: [
      {
        plateNo: "PLATE 01",
        format: "CRAFT FILM OR PHOTO",
        title: `[Craft story · ${cfg.name}]`,
        note: `[Craft notes dispatch for ${cfg.name} — placeholder.]`,
      },
      {
        plateNo: "PLATE 02",
        format: "CRAFT FILM OR PHOTO",
        title: `[Atelier study · ${cfg.name}]`,
        note: `[Archival craft plate for ${cfg.name} — placeholder.]`,
      },
    ],
    peopleIntro:
      "A stranger draws a card. One question on style, answered without rehearsal.",
    people: [
      {
        index: "01",
        question: `[The question on their chit · ${cfg.name}]`,
        answer: `[Street portrait response — placeholder]`,
        person: `${cfg.name} · 01`,
        district: cfg.neighborhoods[0] || cfg.name,
      },
      {
        index: "02",
        question: `[The question on their chit · ${cfg.name}]`,
        answer: `[Street portrait response — placeholder]`,
        person: `${cfg.name} · 02`,
        district: cfg.neighborhoods[1] || cfg.name,
      },
      {
        index: "03",
        question: `[The question on their chit · ${cfg.name}]`,
        answer: `[Street portrait response — placeholder]`,
        person: `${cfg.name} · 03`,
        district: cfg.neighborhoods[0] || cfg.name,
      },
      {
        index: "04",
        question: `[The question on their chit · ${cfg.name}]`,
        answer: `[Street portrait response — placeholder]`,
        person: `${cfg.name} · 04`,
        district: cfg.neighborhoods[1] || cfg.name,
      },
    ],
    postcards: [
      {
        code: `PC.01 — ${upper}`,
        cityLabel: cfg.neighborhoods[0] || cfg.name,
        line: `[One line, as written on the card]`,
      },
      {
        code: `PC.02 — ${upper}`,
        cityLabel: cfg.neighborhoods[1] || cfg.name,
        line: `[One line, as written on the card]`,
      },
      {
        code: `PC.03 — ${upper}`,
        cityLabel: cfg.neighborhoods[0] || cfg.name,
        line: `[One line, as written on the card]`,
      },
      {
        code: `PC.04 — ${upper}`,
        cityLabel: cfg.neighborhoods[1] || cfg.name,
        line: `[One line, as written on the card]`,
      },
    ],
  };
};

export const CITIES: CityEntry[] = [
  makePlaceholderCity({
    code: "CT.01",
    slug: "seoul",
    name: "Seoul",
    tagline: "Field notes · Botanical dyeing and architectural tailoring.",
    walkthroughBody:
      "Hannam-dong studios bridging centuries-old botanical hanbok dyeing with avant-garde architectural suiting.",
    neighborhoods: ["HANNAM-DONG", "BUKCHON"],
    heroImage:
      "https://images.unsplash.com/photo-1538485399081-7191377e8241?auto=format&fit=crop&w=1200&q=80",
  }),
  makePlaceholderCity({
    code: "CT.02",
    slug: "madrid",
    name: "Madrid",
    tagline: "Field notes · Atelier millinery and sculptural form.",
    walkthroughBody:
      `[Editorial walkthrough on Madrid — notes and visual essay placeholder.]`,
    neighborhoods: ["SALAMANCA", "CHAMBERÍ"],
  }),
  makePlaceholderCity({
    code: "CT.03",
    slug: "milan",
    name: "Milan",
    tagline: "Field notes · Artisanal looms and archival pattern cuts.",
    walkthroughBody:
      `[Editorial walkthrough on Milan — notes and visual essay placeholder.]`,
    neighborhoods: ["BRERA", "CINQUE VIE"],
  }),
  makePlaceholderCity({
    code: "CT.04",
    slug: "paris",
    name: "Paris",
    tagline: "Field notes · Hidden salons and understated luxury.",
    walkthroughBody:
      "Hidden salons off Boulevard Saint-Germain, preserving tactile couture craft away from commercial runway spectacles.",
    neighborhoods: ["SAINT-GERMAIN", "HAUT-MARAIS"],
    heroImage:
      "https://images.unsplash.com/photo-1502602898657-3e91760cbb34?auto=format&fit=crop&w=1200&q=80",
  }),
  makePlaceholderCity({
    code: "CT.05",
    slug: "hong-kong",
    name: "Hong Kong",
    tagline: "Field notes · Brushwork tailoring and modern craft.",
    walkthroughBody:
      `[Editorial walkthrough on Hong Kong — notes and visual essay placeholder.]`,
    neighborhoods: ["CENTRAL", "SHEUNG WAN"],
  }),
  makePlaceholderCity({
    code: "CT.06",
    slug: "goa",
    name: "Goa",
    tagline: "Field notes · Sustainable silks and natural earth dyes.",
    walkthroughBody:
      `[Editorial walkthrough on Goa — notes and visual essay placeholder.]`,
    neighborhoods: ["ASSAGAO", "FONTAINHAS"],
  }),
];
