"use client";

import { useAudio } from "@/components/player/audio-provider";
import { AlbumLinerNotes } from "@/components/music/album-liner-notes";
import { TrackListItem } from "@/components/music/track-list-item";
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
      {album.linerNotes ? (
        <div className="rounded-2xl border border-border/60 bg-card px-4 py-5 sm:px-6">
          <AlbumLinerNotes album={album} />
        </div>
      ) : null}
      <div className="overflow-hidden rounded-2xl border border-border/60 bg-card">
        <div className="border-b border-border/60 px-4 py-3">
          <p className="text-sm font-medium">Tracklist</p>
        </div>
        <ol className="divide-y divide-border/60">
          {album.tracks.map((track, index) => (
            <TrackListItem
              key={track.id}
              track={track}
              index={index}
              albumId={album.id}
              onPlay={() => playAlbum(album.id, index)}
            />
          ))}
        </ol>
      </div>
    </div>
  );
}
