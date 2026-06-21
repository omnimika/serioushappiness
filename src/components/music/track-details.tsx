"use client";

import { useState } from "react";

import { parseCreditLines } from "@/lib/track-meta";
import type { Track } from "@/lib/types";
import { cn } from "@/lib/utils";

type TrackDetailsProps = {
  track: Pick<Track, "title" | "lyrics" | "credits">;
  variant?: "panel" | "inline";
  className?: string;
  defaultTab?: "lyrics" | "credits";
};

export function TrackDetails({
  track,
  variant = "inline",
  className,
  defaultTab = "lyrics",
}: TrackDetailsProps) {
  const hasLyrics = Boolean(track.lyrics?.trim());
  const hasCredits = Boolean(track.credits?.trim());
  const [activeTab, setActiveTab] = useState<"lyrics" | "credits">(
    defaultTab === "credits" && hasCredits ? "credits" : "lyrics",
  );

  if (!hasLyrics && !hasCredits) return null;

  const showTabs = hasLyrics && hasCredits;
  const tab = showTabs ? activeTab : hasLyrics ? "lyrics" : "credits";
  const creditLines = hasCredits ? parseCreditLines(track.credits!) : [];

  return (
    <div className={cn("space-y-4", className)}>
      {showTabs ? (
        <div
          role="tablist"
          aria-label="Track details"
          className="flex gap-1 rounded-full border border-border/60 bg-muted/30 p-1"
        >
          {hasLyrics ? (
            <TabButton
              active={tab === "lyrics"}
              onClick={() => setActiveTab("lyrics")}
              label="Lyrics"
            />
          ) : null}
          {hasCredits ? (
            <TabButton
              active={tab === "credits"}
              onClick={() => setActiveTab("credits")}
              label="Credits"
            />
          ) : null}
        </div>
      ) : (
        <p className="text-xs uppercase tracking-[0.2em] text-accent">
          {tab === "lyrics" ? "Lyrics" : "Credits"}
        </p>
      )}

      {tab === "lyrics" && hasLyrics ? (
        <div
          role="tabpanel"
          className={cn(
            variant === "panel"
              ? "font-display text-lg leading-relaxed italic text-foreground/90 sm:text-xl sm:leading-loose"
              : "font-display text-base leading-relaxed italic text-foreground/90 sm:text-lg sm:leading-loose",
          )}
        >
          <p className="whitespace-pre-line">{track.lyrics}</p>
        </div>
      ) : null}

      {tab === "credits" && hasCredits ? (
        <ul
          role="tabpanel"
          className="divide-y divide-border/40 rounded-xl border border-border/40 bg-muted/20"
        >
          {creditLines.map((credit) => (
            <li
              key={`${credit.name}-${credit.role}`}
              className="flex flex-col gap-0.5 px-4 py-3 sm:flex-row sm:items-baseline sm:justify-between sm:gap-4"
            >
              <span className="text-sm font-medium text-foreground">{credit.name}</span>
              {credit.role ? (
                <span className="text-sm text-muted-foreground sm:text-right">{credit.role}</span>
              ) : null}
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
}

function TabButton({
  active,
  onClick,
  label,
}: {
  active: boolean;
  onClick: () => void;
  label: string;
}) {
  return (
    <button
      type="button"
      role="tab"
      aria-selected={active}
      onClick={onClick}
      className={cn(
        "flex-1 rounded-full px-4 py-1.5 text-xs uppercase tracking-[0.15em] transition-colors",
        active
          ? "bg-background text-foreground shadow-sm"
          : "text-muted-foreground hover:text-foreground",
      )}
    >
      {label}
    </button>
  );
}
