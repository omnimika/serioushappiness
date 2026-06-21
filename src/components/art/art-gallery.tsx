"use client";

import useEmblaCarousel from "embla-carousel-react";
import Image from "next/image";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { useCallback, useEffect, useState } from "react";

import { cn, encodePublicPath } from "@/lib/utils";

type GalleryImage = {
  src: string;
  alt: string;
  caption?: string;
};

type ArtGalleryProps = {
  images: GalleryImage[];
  title: string;
  className?: string;
};

export function ArtGallery({ images, title, className }: ArtGalleryProps) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "start" });
  const [thumbRef, thumbApi] = useEmblaCarousel({
    containScroll: "keepSnaps",
    dragFree: true,
    align: "start",
  });

  const scrollPrev = useCallback(() => emblaApi?.scrollPrev(), [emblaApi]);
  const scrollNext = useCallback(() => emblaApi?.scrollNext(), [emblaApi]);

  const scrollTo = useCallback(
    (index: number) => {
      emblaApi?.scrollTo(index);
      thumbApi?.scrollTo(index);
    },
    [emblaApi, thumbApi],
  );

  useEffect(() => {
    if (!emblaApi) return;

    const onSelect = () => {
      const index = emblaApi.selectedScrollSnap();
      setSelectedIndex(index);
      thumbApi?.scrollTo(index);
    };

    emblaApi.on("select", onSelect);
    onSelect();

    return () => {
      emblaApi.off("select", onSelect);
    };
  }, [emblaApi, thumbApi]);

  if (images.length === 0) return null;

  return (
    <div className={cn("space-y-3", className)}>
      <div className="relative overflow-hidden rounded-2xl bg-muted">
        <div ref={emblaRef} className="overflow-hidden">
          <div className="flex">
            {images.map((image, index) => (
              <figure key={image.src} className="min-w-0 flex-[0_0_100%]">
                <div className="relative aspect-[4/3] sm:aspect-[16/10]">
                  <Image
                    src={encodePublicPath(image.src)}
                    alt={image.alt}
                    fill
                    className="object-contain bg-black/20"
                    sizes="(max-width: 768px) 100vw, 896px"
                    priority={index === 0}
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
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-2.5 backdrop-blur transition-colors hover:bg-background"
              aria-label="Previous image"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={scrollNext}
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-background/85 p-2.5 backdrop-blur transition-colors hover:bg-background"
              aria-label="Next image"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <div className="absolute bottom-3 right-3 rounded-full bg-background/85 px-2.5 py-1 text-xs tabular-nums backdrop-blur">
              {selectedIndex + 1} / {images.length}
            </div>
          </>
        ) : null}
      </div>

      {images.length > 1 ? (
        <div ref={thumbRef} className="overflow-hidden">
          <div className="flex gap-2">
            {images.map((image, index) => (
              <button
                key={image.src}
                type="button"
                onClick={() => scrollTo(index)}
                aria-label={`View ${title} image ${index + 1}`}
                aria-current={selectedIndex === index}
                className={cn(
                  "relative h-16 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-all sm:h-20 sm:w-20",
                  selectedIndex === index
                    ? "border-accent opacity-100"
                    : "border-transparent opacity-55 hover:opacity-85",
                )}
              >
                <Image
                  src={encodePublicPath(image.src)}
                  alt=""
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
