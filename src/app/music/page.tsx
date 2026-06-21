"use client";

import { Play } from "lucide-react";

import { useAudio } from "@/components/player/audio-provider";
import { AlbumCard } from "@/components/ui/album-card";
import { getAllAlbums } from "@/lib/music";

export default function MusicPage() {
  const albums = getAllAlbums();
  const { playAlbum } = useAudio();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-12 max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">Music</p>
        <h1 className="font-display text-5xl leading-tight">Albums</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Releases as AkmelikA and Twilight Lounge Records. Use the global player
          to listen while browsing the site.
        </p>
      </section>

      <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {albums.map((album) => (
          <AlbumCard key={album.id} album={album} />
        ))}
      </div>

      <section className="mt-16 space-y-6">
        <h2 className="font-display text-3xl">All tracks</h2>
        <div className="overflow-hidden rounded-2xl border border-border/60">
          {albums.map((album) => (
            <div key={album.id} className="border-b border-border/60 last:border-b-0">
              <div className="bg-muted/30 px-4 py-3">
                <p className="font-medium">
                  {album.title}
                  {album.subtitle ? ` — ${album.subtitle}` : ""}{" "}
                  <span className="text-muted-foreground">({album.year})</span>
                </p>
              </div>
              <ol>
                {album.tracks.map((track, index) => (
                  <li key={track.id}>
                    <button
                      type="button"
                      onClick={() => playAlbum(album.id, index)}
                      className="flex w-full items-center gap-3 px-4 py-3 text-left transition-colors hover:bg-muted/40"
                    >
                      <span className="w-8 text-xs text-muted-foreground">
                        {(index + 1).toString().padStart(2, "0")}
                      </span>
                      <span className="flex-1 text-sm">{track.title}</span>
                      <Play className="h-3.5 w-3.5 text-muted-foreground" />
                    </button>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}
