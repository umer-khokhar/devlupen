import { createFromSource } from "fumadocs-core/search/server";
import { curriculum } from "@/lib/curriculum";

export const { GET } = createFromSource(curriculum);
