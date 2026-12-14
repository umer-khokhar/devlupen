import { Suspense } from "react";
import { RootProvider } from "fumadocs-ui/provider/next";
import { curriculum } from "@/lib/curriculum";
import { LessonLayout } from "@/components/lesson/lesson-layout";

export default function Layout({ children }: LayoutProps<"/learn">) {
  return (
    <RootProvider search={{ options: { api: "/api/learn/search" } }}>
      <div data-fumadocs data-devlupen-curriculum className="flex min-h-screen flex-1 flex-col bg-(--lesson-shell) text-text-primary">
        <LessonLayout tree={curriculum.getPageTree()}>
          <Suspense fallback={null}>{children}</Suspense>
        </LessonLayout>
      </div>
    </RootProvider>
  );
}
