import { BookOpen, ListTree } from "lucide-react";
import { ABOUT_HREF, LANDING_COPY, MODULES_HREF } from "../shared/landing-copy";

const learningPath = { label: "Learning Path", href: MODULES_HREF };
const about = { label: "About", href: ABOUT_HREF };

export const HEADER_COPY = {
  navigation: "Main navigation",
  drawer: "Menu",
  openMenu: "Open menu",
  closeMenu: "Close menu",
  toggleTheme: "Toggle theme",
  learningPath,
  about,
  learningLinks: [
    {
      ...learningPath,
      description: "Browse the planned topics",
      icon: ListTree,
    },
    {
      label: "Lesson preview",
      href: LANDING_COPY.startLearningHref,
      description: "Try an interactive example",
      icon: BookOpen,
    },
  ],
  links: [learningPath, about],
} as const;
