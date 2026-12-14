import Link from "next/link";
import { LessonReadingContainer } from "@/components/lesson/lesson-layout";

export default function NotFound() {
  return (
    <LessonReadingContainer>
      <h1 className="text-3xl font-semibold tracking-tight text-text-primary">Lesson not found</h1>
      <p className="text-text-secondary">It may have moved. Go to the learning path.</p>
      <Link
        href="/learn"
        className="mt-2 inline-flex h-10 w-fit items-center rounded-full bg-button px-5 text-sm font-medium text-button-foreground"
      >
        Back to Learning Path
      </Link>
    </LessonReadingContainer>
  );
}
