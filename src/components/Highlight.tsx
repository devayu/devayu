import { cn } from "@/lib/utils";

// Renders text with **phrases** emphasised: the real numbers, set as flowing water (.flow).
export default function Highlight({
  text,
  className,
}: {
  text: string;
  className?: string;
}) {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith("**") ? (
      <strong key={i} className={cn("flow", className)}>
        {part.slice(2, -2)}
      </strong>
    ) : (
      part
    )
  );
}
