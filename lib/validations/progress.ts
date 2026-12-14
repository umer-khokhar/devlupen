import { z } from "zod";

export const PROGRESS_VERSION = 1;
export const PROGRESS_STORAGE_KEY = `devlupen:progress:v${PROGRESS_VERSION}`;

export const progressSchema = z.object({
  version: z.literal(PROGRESS_VERSION),
  completed: z.record(z.string().trim().min(1), z.iso.datetime()),
});

export type Progress = z.infer<typeof progressSchema>;
