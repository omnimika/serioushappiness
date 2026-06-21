import type { Metadata } from "next";
import Link from "next/link";
import { Download, FileText } from "lucide-react";

import { BioRichText } from "@/components/bio/bio-rich-text";
import { bioIntro, bioSections } from "@/lib/bio";

export const metadata: Metadata = {
  title: "Bio",
  description: "Biography and CV of Vasily Beylin — composer, producer, and artist.",
};

export default function BioPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-12 max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">Bio</p>
        <h1 className="font-display text-5xl leading-tight">Vasily Beylin</h1>
        <p className="mt-6 text-lg leading-relaxed text-muted-foreground">{bioIntro}</p>
      </section>

      <section className="mb-12 grid gap-4 sm:grid-cols-2">
        <a
          href="/CV.pdf"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-5 transition-colors hover:border-border"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
            <FileText className="h-5 w-5 text-accent" />
          </span>
          <div>
            <p className="font-medium">View CV (PDF)</p>
            <p className="text-sm text-muted-foreground">Open in browser</p>
          </div>
        </a>
        <a
          href="/CV.pdf"
          download="Vasily-Beylin-CV.pdf"
          className="flex items-center gap-4 rounded-2xl border border-border/60 bg-card p-5 transition-colors hover:border-border"
        >
          <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-muted">
            <Download className="h-5 w-5 text-accent" />
          </span>
          <div>
            <p className="font-medium">Download CV</p>
            <p className="text-sm text-muted-foreground">PDF format</p>
          </div>
        </a>
      </section>

      <section className="space-y-10">
        {bioSections.map((section) => (
          <article
            key={section.title}
            className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8"
          >
            <h2 className="mb-4 font-display text-2xl">{section.title}</h2>
            <ul className="space-y-2 text-muted-foreground">
              {section.items.map((item, index) => (
                <li key={index} className="leading-relaxed">
                  <BioRichText segments={item} />
                </li>
              ))}
            </ul>
          </article>
        ))}
      </section>

      <p className="mt-10 text-sm text-muted-foreground">
        Full details available in the{" "}
        <Link href="/CV.pdf" className="text-accent underline-offset-4 hover:underline">
          downloadable CV
        </Link>
        .
      </p>
    </div>
  );
}
