import type { ArtWork } from "./types";

export const artWorks: ArtWork[] = [
  {
    id: "cosmoscow-2021",
    title: "COSMOSCOW",
    year: 2021,
    medium: "Mixed media",
    venue: "EVDOKIMOV Gallery",
    image: "/albums/2020 Akmelika/mp3/ALBUM COVER.jpg",
    description:
      "Exhibition presentation at COSMOSCOW contemporary art fair, EVDOKIMOV Gallery booth.",
  },
  {
    id: "mississippi-landscapes",
    title: "Mississippi Landscapes",
    year: 2020,
    medium: "Video / photography",
    description: "Videography series exploring American Southern landscapes.",
  },
];

export function getAllArtWorks(): ArtWork[] {
  return artWorks;
}
