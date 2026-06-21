type YoutubeBlockProps = {
  videoId: string;
  title?: string;
};

export function YoutubeBlock({ videoId, title }: YoutubeBlockProps) {
  return (
    <figure className="overflow-hidden rounded-2xl border border-border/60 bg-card">
      <div className="relative aspect-video">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}`}
          title={title ?? "YouTube video"}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 h-full w-full"
        />
      </div>
      {title ? (
        <figcaption className="px-4 py-3 text-sm text-muted-foreground">{title}</figcaption>
      ) : null}
    </figure>
  );
}
