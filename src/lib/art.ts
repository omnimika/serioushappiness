import type { ArtWork } from "./types";

function galleryImages(
  folder: string,
  title: string,
  files: string[],
): ArtWork["images"] {
  return files.map((file, index) => ({
    src: `/art/${folder}/${file}`,
    alt: `${title} — ${index + 1}`,
  }));
}

const artmasksFiles = [
  "photo_2026-06-21 19.16.35.jpeg",
  "photo_2026-06-21 19.16.38.jpeg",
  "photo_2026-06-21 19.16.40.jpeg",
  "photo_2026-06-21 19.16.42.jpeg",
  "photo_2026-06-21 19.16.45.jpeg",
  "photo_2026-06-21 19.16.47.jpeg",
  "photo_2026-06-21 19.16.49.jpeg",
  "photo_2026-06-21 19.16.52.jpeg",
  "photo_2026-06-21 19.17.00.jpeg",
  "photo_2026-06-21 19.17.03.jpeg",
  "photo_2026-06-21 19.17.05.jpeg",
  "photo_2026-06-21 19.17.07.jpeg",
  "photo_2026-06-21 19.17.09.jpeg",
  "photo_2026-06-21 19.17.11.jpeg",
  "photo_2026-06-21 19.17.13.jpeg",
  "photo_2026-06-21 19.17.15.jpeg",
  "photo_2026-06-21 19.17.18.jpeg",
  "photo_2026-06-21 19.17.28.jpeg",
  "photo_2026-06-21 19.17.33.jpeg",
];

const spheresFiles = [
  "photo_2026-06-21 19.17.48.jpeg",
  "photo_2026-06-21 19.17.52.jpeg",
  "photo_2026-06-21 19.17.54.jpeg",
  "photo_2026-06-21 19.17.57.jpeg",
  "photo_2026-06-21 19.17.59.jpeg",
  "photo_2026-06-21 19.18.02.jpeg",
  "photo_2026-06-21 19.18.05.jpeg",
  "photo_2026-06-21 19.18.06.jpeg",
  "photo_2026-06-21 19.18.08.jpeg",
  "photo_2026-06-21 19.18.11.jpeg",
];

const artmasksImages = galleryImages("artmasks", "Art Masks", artmasksFiles);
const spheresImages = galleryImages("spheres", "Spheres", spheresFiles);

export const artWorks: ArtWork[] = [
  {
    id: "art-masks",
    title: "Art Masks",
    year: 2026,
    medium: "Sculpture / mixed media",
    description:
      "Series of mask objects — material experiments at the intersection of sound, ritual form, and visual art.",
    image: artmasksImages?.[0]?.src,
    images: artmasksImages,
  },
  {
    id: "spheres",
    title: "Spheres",
    year: 2026,
    medium: "Painting",
    description:
      "Spherical forms exploring texture, light, and physical presence as standalone visual works.",
    image: spheresImages?.[0]?.src,
    images: spheresImages,
  },
  {
    id: "cosmoscow-2021",
    title: "COSMOSCOW",
    year: 2021,
    medium: "Mixed media",
    venue: "EVDOKIMOV Gallery",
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

export function getArtWorkById(id: string): ArtWork | undefined {
  return artWorks.find((work) => work.id === id);
}
