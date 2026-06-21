import Link from "next/link";

import type { BioSegment } from "@/lib/types";
import { cn } from "@/lib/utils";

type BioRichTextProps = {
  segments: BioSegment[];
  className?: string;
};

export function BioRichText({ segments, className }: BioRichTextProps) {
  return (
    <span className={className}>
      {segments.map((segment, index) => {
        if (segment.type === "text") {
          return <span key={index}>{segment.value}</span>;
        }

        const linkClass = cn(
          "text-accent underline-offset-4 transition-colors hover:underline",
        );

        if (segment.external === false) {
          return (
            <Link key={index} href={segment.href} className={linkClass}>
              {segment.label}
            </Link>
          );
        }

        return (
          <a
            key={index}
            href={segment.href}
            target="_blank"
            rel="noopener noreferrer"
            className={linkClass}
          >
            {segment.label}
          </a>
        );
      })}
    </span>
  );
}
