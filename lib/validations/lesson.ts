import { pageSchema } from "fumadocs-core/source/schema";
import { z } from "zod";

export const lessonSchema = pageSchema.extend({
  description: z.string().trim().min(1),
  order: z.number().int().positive(),
  outcomes: z.array(z.string().trim().min(1)).min(2).max(3),
  status: z.enum(["draft", "published"]).default("draft"),
  lastVerified: z.iso.date().optional(),
});

export type LessonMetadata = z.infer<typeof lessonSchema>;
