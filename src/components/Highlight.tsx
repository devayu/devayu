import { cn } from "@/lib/utils";

// Renders inline editorial accents:
// - **phrase** -> real metrics & key facts, set in bold sounding blue (.flow)
// - ~~phrase~~ -> personal asides / inner voice, set in handwritten water blue (.voice)
export function plainText(text: string): string {
  return text.replace(/\*\*([^*]+)\*\*/g, "$1").replace(/~~([^~]+)~~/g, "$1");
}

export default function Highlight({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return text.split(/(\*\*[^*]+\*\*|~~[^~]+~~)/g).map((part, i) => {
    if (part.startsWith("**") && part.endsWith("**")) {
      return (
        <strong key={i} className={cn("flow", className)}>
          {part.slice(2, -2)}
        </strong>
      );
    }
    if (part.startsWith("~~") && part.endsWith("~~")) {
      return (
        <em key={i} className="voice">
          {part.slice(2, -2)}
        </em>
      );
    }
    return part;
  });
}
