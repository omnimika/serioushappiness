import type { Album } from "./types";

export const albums: Album[] = [
  {
    id: "twilight-lounge-2013",
    title: "Twilight Lounge vol. 1",
    subtitle: "AkmelikA",
    year: 2013,
    cover: "/albums/2013 Twilight Lounge pt.1/mp3/cover.jpg",
    description:
      "Debut release on Twilight Lounge Records — experimental electronics and atmospheric compositions.",
    tags: ["electronic", "ambient", "akmelika"],
    tracks: [
      {
        id: "tl-1",
        title: "#1",
        src: "/albums/2013 Twilight Lounge pt.1/mp3/AkmelikA - Twilight Lounge pt.1 - 01 #1.mp3",
      },
      {
        id: "tl-2",
        title: "#2",
        src: "/albums/2013 Twilight Lounge pt.1/mp3/AkmelikA - Twilight Lounge pt.1 - 02 #2.mp3",
      },
      {
        id: "tl-3",
        title: "#3",
        src: "/albums/2013 Twilight Lounge pt.1/mp3/AkmelikA - Twilight Lounge pt.1 - 03 #3.mp3",
      },
      {
        id: "tl-4",
        title: "#6-7",
        src: "/albums/2013 Twilight Lounge pt.1/mp3/AkmelikA - Twilight Lounge pt.1 - 04 #6-7.mp3",
      },
    ],
  },
  {
    id: "akmelika-2020",
    title: "AkmelikA",
    year: 2020,
    cover: "/albums/2020 Akmelika/mp3/ALBUM COVER.jpg",
    description:
      "Full-length album blending cinematic textures, krautrock grooves, and experimental pop.",
    tags: ["electronic", "krautrock", "akmelika"],
    tracks: [
      {
        id: "ak-1",
        title: "Sliding Along",
        src: "/albums/2020 Akmelika/mp3/01 Sliding Along.mp3",
      },
      {
        id: "ak-2",
        title: "Particles",
        src: "/albums/2020 Akmelika/mp3/02 Particles.mp3",
      },
      {
        id: "ak-3",
        title: "Surfing Jesus",
        src: "/albums/2020 Akmelika/mp3/03 Surfing Jesus.mp3",
      },
      {
        id: "ak-4",
        title: "Thriller",
        src: "/albums/2020 Akmelika/mp3/04 Thriller.mp3",
      },
      {
        id: "ak-5",
        title: "Puma",
        src: "/albums/2020 Akmelika/mp3/05 Puma.mp3",
      },
      {
        id: "ak-6",
        title: "Spooky Olive",
        src: "/albums/2020 Akmelika/mp3/06 Spooky Olive.mp3",
      },
      {
        id: "ak-7",
        title: "Afternoon",
        src: "/albums/2020 Akmelika/mp3/07 Afternoon.mp3",
      },
      {
        id: "ak-8",
        title: "Black Pearl",
        src: "/albums/2020 Akmelika/mp3/08 Black Pearl.mp3",
      },
    ],
  },
];

export function getAlbumById(id: string): Album | undefined {
  return albums.find((album) => album.id === id);
}

export function getAllAlbums(): Album[] {
  return albums;
}
