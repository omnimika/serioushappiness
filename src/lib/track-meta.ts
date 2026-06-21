import type { Track } from "./types";

export function hasTrackDetails(track: Pick<Track, "lyrics" | "credits">): boolean {
  return Boolean(track.lyrics?.trim() || track.credits?.trim());
}

export function parseCreditLines(credits: string): { name: string; role: string }[] {
  return credits
    .split("\n")
    .map((line) => line.trim())
    .filter(Boolean)
    .map((line) => {
      const separator = line.indexOf(" — ");
      if (separator === -1) {
        return { name: line, role: "" };
      }
      return {
        name: line.slice(0, separator),
        role: line.slice(separator + 3),
      };
    });
}
