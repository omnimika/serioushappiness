import type { Metadata } from "next";
import { Mail, Globe } from "lucide-react";

export const metadata: Metadata = {
  title: "Contacts",
  description: "Get in touch with Vasily Beylin for commissions and collaborations.",
};

export default function ContactsPage() {
  return (
    <div className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
      <section className="mb-12 max-w-3xl">
        <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">Contacts</p>
        <h1 className="font-display text-5xl leading-tight">Get in touch</h1>
        <p className="mt-4 text-lg leading-relaxed text-muted-foreground">
          Available for film scoring, sound production, recording, and creative
          collaborations.
        </p>
      </section>

      <div className="grid gap-6 md:grid-cols-2">
        <article className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
          <Mail className="mb-4 h-5 w-5 text-accent" />
          <h2 className="mb-2 font-display text-2xl">Email</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            For commissions, licensing, and press inquiries.
          </p>
          <a
            href="mailto:candelay1968@gmail.com"
            className="text-accent underline-offset-4 hover:underline"
          >
            candelay1968@gmail.com
          </a>
        </article>

        <article className="rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
          <Globe className="mb-4 h-5 w-5 text-accent" />
          <h2 className="mb-2 font-display text-2xl">AkmelikA</h2>
          <p className="mb-4 text-sm text-muted-foreground">
            Band project, releases, and live bookings.
          </p>
          <a
            href="https://akmelika.com"
            target="_blank"
            rel="noopener noreferrer"
            className="text-accent underline-offset-4 hover:underline"
          >
            akmelika.com
          </a>
        </article>
      </div>

      <section className="mt-12 rounded-2xl border border-border/60 bg-card p-6 sm:p-8">
        <h2 className="mb-4 font-display text-2xl">Services</h2>
        <ul className="grid gap-3 text-muted-foreground sm:grid-cols-2">
          <li>Film & documentary scoring</li>
          <li>Advertising & brand sound</li>
          <li>Recording engineering</li>
          <li>Sound production & mixing</li>
          <li>Live venue consulting</li>
          <li>Label releases — Twilight Lounge Records</li>
        </ul>
      </section>
    </div>
  );
}
