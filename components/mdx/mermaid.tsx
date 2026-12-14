"use client";

import dynamic from "next/dynamic";
import { getDiagram } from "@/data";
import { DiagramBoundary } from "./diagram-boundary";

const MermaidRenderer = dynamic(() => import("./mermaid-renderer"), {
  ssr: false,
  loading: () => (
    <div className="grid h-80 place-items-center text-sm text-text-muted" role="status">
      Loading diagram…
    </div>
  ),
});

export function Mermaid({ id }: { id: string }) {
  const diagram = getDiagram(id);

  if (!diagram) {
    throw new Error(`Unknown authored diagram: ${id}`);
  }

  return (
    <figure className="not-prose my-8 rounded-xl border border-border bg-surface p-4">
      <DiagramBoundary>
        <MermaidRenderer diagram={diagram} />
      </DiagramBoundary>
      <figcaption className="mt-4 text-sm leading-relaxed text-text-secondary">
        {diagram.description}
      </figcaption>
    </figure>
  );
}
