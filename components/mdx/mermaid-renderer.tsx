"use client";

import { useEffect, useId, useRef, useState } from "react";
import { useTheme } from "fumadocs-ui/provider/base";
import { getDiagramTheme } from "@/lib/diagram-theme";
import type { StaticDiagram } from "@/lib/validations/diagram";

export default function MermaidRenderer({
  diagram,
}: {
  diagram: StaticDiagram;
}) {
  const container = useRef<HTMLDivElement>(null);
  const id = useId().replace(/[^a-zA-Z0-9]/g, "");
  const { resolvedTheme } = useTheme();
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let cancelled = false;
    const element = container.current;
    if (!element) return;

    async function renderDiagram() {
      try {
        const mermaid = (await import("mermaid")).default;
        if (cancelled || !element) return;
        mermaid.initialize(getDiagramTheme(element));
        const { svg } = await mermaid.render(`diagram-${id}`, diagram.chart);
        if (!cancelled) {
          // Authored diagrams only; Mermaid's strict mode sanitizes rendered SVG.
          element.innerHTML = svg;
        }
      } catch {
        if (!cancelled) {
          console.error("Could not render authored diagram", diagram.id);
          setFailed(true);
        }
      }
    }

    void renderDiagram();
    return () => {
      cancelled = true;
    };
  }, [diagram, id, resolvedTheme]);

  if (failed) {
    return (
      <p className="flex h-80 items-center text-sm text-text-secondary" role="status">
        Couldn&apos;t load this diagram. Read the description below.
      </p>
    );
  }

  return (
    <div
      ref={container}
      role="img"
      aria-label={diagram.label}
      className="flex h-80 items-center justify-center overflow-hidden [&_svg]:max-h-full [&_svg]:max-w-full"
    />
  );
}
