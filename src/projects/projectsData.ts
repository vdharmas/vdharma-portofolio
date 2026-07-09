import putjDesktopMedia from "../assets/projects/putj.png";

export type ProjectContent = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  desktopMedia?: string;
  previewUrl?: string;
  link?: string;
};

export const PROJECTS: ProjectContent[] = [
  {
    slug: "kodesk",
    title: "Kodesk",
    description:
      "Attendance and scheduling system for multi-branch companies, designed to manage employee attendance and scheduling across multiple branches with timezone-aware operations.",
    highlights: [
      "Designed and developed a multi-tenant employee attendance and scheduling system, deployed internally to manage 40+ employees across multiple branches with timezone-aware operations.",
      "Developed 5 core modules including clock in/clock out tracking, schedule management, timezone handling, multi-branch support with data isolation, and an admin CMS for company-wide control.",
      "Architected the system to support future client onboarding beyond internal use and built a public-facing landing page.",
      "Implementing Jest unit tests for logic and core modules.",
    ],
    link: "https://kodesk.io/",
    previewUrl:
      "https://drive.google.com/drive/folders/1UQa47TyXRYh-KONgYXltBFTBW8cZLK5H?usp=drive_link",

    desktopMedia:
      "https://kodesk.io/static/media/kodeskLogo.01150b2b327333f88fd7.png",
  },
  {
    slug: "sellflow",
    title: "Sellflow",
    description:
      "A mobile app template for Shopify merchants to convert their web stores into standalone mobile apps, featuring a favorites system and integration with Shopify Storefront API where merchants only need to provide their store URL and API key to get started.",
    highlights: [
      "Developed an open-source mobile app template enabling Shopify merchants to convert their web stores into standalone mobile apps with minimal configuration.",
      "Integrated Shopify Storefront API using GraphQL and implemented custom features such as a favorites system not available in Shopify's default offering.",
      "The project's visibility directly attracted 2-3 new clients to the company, demonstrating its value as both a product and a business development tool.",
    ],
    link: "https://github.com/sstur/sellflow",
    desktopMedia:
      "https://user-images.githubusercontent.com/369384/73599036-f5cfcf00-44f3-11ea-9696-91e9c56b6e49.png",
  },
  {
    slug: "tripwell",
    title: "Tripwell",
    description:
      "Planning an itinerary for a group trip can be challenging, especially when coordinating with multiple people. Tripwell is a collaborative trip itinerary planning app that allows users to create and manage trip itineraries together, making it easier to plan and enjoy group trips.",
    highlights: [
      "Served as the primary backend engineer in a team of 4, designing and building the API architecture for a collaborative trip itinerary planning app.",
      "Developed features for place management, time-slot scheduling, and attendee management, enabling real-time group trip coordination and implementing Jest for unit test to make sure the codebase is reliable.",
      "Migrated the places integration from Foursquare API to Google Places API to improve data accuracy and coverage.",
      "Published the application to the App Store, where it remained live for over a year.",
    ],
    previewUrl:
      "https://drive.google.com/drive/folders/1lT4Ww64Z67DBFc6UNrDecStRWy0GolV-?usp=sharing",
    link: "https://apps.apple.com/us/app/tripwell/id1492222459",
    desktopMedia:
      "https://is1-ssl.mzstatic.com/image/thumb/Purple113/v4/bc/bb/ec/bcbbec05-53d0-fbca-2833-14b6f50a4187/AppIcon-0-0-1x_U007emarketing-0-0-0-7-0-0-sRGB-0-0-0-GLES2_U002c0-512MB-85-220-0-0.png/400x400ia-75.webp",
  },
  {
    slug: "putj",
    title: "Pump Up The Jam (PUTJ)",
    description:
      "Pump Up The Jam is a fullstack web and mobile greeting card application that allows users to create and send personalized greeting cards with music attachments using Spotify. This app works just like a social media platform, where users can create and share their own greeting cards with friends and family.",
    highlights: [
      "Built a full-stack web and mobile greeting card application with integrated music selection using React Native, GraphQL, and Prisma.",
      "Integrated Spotify API for music attachment features, resolving API policy conflicts that required redesigning the integration to meet Apple's App Store approval guidelines.",
      "Successfully published to both App Store and Play Store after navigating platform compliance requirements across two submission cycles.",
      "Handled all deployment infrastructure using Docker and AWS.",
    ],
    previewUrl:
      "https://drive.google.com/drive/folders/1hEThaCdycbQT4NJHMldhhtdU7hGapBsi?usp=drive_link",
    desktopMedia: putjDesktopMedia,
  },
  {
    slug: "dbo",
    title: "DBO Toko App",
    description:
      "DBO is a B2B marketplace operated by a building materials merchant that helps retailers simplify inventory replenishment. Many building material stores need a reliable source of supply and an efficient way to restock their inventory. DBO enables retailers to browse products, place orders directly with DBO, and manage their resupply transactions through a single platform. In addition, the platform offers a loyalty program where businesses earn points from their purchases, which can be redeemed for various rewards, encouraging repeat purchases and building long-term customer loyalty.",
    highlights: [
      "Led a frontend team of 3 engineers for 2 years on a B2B building materials marketplace serving 23,000+ concurrent users and more than 50,000 downloads.",
      "Reduced build and deployment time by over 80%, from 30-60 minutes of manual preparation to a single-click 10-minute automated pipeline using GitHub Actions CI/CD.",
      "Migrated the project from bare React Native to Expo Prebuild, eliminating the need for manual native code changes after each SDK update.",
      "Integrated Sentry for real-time error tracking and application monitoring in production.",
      "Implemented third-party tools including MoEngage, OneSignal, Google Analytics, and Branch.io for push notifications, analytics, and deep linking.",
      "Spearheaded version logging improvements and maintained annual SDK upgrades to keep the application current.",
      "Communicated directly with clients and management to analyze requirements and distribute tasks across the team.",
    ],
    link: "https://play.google.com/store/apps/details?id=com.dbo.newdboindonesiahd&hl=id",
    desktopMedia:
      "https://dbo.id/wp-content/uploads/2025/06/Logo-DBO-Putih-3-scaled.png",
  },
  {
    slug: "cargoPOS",
    title: "Cargo POS",
    description:
      "Cargo POS is a custom Point of Sale system designed for small to medium-sized businesses, providing an efficient and user-friendly interface for managing sales transactions, maintenance schedule, and reporting. The system is built to streamline the creation of invoices, track shipments status, and review performance metrics.",
    highlights: [
      "Developing a Point of Sale (POS) system for a cargo and logistics business using Next.js, TypeScript, GraphQL, and PostgreSQL.",
      "Designing a modular frontend with reusable React components and responsive layouts made for tablets and desktops.",
      "Building GraphQL APIs for managing shipments, reporting, transactions, inventory, car and maintenance schedule.",
      "Implementing authentication, role-based access control, and form validation.",
      "Designing the database schema and integrating it with Prisma.",
    ],
    previewUrl:
      "https://drive.google.com/drive/folders/1DQkKz1BGdVTDvTStMXkbhT13zixKFd7p?usp=drive_link",
    desktopMedia: "https://cdn-icons-png.flaticon.com/512/57/57490.png",
  },
];
