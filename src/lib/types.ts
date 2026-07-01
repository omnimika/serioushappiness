export type ContentBlock =
  | { type: "text"; markdown: string }
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | {
      type: "gallery";
      images: { src: string; alt: string; caption?: string }[];
    }
  | { type: "album"; albumId: string }
  | { type: "youtube"; videoId: string; title?: string }
  | {
      type: "videos";
      videos: { src: string; title: string; poster?: string; number?: string }[];
    }
  | { type: "table"; headers: string[]; rows: string[][] };

export type Project = {
  slug: string;
  title: string;
  subtitle?: string;
  description: string;
  cover: string;
  tags: string[];
  publishedAt: string;
  featured?: boolean;
  blocks: ContentBlock[];
};

export type Track = {
  id: string;
  title: string;
  src: string;
  duration?: string;
  lyrics?: string;
  credits?: string;
};

export type Album = {
  id: string;
  title: string;
  subtitle?: string;
  year: number;
  cover: string;
  description?: string;
  linerNotes?: string;
  tags?: string[];
  tracks: Track[];
};

export type ArtWork = {
  id: string;
  title: string;
  year: number;
  medium?: string;
  venue?: string;
  image?: string;
  images?: { src: string; alt: string; caption?: string }[];
  description?: string;
};

export type BioSegment =
  | { type: "text"; value: string }
  | { type: "link"; label: string; href: string; external?: boolean };

export type BioSection = {
  title: string;
  items: BioSegment[][];
};
