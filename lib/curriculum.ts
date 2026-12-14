import { loader } from "fumadocs-core/source";
import { defineDocs } from "fumadocs-mdx/macro";
import { lessonSchema } from "@/lib/validations/lesson";

export const lessons = defineDocs({
  dir: "content/lessons",
  docs: { schema: lessonSchema },
});

export const curriculum = loader({
  baseUrl: "/learn",
  source: lessons.toFumadocsSource(),
});

export async function getLessonMarkdown(slug: string[]) {
  "use cache";
  return (await curriculum.getPage(slug)?.data.getText("raw")) ?? "";
}
