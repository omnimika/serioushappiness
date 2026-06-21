import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto flex max-w-6xl flex-col items-start px-4 py-24 sm:px-6">
      <p className="mb-4 text-xs uppercase tracking-[0.25em] text-accent">404</p>
      <h1 className="font-display text-5xl">Page not found</h1>
      <p className="mt-4 max-w-md text-muted-foreground">
        The page you are looking for does not exist or has been moved.
      </p>
      <Link
        href="/"
        className="mt-8 rounded-full border border-border px-5 py-2.5 text-sm transition-colors hover:bg-muted"
      >
        Back to home
      </Link>
    </div>
  );
}
