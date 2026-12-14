import type { StaticDiagram } from "@/lib/validations";
import { emptyLessonData, type LessonData } from "./types";
import { copyingPrimitiveValuesData } from "./copying-primitive-values";

/** Keyed by MDX file name without its extension. */
export const lessonData: Record<string, LessonData> = {
  "copying-primitive-values": copyingPrimitiveValuesData,
};

export function getLessonData(slug: string): LessonData {
  return lessonData[slug] ?? emptyLessonData;
}

export function getDiagram(id: string): StaticDiagram | undefined {
  for (const data of Object.values(lessonData)) {
    const diagram = data.diagrams.find((entry) => entry.id === id);
    if (diagram) return diagram;
  }
}
