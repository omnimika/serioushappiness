import ReactMarkdown from "react-markdown";

type TextBlockProps = {
  markdown: string;
};

export function TextBlock({ markdown }: TextBlockProps) {
  return (
    <div className="prose prose-invert max-w-none prose-p:leading-relaxed prose-a:text-accent prose-strong:text-foreground">
      <ReactMarkdown>{markdown}</ReactMarkdown>
    </div>
  );
}
