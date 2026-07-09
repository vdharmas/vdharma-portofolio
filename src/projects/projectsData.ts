export type ProjectContent = {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  desktopMedia?: string;
  mobileMedia?: string;
  link?: string;
};

export const PROJECTS: ProjectContent[] = [
  {
    id: "kodesk",
    title: "Kodesk",
    description: "Add a description of what Kodesk is and the problem it solves.",
    highlights: [
      "Add a bullet point about your role on this project",
      "Add another responsibility or contribution",
      "Add a notable feature or result you delivered",
    ],
  },
  {
    id: "sellflow",
    title: "Sellflow",
    description: "Add a description of what Sellflow is and the problem it solves.",
    highlights: [
      "Add a bullet point about your role on this project",
      "Add another responsibility or contribution",
      "Add a notable feature or result you delivered",
    ],
  },
  {
    id: "tripwell",
    title: "Tripwell",
    description: "Add a description of what Tripwell is and the problem it solves.",
    highlights: [
      "Add a bullet point about your role on this project",
      "Add another responsibility or contribution",
      "Add a notable feature or result you delivered",
    ],
  },
  {
    id: "putj",
    title: "PUTJ",
    description: "Add a description of what PUTJ is and the problem it solves.",
    highlights: [
      "Add a bullet point about your role on this project",
      "Add another responsibility or contribution",
      "Add a notable feature or result you delivered",
    ],
  },
  {
    id: "dbo",
    title: "DBO",
    description: "Add a description of what DBO is and the problem it solves.",
    highlights: [
      "Add a bullet point about your role on this project",
      "Add another responsibility or contribution",
      "Add a notable feature or result you delivered",
    ],
  },
];
