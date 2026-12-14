import { z } from "zod";

export const playgroundSchema = z.object({
  id: z.string().trim().min(1),
  code: z.string().min(1),
  instruction: z.string().trim().min(1),
});

export type Playground = z.infer<typeof playgroundSchema>;
