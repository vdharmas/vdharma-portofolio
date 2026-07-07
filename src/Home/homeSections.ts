import type { ReactElement } from "react";
import {
  IntroductionSections,
  ProjectsSection,
  SkillsSection,
  AboutMeSection,
  ContactMeSection,
} from "./Sections";

export const HomePageSections = {
  INITIAL: "INITIAL",
  ABOUT_ME: "ABOUT_ME",
  SKILLS: "SKILLS",
  PROJECTS: "PROJECTS",
  CONTACT_ME: "CONTACT_ME",
} as const;

export type HomePageSections =
  (typeof HomePageSections)[keyof typeof HomePageSections];

type HomeSectionConfig = {
  id: HomePageSections;
  label: string;
  Component: () => ReactElement;
};

export const ORDERED_HOME_SECTIONS: HomeSectionConfig[] = [
  {
    id: HomePageSections.INITIAL,
    label: "Home",
    Component: IntroductionSections,
  },
  { id: HomePageSections.ABOUT_ME, label: "About", Component: AboutMeSection },
  { id: HomePageSections.SKILLS, label: "Skills", Component: SkillsSection },
  {
    id: HomePageSections.PROJECTS,
    label: "Projects",
    Component: ProjectsSection,
  },
  {
    id: HomePageSections.CONTACT_ME,
    label: "Contact",
    Component: ContactMeSection,
  },
];
