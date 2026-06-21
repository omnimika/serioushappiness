export type ContentBlock =
  | { type: "text"; markdown: string }
  | { type: "heading"; level: 2 | 3 | 4; text: string }
  | {
      type: "gallery";
      images: { src: string; alt: string; caption?: string }[];
    }
  | { type: "album"; albumId: string }
  | { type: "youtube"; videoId: string; title?: string }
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
};

export type Album = {
  id: string;
  title: string;
  subtitle?: string;
  year: number;
  cover: string;
  description?: string;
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
  description?: string;
};

export type BioSection = {
  title: string;
  items: string[];
};
