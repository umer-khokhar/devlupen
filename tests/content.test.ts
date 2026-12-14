import { readdirSync, readFileSync } from "node:fs";
import { basename, join, relative } from "node:path";
import { describe, expect, it } from "vitest";
import { parse } from "yaml";
import { lessonData } from "@/data";
import {
  diagramSchema,
  exerciseSchema,
  lessonSchema,
  playgroundSchema,
  visualizationSchema,
  type LessonMetadata,
} from "@/lib/validations";

const lessonsDir = join(process.cwd(), "content", "lessons");
const collectionKeys = ["diagrams", "exercises", "visualizations", "playgrounds"] as const;
const schemas = {
  diagrams: diagramSchema,
  exercises: exerciseSchema,
  visualizations: visualizationSchema,
  playgrounds: playgroundSchema,
};
const referenceCollections = {
  Exercise: "exercises",
  Visualization: "visualizations",
  Playground: "playgrounds",
  Mermaid: "diagrams",
} as const;
const referencePattern = /<(Exercise|Visualization|Playground|Mermaid)\s+id="([^"]+)"\s*\/>/g;

type LessonFile = {
  path: string;
  slug: string;
  source: string;
  body: string;
  metadata: LessonMetadata;
};

function findLessons(directory: string): string[] {
  return readdirSync(directory, { withFileTypes: true }).flatMap((entry) => {
    const path = join(directory, entry.name);
    if (entry.isDirectory()) return findLessons(path);
    return entry.name.endsWith(".mdx") ? [path] : [];
  });
}

function loadLessons(): LessonFile[] {
  return findLessons(lessonsDir).sort().map((path) => {
    const source = readFileSync(path, "utf8");
    const frontmatter = /^---\r?\n([\s\S]*?)\r?\n---(?:\r?\n|$)/.exec(source);
    if (!frontmatter) throw new Error(`${relative(process.cwd(), path)} has no frontmatter.`);

    const result = lessonSchema.safeParse(parse(frontmatter[1]));
    if (!result.success) {
      const issues = result.error.issues.map((issue) => `  - ${issue.path.join(".") || "(frontmatter)"}: ${issue.message}`);
      throw new Error(`${relative(process.cwd(), path)} has invalid frontmatter:\n${issues.join("\n")}`);
    }

    const slug = basename(path, ".mdx");
    return { path, slug, source, body: source.slice(frontmatter[0].length), metadata: result.data };
  });
}

const lessons = loadLessons();

describe("curriculum content", () => {
  it("has at least one lesson", () => {
    expect(lessons.length).toBeGreaterThan(0);
  });

  it("has unique lesson order values", () => {
    const orders = new Map<number, string>();
    const duplicates: string[] = [];
    for (const lesson of lessons) {
      const previous = orders.get(lesson.metadata.order);
      if (previous) duplicates.push(`${previous} and ${lesson.path} both use order ${lesson.metadata.order}`);
      orders.set(lesson.metadata.order, lesson.path);
    }
    expect(duplicates, duplicates.join("\n")).toEqual([]);
  });

  it.each(lessons.map((lesson) => [lesson.path, lesson]))(
    "resolves every MDX reference in %s",
    (_, lesson) => {
      const data = lessonData[lesson.slug];
      const problems: string[] = [];

      for (const [, tag, id] of lesson.body.matchAll(referencePattern)) {
        const collection = referenceCollections[tag as keyof typeof referenceCollections];
        const entries: { id: string }[] = data?.[collection] ?? [];
        if (!entries.some((entry) => entry.id === id)) {
          problems.push(`<${tag} id="${id}" /> has no matching ${collection} entry in data/${lesson.slug}/`);
        }
      }

      expect(problems, `${relative(process.cwd(), lesson.path)}:\n${problems.join("\n")}`).toEqual([]);
    },
  );
});

describe("lesson data", () => {
  it("belongs to a lesson and passes its schema", () => {
    const lessonSlugs = new Set(lessons.map((lesson) => lesson.slug));
    const problems: string[] = [];

    for (const [slug, data] of Object.entries(lessonData)) {
      if (!lessonSlugs.has(slug)) problems.push(`data/${slug}/ has no matching lesson MDX file`);
      const lesson = lessons.find((entry) => entry.slug === slug);
      const ids = new Map<string, string>();

      for (const key of collectionKeys) {
        for (const entry of data[key]) {
          const result = schemas[key].safeParse(entry);
          if (!result.success) {
            const issues = result.error.issues.map((issue) => `${issue.path.join(".") || "(data)"}: ${issue.message}`);
            problems.push(`data/${slug}/${key} entry "${entry.id}" is invalid: ${issues.join("; ")}`);
          }
          const previous = ids.get(entry.id);
          if (previous) problems.push(`data/${slug}/ reuses id "${entry.id}" in ${previous} and ${key}`);
          ids.set(entry.id, key);
        }
      }

      for (const exercise of data.exercises) {
        if (lesson && !lesson.metadata.outcomes.includes(exercise.outcome)) {
          problems.push(`data/${slug}/ exercise "${exercise.id}" maps to an outcome the lesson does not declare: ${exercise.outcome}`);
        }
      }
    }

    expect(problems, problems.join("\n")).toEqual([]);
  });
});
