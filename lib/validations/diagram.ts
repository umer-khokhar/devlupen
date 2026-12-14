import { z } from "zod";

export const diagramSchema = z.object({
  id: z.string().trim().min(1),
  label: z.string().trim().min(1),
  description: z.string().trim().min(1),
  chart: z.string().trim().min(1),
});

export type StaticDiagram = z.infer<typeof diagramSchema>;
