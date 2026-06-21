"use client";

import Image from "next/image";
import { Play } from "lucide-react";

import { useAudio } from "@/components/player/audio-provider";
import type { Album } from "@/lib/types";
import { cn, encodePublicPath } from "@/lib/utils";

type AlbumCardProps = {
  album: Album;
  className?: string;
};

export function AlbumCard({ album, className }: AlbumCardProps) {
  const { playAlbum, currentTrack, isPlaying } = useAudio();
  const isCurrentAlbum = currentTrack?.album.id === album.id;

  return (
    <article
      className={cn(
        "group overflow-hidden rounded-2xl border border-border/60 bg-card transition-colors hover:border-border",
        className,
      )}
    >
      <div className="relative aspect-square overflow-hidden bg-muted">
        <Image
          src={encodePublicPath(album.cover)}
          alt={album.title}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
          sizes="(max-width: 768px) 100vw, 25vw"
        />
        <button
          type="button"
          onClick={() => playAlbum(album.id)}
          className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors group-hover:bg-black/40"
          aria-label={`Play ${album.title}`}
        >
          <span className="flex h-14 w-14 translate-y-2 items-center justify-center rounded-full bg-foreground text-background opacity-0 transition-all group-hover:translate-y-0 group-hover:opacity-100">
            <Play className="h-5 w-5 fill-current" />
          </span>
        </button>
        {isCurrentAlbum && isPlaying ? (
          <span className="absolute left-3 top-3 rounded-full bg-accent px-2 py-1 text-[10px] uppercase tracking-wider text-accent-foreground">
            Now playing
          </span>
        ) : null}
      </div>

      <div className="space-y-2 p-4">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-display text-xl">{album.title}</h3>
          <span className="text-sm text-muted-foreground">{album.year}</span>
        </div>
        {album.subtitle ? (
          <p className="text-sm text-muted-foreground">{album.subtitle}</p>
        ) : null}
        {album.description ? (
          <p className="text-sm leading-relaxed text-muted-foreground">{album.description}</p>
        ) : null}
      </div>
    </article>
  );
}
