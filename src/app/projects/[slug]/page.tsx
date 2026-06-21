import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";

import { ContentRenderer } from "@/components/content/content-renderer";
import { TagList } from "@/components/ui/tag-list";
import { getAllProjectSlugs, getProjectBySlug } from "@/lib/content";
import { encodePublicPath, formatDate } from "@/lib/utils";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.title,
    description: project.description,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  return (
    <article className="mx-auto max-w-4xl px-4 py-12 sm:px-6">
      <header className="mb-10 space-y-6">
        <div className="flex items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted-foreground">
          <time dateTime={project.publishedAt}>{formatDate(project.publishedAt)}</time>
        </div>
        <div className="space-y-3">
          <h1 className="font-display text-5xl leading-tight">{project.title}</h1>
          {project.subtitle ? (
            <p className="text-xl text-muted-foreground">{project.subtitle}</p>
          ) : null}
        </div>
        <p className="text-lg leading-relaxed text-muted-foreground">{project.description}</p>
        <TagList tags={project.tags} />
      </header>

      <div className="relative mb-12 aspect-[16/10] overflow-hidden rounded-2xl bg-muted">
        <Image
          src={encodePublicPath(project.cover)}
          alt={project.title}
          fill
          className="object-cover"
          priority
          sizes="(max-width: 896px) 100vw, 896px"
        />
      </div>

      <ContentRenderer blocks={project.blocks} />
    </article>
  );
}
