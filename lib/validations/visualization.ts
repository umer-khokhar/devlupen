import { z } from "zod";

export const visualizationStepSchema = z.object({
  line: z.number().int().positive().optional(),
  narration: z.string().trim().min(1),
  state: z.unknown(),
});

export const visualizationSchema = z.object({
  id: z.string().trim().min(1),
  renderer: z.enum(["flow", "stack"]),
  steps: z.array(visualizationStepSchema).min(1),
});

export type Visualization = z.infer<typeof visualizationSchema>;
export type VisualizationStep = z.infer<typeof visualizationStepSchema>;
