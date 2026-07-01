import { AlbumBlock } from "@/components/content/album-block";
import { GalleryBlock } from "@/components/content/gallery-block";
import { TableBlock } from "@/components/content/table-block";
import { TextBlock } from "@/components/content/text-block";
import { VideoGalleryBlock } from "@/components/content/video-gallery-block";
import { YoutubeBlock } from "@/components/content/youtube-block";
import type { ContentBlock } from "@/lib/types";
import { cn } from "@/lib/utils";

type ContentRendererProps = {
  blocks: ContentBlock[];
  className?: string;
};

export function ContentRenderer({ blocks, className }: ContentRendererProps) {
  return (
    <div className={cn("space-y-8", className)}>
      {blocks.map((block, index) => {
        switch (block.type) {
          case "text":
            return <TextBlock key={index} markdown={block.markdown} />;
          case "heading":
            if (block.level === 2) {
              return (
                <h2 key={index} className="font-display text-3xl">
                  {block.text}
                </h2>
              );
            }
            if (block.level === 3) {
              return (
                <h3 key={index} className="font-display text-2xl">
                  {block.text}
                </h3>
              );
            }
            return (
              <h4 key={index} className="font-display text-xl">
                {block.text}
              </h4>
            );
          case "gallery":
            return <GalleryBlock key={index} images={block.images} />;
          case "album":
            return <AlbumBlock key={index} albumId={block.albumId} />;
          case "youtube":
            return (
              <YoutubeBlock
                key={index}
                videoId={block.videoId}
                title={block.title}
              />
            );
          case "videos":
            return <VideoGalleryBlock key={index} videos={block.videos} />;
          case "table":
            return (
              <TableBlock
                key={index}
                headers={block.headers}
                rows={block.rows}
              />
            );
          default:
            return null;
        }
      })}
    </div>
  );
}
