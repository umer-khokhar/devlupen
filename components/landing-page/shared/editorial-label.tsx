import type { EditorialLabelProps } from "./editorial-label.types";

export function EditorialLabel({ label }: EditorialLabelProps) {
  return (
    <p className="mb-4 text-xs leading-snug font-medium text-(--accent-text)">
      {label}
    </p>
  );
}
