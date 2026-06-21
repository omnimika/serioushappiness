"use client";

import { ChevronDown, Pause, Play, ScrollText } from "lucide-react";
import { useState } from "react";

import { useAudio } from "@/components/player/audio-provider";
import { TrackDetails } from "@/components/music/track-details";
import { hasTrackDetails } from "@/lib/track-meta";
import type { Track } from "@/lib/types";
import { cn } from "@/lib/utils";

type TrackListItemProps = {
  track: Track;
  index: number;
  albumId: string;
  onPlay: () => void;
};

export function TrackListItem({ track, index, albumId, onPlay }: TrackListItemProps) {
  const { currentTrack, isPlaying, togglePlay } = useAudio();
  const [expanded, setExpanded] = useState(false);

  const isActive =
    currentTrack?.id === track.id && currentTrack?.album.id === albumId;
  const isCurrentPlaying = isActive && isPlaying;
  const hasDetails = hasTrackDetails(track);

  const handlePlay = () => {
    if (isActive) {
      togglePlay();
      return;
    }
    onPlay();
  };

  return (
    <li className={cn(isActive && "bg-accent/5")}>
      <div className="flex items-center gap-2 px-4 py-3">
        <button
          type="button"
          onClick={handlePlay}
          className="flex min-w-0 flex-1 items-center gap-3 text-left transition-colors hover:opacity-80"
        >
          <span
            className={cn(
              "w-8 shrink-0 text-xs tabular-nums",
              isActive ? "text-accent" : "text-muted-foreground",
            )}
          >
            {(index + 1).toString().padStart(2, "0")}
          </span>
          <span className={cn("flex-1 text-sm", isActive && "font-medium text-foreground")}>
            {track.title}
          </span>
          <span className="shrink-0 text-muted-foreground">
            {isCurrentPlaying ? (
              <Pause className="h-3.5 w-3.5" />
            ) : (
              <Play className="h-3.5 w-3.5" />
            )}
          </span>
        </button>

        {hasDetails ? (
          <button
            type="button"
            onClick={() => setExpanded((prev) => !prev)}
            aria-expanded={expanded}
            aria-label={expanded ? "Hide lyrics and credits" : "Show lyrics and credits"}
            className={cn(
              "rounded-full p-2 text-muted-foreground transition-colors hover:bg-muted hover:text-foreground",
              expanded && "bg-muted text-accent",
            )}
          >
            {expanded ? (
              <ChevronDown className="h-4 w-4 rotate-180 transition-transform" />
            ) : (
              <ScrollText className="h-4 w-4" />
            )}
          </button>
        ) : null}
      </div>

      {expanded && hasDetails ? (
        <div className="border-t border-border/40 bg-muted/10 px-4 py-5 sm:px-8">
          <TrackDetails track={track} variant="inline" />
        </div>
      ) : null}
    </li>
  );
}
