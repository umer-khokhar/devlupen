import type { Metadata } from "next";
import { curriculum } from "@/lib/curriculum";
import { ContentIndex } from "@/components/path/content-index";

export const metadata: Metadata = {
  title: "Learning Path | Devlupen",
  description: "Learn to trace code, test predictions, and explain what happens.",
};

export default function Page() {
  const lessons = curriculum.getPages().sort((a, b) => a.data.order - b.data.order);
  return <ContentIndex lessons={lessons} />;
}
