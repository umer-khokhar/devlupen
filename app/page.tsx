import type { Metadata } from "next";
import { AboutSection } from "@/components/landing-page/about/about-section";
import { FaqSection } from "@/components/landing-page/faq/faq-section";
import { FinalCtaSection } from "@/components/landing-page/final-cta/final-cta-section";
import { Footer } from "@/components/landing-page/footer/footer";
import { Header } from "@/components/landing-page/header/header";
import { HeroSection } from "@/components/landing-page/hero/hero-section";
import { LessonPreviewSection } from "@/components/landing-page/lesson-preview/lesson-preview-section";
import { LearningOutcomesSection } from "@/components/landing-page/learning-outcomes/learning-outcomes-section";
import { LearningMethodSection } from "@/components/landing-page/learning-method/learning-method-section";
import { EngineeringLoopSection } from "@/components/landing-page/learning-loop/engineering-loop-section";
import { ModulesSection } from "@/components/landing-page/modules/modules-section";
import { SpecExampleSection } from "@/components/landing-page/spec-example/spec-example-section";
import { LANDING_COPY } from "@/components/landing-page/shared/landing-copy";
import { LANDING_THEME } from "@/components/landing-page/shared/landing-theme";

export const metadata: Metadata = {
  title: LANDING_COPY.brand,
  description: LANDING_COPY.description,
  openGraph: {
    title: LANDING_COPY.brand,
    description: LANDING_COPY.description,
    type: "website",
  },
};

export default function Home() {
  return (
    <div data-devlupen-landing className={LANDING_THEME}>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1">
        <HeroSection />
        <LessonPreviewSection />
        <LearningMethodSection />
        <LearningOutcomesSection />
        <ModulesSection />
        <SpecExampleSection />
        <EngineeringLoopSection />
        <AboutSection />
        <FaqSection />
        <FinalCtaSection />
      </main>
      <Footer />
    </div>
  );
}
