import Link from "next/link";
import Image from "next/image";

import { TagList } from "@/components/ui/tag-list";
import type { Project } from "@/lib/types";
import { encodePublicPath, formatDate } from "@/lib/utils";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={
        featured
          ? "group grid gap-6 md:grid-cols-[1.2fr_1fr] md:items-center"
          : "group"
      }
    >
      <Link href={`/projects/${project.slug}`} className="block overflow-hidden rounded-2xl bg-muted">
        <div className={featured ? "relative aspect-[16/10]" : "relative aspect-[4/3]"}>
          <Image
            src={encodePublicPath(project.cover)}
            alt={project.title}
            fill
            className="object-cover transition-transform duration-500 group-hover:scale-[1.03]"
            sizes={featured ? "(max-width: 768px) 100vw, 60vw" : "(max-width: 768px) 100vw, 33vw"}
          />
        </div>
      </Link>

      <div className={featured ? "space-y-4" : "mt-4 space-y-3"}>
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <time dateTime={project.publishedAt}>{formatDate(project.publishedAt)}</time>
        </div>
        <Link href={`/projects/${project.slug}`} className="block space-y-2">
          <h2
            className={
              featured
                ? "font-display text-3xl leading-tight transition-opacity group-hover:opacity-80 md:text-4xl"
                : "font-display text-2xl leading-tight transition-opacity group-hover:opacity-80"
            }
          >
            {project.title}
          </h2>
          {project.subtitle ? (
            <p className="text-muted-foreground">{project.subtitle}</p>
          ) : null}
        </Link>
        <p className="text-sm leading-relaxed text-muted-foreground">{project.description}</p>
        <TagList tags={project.tags} />
      </div>
    </article>
  );
}
