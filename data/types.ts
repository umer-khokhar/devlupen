import type {
  Exercise,
  Playground,
  StaticDiagram,
  Visualization,
} from "@/lib/validations";

/** Authored lesson data, referenced from MDX by id. */
export type LessonData = {
  diagrams: StaticDiagram[];
  exercises: Exercise[];
  visualizations: Visualization[];
  playgrounds: Playground[];
};

export const emptyLessonData: LessonData = {
  diagrams: [],
  exercises: [],
  visualizations: [],
  playgrounds: [],
};
