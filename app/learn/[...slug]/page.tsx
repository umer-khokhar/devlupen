import type { Metadata } from "next";
import { Suspense } from "react";
import { notFound } from "next/navigation";
import { createRelativeLink } from "fumadocs-ui/mdx";
import { curriculum, getLessonMarkdown } from "@/lib/curriculum";
import { getMDXComponents } from "@/components/mdx";
import { LessonDocument } from "@/components/lesson/lesson-document";
import Loading from "../loading";

export default function Page(props: PageProps<"/learn/[...slug]">) {
  return (
    <Suspense fallback={<Loading />}>
      <LessonPage {...props} />
    </Suspense>
  );
}

async function LessonPage({ params }: PageProps<"/learn/[...slug]">) {
  const { slug } = await params;
  const page = curriculum.getPage(slug);
  if (!page) notFound();
  const { body: MDX, toc } = await page.data.load();
  const markdown = await getLessonMarkdown(slug);

  return (
    <LessonDocument metadata={page.data} toc={toc} markdown={markdown}>
      <MDX components={getMDXComponents({ a: createRelativeLink(curriculum, page) })} />
    </LessonDocument>
  );
}

export function generateStaticParams() {
  return curriculum.generateParams();
}

export async function generateMetadata({ params }: PageProps<"/learn/[...slug]">): Promise<Metadata> {
  const { slug } = await params;
  const page = curriculum.getPage(slug);
  if (!page) notFound();
  return {
    title: `${page.data.title} | Devlupen`,
    description: page.data.description,
    robots: page.data.status === "draft" ? { index: false, follow: false } : undefined,
  };
}
