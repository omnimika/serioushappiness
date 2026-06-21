type TagListProps = {
  tags: string[];
};

export function TagList({ tags }: TagListProps) {
  if (tags.length === 0) return null;

  return (
    <ul className="flex flex-wrap gap-2">
      {tags.map((tag) => (
        <li
          key={tag}
          className="rounded-full border border-border px-2.5 py-1 text-xs uppercase tracking-wider text-muted-foreground"
        >
          {tag}
        </li>
      ))}
    </ul>
  );
}
