import Link from "next/link";

import { ProjectCard } from "@/components/ui/project-card";
import { getAllProjects, getFeaturedProjects } from "@/lib/content";

export default function HomePage() {
  const featured = getFeaturedProjects();
  const allProjects = getAllProjects();
  const rest = allProjects.filter(
    (project) => !featured.some((item) => item.slug === project.slug),
  );

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-16 max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">
          Portfolio
        </p>
        <h1 className="font-display text-5xl leading-[1.05] sm:text-6xl">
          Vasily Beylin
        </h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Composer, sound producer, and artist. Film scores, underground culture,
          and experimental music — selected works and stories.
        </p>
      </section>

      {featured.length > 0 ? (
        <section className="mb-20 space-y-12">
          <div className="flex items-end justify-between gap-4">
            <h2 className="font-display text-3xl">Recent Projects</h2>
          </div>
          <div className="space-y-16">
            {featured.map((project) => (
              <ProjectCard key={project.slug} project={project} featured />
            ))}
          </div>
        </section>
      ) : null}

      <section className="space-y-10">
        <div className="flex items-end justify-between gap-4">
          <h2 className="font-display text-3xl">All projects</h2>
          <Link
            href="/music"
            className="text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Browse music →
          </Link>
        </div>
        <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-3">
          {rest.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </section>
    </div>
  );
}
