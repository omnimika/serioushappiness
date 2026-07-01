import type { BioSegment, BioSection } from "./types";

const t = (value: string): BioSegment => ({ type: "text", value });
const l = (label: string, href: string, external = true): BioSegment => ({
  type: "link",
  label,
  href,
  external,
});

export const bioSections: BioSection[] = [
  {
    title: "Education",
    items: [
      [t("Gymnasium 1513 (extensive German language)")],
      [t("Lomonosov Moscow State University (magister in law)")],
      [t("Agranovskaya & Partners 2011–2013 (junior, corporate)")],
      [t("Young Creative Entrepreneurs Awards by British Council (Nominee) 2013")],
    ],
  },
  {
    title: "Ypsilon Moscow Club / Venue (2012–2018)",
    items: [
      [
        l("Ypsilon Moscow", "/projects/ypsilon-moscow", false),
        t(" — founder, CEO, manager, HR, technical director, sound engineer, bartender"),
      ],
      [
        t("One of the most influential underground venues in Moscow throughout 2013–2019 — 1000+ gigs, 4000+ parties"),
      ],
      [
        t("Hosted "),
        l("Kid Koala", "https://kidkoala.com"),
        t(", Eric Copeland, Sun Araw, "),
        l("Shortparis", "https://shortparis.bandcamp.com"),
        t(", "),
        l("Spasibo", "https://spasiboband.bandcamp.com"),
        t(", "),
        l("::vtol::", "https://vtol.cc"),
        t(", and hundreds of local artists"),
      ],
    ],
  },
  {
    title: "Technical Contractor — Audio",
    items: [
      [
        l("STRELKA Institute & Bar", "https://barstrelka.com"),
        t(" (technical contractor, audio)"),
      ],
      [t("Наука и Искусство (technical contractor, audio)")],
      [
        l("PEREDELKINO Dom Tvorchestva", "https://pro-peredelkino.org/residency2020"),
        t(" (technical contractor, audio) 2020"),
      ],
      [t("IZI Assembly (Industry of Sound Art Assembly) 2017 — education assembly (speaker)")],
    ],
  },
  {
    title: "Labels & Production",
    items: [
      [t("Avant Records (2010)")],
      [t("YpsiloN Records (2011–2018)")],
      [t("STEREO MANSION / Nikitskaya Records (2015–2017)")],
      [t("Twilight Lounge Records (2018 — present)")],
    ],
  },
  {
    title: "Recording Engineer",
    items: [
      [
        l("Spasibo", "https://spasiboband.bandcamp.com/album/v-somneniyah"),
        t(" — "),
        l("V SOMNENIYAH", "https://spasiboband.bandcamp.com/album/v-somneniyah"),
      ],
      [
        l("Lucidvox", "https://lucidvoxband.bandcamp.com/album/-"),
      ],
      [
        l("EEVA", "https://eeva.bandcamp.com/album/--2"),
      ],
      [
        l("MARZAHN", "https://marzahnmarzahn.bandcamp.com/album/1"),
      ],
      [t("and others…")],
    ],
  },
  {
    title: "Sound Producer",
    items: [
      [l("EEVA", "https://eeva.bandcamp.com/album/7")],
      [l("Jars", "https://jars.bandcamp.com/album/jars")],
      [l("Glintshake", "https://glintshake.bandcamp.com/album/nano-banana"), t(" — Nano Banana")],
      [t("1/2 Orchestra (HalfLive!)")],
      [l("USSSY", "https://usssy.bandcamp.com/album/naghma"), t(" — Naghma")],
      [t("WET RED — Into the Wild (2020)")],
      [l("Hellspin", "https://hellspin.bandcamp.com/album/hellspin-ep")],
      [l("Spasibo", "https://spasiboband.bandcamp.com/album/spasibo")],
      [
        l("Midnite Cobras — Boiler Room", "https://www.youtube.com/watch?v=19x7QZzjLeg"),
      ],
    ],
  },
  {
    title: "Composer — Documentaries & Film",
    items: [
      [
        l("Pavlov's Mammoth", "/projects/pavlovs-mammoth", false),
        t(" (2020) for Ataman Production — "),
        l("Kinopoisk", "https://www.kinopoisk.ru/film/4493182/"),
      ],
      [
        l("Chess Pride", "https://skfo-chess.ru/dokumentalnyj-film-chess-pride-nepomnyashhij-kramnik-grishhuk-amsterdam-levitov-chess-week-2019/"),
        t(" (2022) for Ataman Production"),
      ],
      [
        l("Cardboard Media", "/projects/cardboard-media", false),
        t(" for Yandex — "),
        l("AdForum", "https://www.adforum.com/creative-work/ad/player/34649236/cardboard-media/yandex-retail-marketplace"),
        t(", "),
        l("ADC Awards", "https://www.oneclub.org/awards/adcawards/-award/42847/cardboard-media"),
      ],
      [t("The Man (2024) for Sarah Vinitz Foundation")],
      [t("EPIC.NOW (2025) Michelin restaurant VR dining experience OST")],
      [t("Silvia Nani (2025) - music for Sketches of Argentina ")],
    ],
  },
  {
    title: "Advertising",
    items: [
      [
        l("Abrau-Durso TV commercial", "https://www.youtube.com/watch?v=--ulsBHbkrc&list=LL&index=9"),
        t(" (2020)"),
      ],
    ],
  },
  {
    title: "Band — AkmelikA",
    items: [
      [l("akmelika.com", "https://akmelika.com")],
      [
        l("Twilight Lounge vol. 1", "/music", false),
        t(" (2013)"),
      ],
      [
        l("AkmelikA", "/projects/akmelika-2020", false),
        t(" (2020)"),
      ],
      [t("AkmelikA — Rocks (2024)")],
      [t("AkmelikA — singles + unreleased (2024)")],
      [
        l("BEATFILM FESTIVAL 2020", "https://beatfilmfestival.ru/movies/priklyuchenie"),
      ],
      [t("Jagermeister Indie (Music) Awards 2017")],
    ],
  },
  {
    title: "Art & Videography",
    items: [
      [t("Mississippi Landscapes — videography")],
      [
        l("COSMOSCOW", "/art", false),
        t(" — EVDOKIMOV Gallery (2021)"),
      ],
    ],
  },
];

export const bioIntro = `Vasily Beylin is a Moscow-based composer, sound producer, recording engineer, and artist. 
Over two decades he has shaped the city's underground music scene — from founding the legendary Ypsilon venue 
to scoring documentaries and commercials, producing landmark Russian indie records, and releasing music as AkmelikA.`;
