import type { Album } from "@/lib/types";
import { cn } from "@/lib/utils";

type AlbumLinerNotesProps = {
  album: Pick<Album, "title" | "linerNotes">;
  className?: string;
};

export function AlbumLinerNotes({ album, className }: AlbumLinerNotesProps) {
  if (!album.linerNotes?.trim()) return null;

  return (
    <section className={cn("space-y-3", className)} aria-label={`About ${album.title}`}>
      <h3 className="text-xs uppercase tracking-[0.2em] text-accent">Album notes</h3>
      <div className="space-y-4 text-sm leading-relaxed text-muted-foreground">
        {album.linerNotes.split("\n\n").map((paragraph) => (
          <p key={paragraph.slice(0, 40)} className="whitespace-pre-line">
            {paragraph}
          </p>
        ))}
      </div>
    </section>
  );
}
