export const HomePageSections = {
  ABOUT_ME: "ABOUT_ME",
  SKILLS: "SKILLS",
  PROJECTS: "PROJECTS",
  CONTACT_ME: "CONTACT_ME",
} as const;

export type HomePageSections =
  (typeof HomePageSections)[keyof typeof HomePageSections];
