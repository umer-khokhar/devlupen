import type { MermaidConfig } from "mermaid";

// Resolve the shared tokens rather than maintaining a second library palette.
export function getDiagramTheme(element: HTMLElement): MermaidConfig {
  const styles = getComputedStyle(element);
  const token = (name: string) => styles.getPropertyValue(name).trim();

  return {
    startOnLoad: false,
    securityLevel: "strict",
    theme: "base",
    look: "classic",
    suppressErrorRendering: true,
    fontFamily: styles.fontFamily,
    themeVariables: {
      primaryColor: token("--lesson-surface-secondary"),
      primaryTextColor: token("--lesson-text-primary"),
      primaryBorderColor: token("--lesson-border-strong"),
      lineColor: token("--lesson-text-secondary"),
      secondaryColor: token("--lesson-surface"),
      tertiaryColor: token("--lesson-surface"),
      clusterBkg: token("--lesson-surface"),
      clusterBorder: token("--lesson-border"),
      titleColor: token("--lesson-text-primary"),
      edgeLabelBackground: token("--lesson-surface"),
    },
    flowchart: { htmlLabels: false, useMaxWidth: true },
  };
}
