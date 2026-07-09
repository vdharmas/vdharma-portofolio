export type ProjectContent = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  desktopMedia?: string;
  mobileMedia?: string;
  link?: string;
};

export const PROJECTS: ProjectContent[] = [
  {
    slug: "kodesk",
    title: "Kodesk",
    description:
      "Add a description of what Kodesk is and the problem it solves.",
    highlights: [
      "Designed and developed a multi-tenant employee attendance and scheduling system, deployed internally to manage 40+ employees across multiple branches with timezone-aware operations.",
      "Developed 5 core modules including clock in/clock out tracking, schedule management, timezone handling, multi-branch support with data isolation, and an admin CMS for company-wide control.",
      "Architected the system to support future client onboarding beyond internal use and built a public-facing landing page.",
      "Implementing Jest unit tests for logic and core modules.",
    ],
  },
  {
    slug: "sellflow",
    title: "Sellflow",
    description:
      "Add a description of what Sellflow is and the problem it solves.",
    highlights: [
      "Developed an open-source mobile app template enabling Shopify merchants to convert their web stores into standalone mobile apps with minimal configuration.",
      "Integrated Shopify Storefront API using GraphQL and implemented custom features such as a favorites system not available in Shopify's default offering.",
      "The project's visibility directly attracted 2-3 new clients to the company, demonstrating its value as both a product and a business development tool.",
    ],
  },
  {
    slug: "tripwell",
    title: "Tripwell",
    description:
      "Add a description of what Tripwell is and the problem it solves.",
    highlights: [
      "Served as the primary backend engineer in a team of 4, designing and building the API architecture for a collaborative trip itinerary planning app.",
      "Developed features for place management, time-slot scheduling, and attendee management, enabling real-time group trip coordination and implementing Jest for unit test to make sure the codebase is reliable.",
      "Migrated the places integration from Foursquare API to Google Places API to improve data accuracy and coverage.",
      "Published the application to the App Store, where it remained live for over a year.",
    ],
  },
  {
    slug: "putj",
    title: "PUTJ",
    description: "Add a description of what PUTJ is and the problem it solves.",
    highlights: [
      "Built a full-stack web and mobile greeting card application with integrated music selection using React Native, GraphQL, and Prisma.",
      "Integrated Spotify API for music attachment features, resolving API policy conflicts that required redesigning the integration to meet Apple's App Store approval guidelines.",
      "Successfully published to both App Store and Play Store after navigating platform compliance requirements across two submission cycles.",
      "Handled all deployment infrastructure using Docker and AWS.",
    ],
  },
  {
    slug: "dbo",
    title: "DBO",
    description: "Add a description of what DBO is and the problem it solves.",
    highlights: [
      "Led a frontend team of 3 engineers for 2 years on a B2B building materials marketplace serving 23,000+ concurrent users and more than 50,000 downloads.",
      "Reduced build and deployment time by over 80%, from 30-60 minutes of manual preparation to a single-click 10-minute automated pipeline using GitHub Actions CI/CD.",
      "Migrated the project from bare React Native to Expo Prebuild, eliminating the need for manual native code changes after each SDK update.",
      "Integrated Sentry for real-time error tracking and application monitoring in production.",
      "Implemented third-party tools including MoEngage, OneSignal, Google Analytics, and Branch.io for push notifications, analytics, and deep linking.",
      "Spearheaded version logging improvements and maintained annual SDK upgrades to keep the application current.",
      "Communicated directly with clients and management to analyze requirements and distribute tasks across the team.",
    ],
  },
];
