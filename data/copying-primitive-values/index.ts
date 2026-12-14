import type { LessonData } from "../types";
import { primitiveCopyDiagram } from "./diagrams";

export const copyingPrimitiveValuesData = {
  diagrams: [primitiveCopyDiagram],
  exercises: [],
  visualizations: [],
  playgrounds: [],
} satisfies LessonData;
