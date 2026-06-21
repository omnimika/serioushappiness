import type { Metadata } from "next";
import Image from "next/image";

import { ArtGallery } from "@/components/art/art-gallery";
import { getAllArtWorks } from "@/lib/art";
import { cn, encodePublicPath } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Art",
  description: "Artworks and visual projects by Vasily Beylin.",
};

export default function ArtPage() {
  const works = getAllArtWorks();

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-12 max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">Art</p>
        <h1 className="font-display text-5xl leading-tight">Visual works</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Exhibition projects, sculpture, videography, and visual experiments alongside
          musical practice.
        </p>
      </section>

      <div className="grid gap-10 md:grid-cols-2">
        {works.map((work) => {
          const hasGallery = Boolean(work.images?.length);

          return (
            <article
              key={work.id}
              className={cn(
                "overflow-hidden rounded-2xl border border-border/60 bg-card",
                hasGallery && "md:col-span-2",
              )}
            >
              {hasGallery ? (
                <div className="p-4 sm:p-6">
                  <ArtGallery images={work.images!} title={work.title} />
                </div>
              ) : work.image ? (
                <div className="relative aspect-[4/3] bg-muted">
                  <Image
                    src={encodePublicPath(work.image)}
                    alt={work.title}
                    fill
                    className="object-cover"
                    sizes="(max-width: 768px) 100vw, 50vw"
                  />
                </div>
              ) : (
                <div className="flex aspect-[4/3] items-center justify-center bg-muted text-sm text-muted-foreground">
                  Visual documentation coming soon
                </div>
              )}

              <div className="space-y-2 border-t border-border/60 p-6">
                <div className="flex items-baseline justify-between gap-4">
                  <h2 className="font-display text-2xl">{work.title}</h2>
                  <span className="text-sm text-muted-foreground">{work.year}</span>
                </div>
                {work.venue ? (
                  <p className="text-sm text-accent">{work.venue}</p>
                ) : null}
                {work.medium ? (
                  <p className="text-sm text-muted-foreground">{work.medium}</p>
                ) : null}
                {work.description ? (
                  <p className="text-sm leading-relaxed text-muted-foreground">
                    {work.description}
                  </p>
                ) : null}
              </div>
            </article>
          );
        })}
      </div>
    </div>
  );
}
