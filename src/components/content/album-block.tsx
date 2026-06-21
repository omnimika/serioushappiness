"use client";

import { Play } from "lucide-react";

import { useAudio } from "@/components/player/audio-provider";
import { AlbumCard } from "@/components/ui/album-card";
import { getAlbumById } from "@/lib/music";

type AlbumBlockProps = {
  albumId: string;
};

export function AlbumBlock({ albumId }: AlbumBlockProps) {
  const { playAlbum } = useAudio();
  const album = getAlbumById(albumId);

  if (!album) {
    return (
      <p className="rounded-xl border border-dashed border-border px-4 py-6 text-sm text-muted-foreground">
        Album not found: {albumId}
      </p>
    );
  }

  return (
    <div className="space-y-4">
      <AlbumCard album={album} />
      <div className="rounded-2xl border border-border/60 bg-card">
        <div className="border-b border-border/60 px-4 py-3">
          <p className="text-sm font-medium">Tracklist</p>
        </div>
        <ol className="divide-y divide-border/60">
          {album.tracks.map((track, index) => (
            <li key={track.id}>
              <button
                type="button"
                onClick={() => playAlbum(album.id, index)}
                className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/50"
              >
                <span className="w-6 text-xs text-muted-foreground">
                  {(index + 1).toString().padStart(2, "0")}
                </span>
                <span className="flex-1 text-sm">{track.title}</span>
                <Play className="h-3.5 w-3.5 text-muted-foreground" />
              </button>
            </li>
          ))}
        </ol>
      </div>
    </div>
  );
}
