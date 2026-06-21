"use client";

import Image from "next/image";
import {
  ChevronDown,
  Pause,
  Play,
  ScrollText,
  SkipBack,
  SkipForward,
} from "lucide-react";
import { useEffect, useState } from "react";

import { TrackDetails } from "@/components/music/track-details";
import { useAudio } from "@/components/player/audio-provider";
import { hasTrackDetails } from "@/lib/track-meta";
import { cn, encodePublicPath } from "@/lib/utils";

function formatTime(seconds: number): string {
  if (!Number.isFinite(seconds)) return "0:00";
  const mins = Math.floor(seconds / 60);
  const secs = Math.floor(seconds % 60);
  return `${mins}:${secs.toString().padStart(2, "0")}`;
}

export function GlobalPlayer() {
  const {
    currentTrack,
    isPlaying,
    progress,
    duration,
    togglePlay,
    playNext,
    playPrevious,
    seek,
  } = useAudio();

  const [detailsOpen, setDetailsOpen] = useState(false);
  const hasDetails = currentTrack ? hasTrackDetails(currentTrack) : false;

  useEffect(() => {
    if (!hasDetails) {
      setDetailsOpen(false);
    }
  }, [currentTrack?.id, hasDetails]);

  useEffect(() => {
    const root = document.documentElement;
    if (!currentTrack) {
      root.style.setProperty("--player-offset", "0px");
      return;
    }

    const offset = detailsOpen ? "min(52vh, 28rem)" : "4.75rem";
    root.style.setProperty("--player-offset", offset);

    return () => {
      root.style.setProperty("--player-offset", "0px");
    };
  }, [currentTrack, detailsOpen]);

  if (!currentTrack) return null;

  const progressPercent = duration > 0 ? (progress / duration) * 100 : 0;

  return (
    <div
      className={cn(
        "fixed inset-x-0 bottom-0 z-50 border-t border-border/60 bg-background/95 backdrop-blur-md",
        "pb-[env(safe-area-inset-bottom)]",
      )}
    >
      {detailsOpen && hasDetails ? (
        <div className="border-b border-border/40">
          <div className="player-scroll mx-auto max-h-[min(52vh,28rem)] max-w-6xl overflow-y-auto px-4 py-5 sm:px-6">
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <p className="text-xs uppercase tracking-[0.2em] text-accent">Now playing</p>
                <h2 className="mt-1 font-display text-2xl leading-tight sm:text-3xl">
                  {currentTrack.title}
                </h2>
                <p className="mt-1 text-sm text-muted-foreground">
                  {currentTrack.album.title} · {currentTrack.album.year}
                </p>
              </div>
              <button
                type="button"
                onClick={() => setDetailsOpen(false)}
                className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                aria-label="Close lyrics and credits"
              >
                <ChevronDown className="h-4 w-4" />
              </button>
            </div>
            <TrackDetails key={currentTrack.id} track={currentTrack} variant="panel" />
          </div>
        </div>
      ) : null}

      <div
        className="absolute inset-x-0 top-0 h-0.5 bg-muted"
        role="presentation"
      >
        <div
          className="h-full bg-accent transition-[width] duration-150"
          style={{ width: `${progressPercent}%` }}
        />
      </div>

      <div className="mx-auto flex max-w-6xl items-center gap-3 px-4 py-3 sm:gap-4 sm:px-6">
        <div className="flex min-w-0 flex-1 items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-md bg-muted">
            <Image
              src={encodePublicPath(currentTrack.album.cover)}
              alt={currentTrack.album.title}
              fill
              className="object-cover"
              sizes="48px"
            />
          </div>
          <button
            type="button"
            onClick={() => hasDetails && setDetailsOpen((prev) => !prev)}
            disabled={!hasDetails}
            className={cn(
              "min-w-0 text-left transition-opacity",
              hasDetails ? "hover:opacity-80" : "cursor-default",
            )}
            aria-expanded={detailsOpen}
            aria-label={
              hasDetails
                ? detailsOpen
                  ? "Hide lyrics and credits"
                  : "Show lyrics and credits"
                : undefined
            }
          >
            <p className="truncate text-sm font-medium">{currentTrack.title}</p>
            <p className="truncate text-xs text-muted-foreground">
              {currentTrack.album.title} · {currentTrack.album.year}
            </p>
          </button>
        </div>

        <div className="flex items-center gap-1 sm:gap-2">
          {hasDetails ? (
            <button
              type="button"
              onClick={() => setDetailsOpen((prev) => !prev)}
              className={cn(
                "rounded-full p-2 transition-colors sm:inline-flex",
                detailsOpen
                  ? "bg-muted text-accent"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
              aria-expanded={detailsOpen}
              aria-label={detailsOpen ? "Hide lyrics and credits" : "Show lyrics and credits"}
            >
              <ScrollText className="h-4 w-4" />
            </button>
          ) : null}

          <button
            type="button"
            onClick={playPrevious}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Previous track"
          >
            <SkipBack className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={togglePlay}
            className="rounded-full bg-foreground p-2.5 text-background transition-opacity hover:opacity-90"
            aria-label={isPlaying ? "Pause" : "Play"}
          >
            {isPlaying ? (
              <Pause className="h-4 w-4 fill-current" />
            ) : (
              <Play className="h-4 w-4 fill-current" />
            )}
          </button>
          <button
            type="button"
            onClick={playNext}
            className="rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
            aria-label="Next track"
          >
            <SkipForward className="h-4 w-4" />
          </button>
        </div>

        <div className="hidden min-w-[120px] items-center gap-2 text-xs text-muted-foreground md:flex">
          <span>{formatTime(progress)}</span>
          <input
            type="range"
            min={0}
            max={duration || 100}
            value={progress}
            onChange={(event) => seek(Number(event.target.value))}
            className="h-1 w-24 cursor-pointer accent-accent"
            aria-label="Seek"
          />
          <span>{formatTime(duration)}</span>
        </div>
      </div>
    </div>
  );
}
