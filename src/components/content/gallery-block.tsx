"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback } from "react";

import { cn, encodePublicPath } from "@/lib/utils";

type GalleryBlockProps = {
  images: { src: string; alt: string; caption?: string }[];
};

export function GalleryBlock({ images }: GalleryBlockProps) {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  if (images.length === 0) return null;

  return (
    <div className="relative overflow-hidden rounded-2xl bg-muted">
      <div ref={emblaRef} className="overflow-hidden">
        <div className="flex">
          {images.map((image) => (
            <figure key={image.src} className="min-w-0 flex-[0_0_100%]">
              <div className="relative aspect-[16/10]">
                <Image
                  src={encodePublicPath(image.src)}
                  alt={image.alt}
                  fill
                  className="object-cover"
                  sizes="100vw"
                />
              </div>
              {image.caption ? (
                <figcaption className="px-4 py-3 text-sm text-muted-foreground">
                  {image.caption}
                </figcaption>
              ) : null}
            </figure>
          ))}
        </div>
      </div>

      {images.length > 1 ? (
        <>
          <button
            type="button"
            onClick={scrollPrev}
            className={cn(
              "absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2",
              "backdrop-blur transition-colors hover:bg-background",
            )}
            aria-label="Previous slide"
          >
            <ChevronLeft className="h-4 w-4" />
          </button>
          <button
            type="button"
            onClick={scrollNext}
            className={cn(
              "absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/80 p-2",
              "backdrop-blur transition-colors hover:bg-background",
            )}
            aria-label="Next slide"
          >
            <ChevronRight className="h-4 w-4" />
          </button>
        </>
      ) : null}
    </div>
  );
}
