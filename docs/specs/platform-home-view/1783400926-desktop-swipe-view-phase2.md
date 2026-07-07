# Desktop Paginated Swipe View (Phase 2)

This phase splits `Home` into `HomeMobile` (today's scrolling page, unchanged) and a new `HomeDesktop`, selected via the `usePlatform` hook from phase 1. `HomeDesktop` is a single-page app that shows one section at a time full-viewport, with Prev/Next buttons pinned to the bottom that slide the content left/right between sections.

## Why

The current homepage is a single long scrolling page, which is what phones need. On tablets/desktop we want a paginated, swipeable experience instead — one section visible at a time, navigated via bottom Prev/Next controls, so it reads more like a native app screen-by-screen flow.

## File layout changes

```
src/Home/
  Home.tsx            <- becomes the platform switch (thin)
  HomeMobile.tsx       <- NEW: today's Home.tsx body, moved verbatim
  HomeDesktop.tsx       <- NEW: paginated swipe view
  homeSections.ts        <- NEW: shared section enum + ordered section list
  Sections/...          <- unchanged, reused by both
```

### `src/Home/homeSections.ts`

Single source of truth for section order, shared by mobile (for anchor ids) and desktop (for slide order/index).

```tsx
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

export const ORDERED_HOME_SECTIONS: {
  id: HomePageSections;
  label: string;
  Component: () => React.JSX.Element;
}[] = [
  { id: HomePageSections.INITIAL, label: "Home", Component: IntroductionSections },
  { id: HomePageSections.ABOUT_ME, label: "About", Component: AboutMeSection },
  { id: HomePageSections.SKILLS, label: "Skills", Component: SkillsSection },
  { id: HomePageSections.PROJECTS, label: "Projects", Component: ProjectsSection },
  { id: HomePageSections.CONTACT_ME, label: "Contact", Component: ContactMeSection },
];
```

### `src/Home/Home.tsx` (new, thin)

```tsx
import { usePlatform } from "../hooks/usePlatform";
import HomeMobile from "./HomeMobile";
import HomeDesktop from "./HomeDesktop";

function Home() {
  const platform = usePlatform();

  return platform === "mobile" ? <HomeMobile /> : <HomeDesktop />;
}

export { Home };
```

### `src/Home/HomeMobile.tsx`

Exact current body of `Home.tsx` (unchanged behavior), just renamed/moved:

```tsx
import {
  IntroductionSections,
  ProjectsSection,
  SkillsSection,
  AboutMeSection,
  Headers,
  ContactMeSection,
} from "./Sections";

function HomeMobile() {
  return (
    <div id="page">
      <Headers />
      <IntroductionSections />
      <main>
        <AboutMeSection />
        <SkillsSection />
        <ProjectsSection />
        <ContactMeSection />
      </main>

      <footer id="site-footer">
        <p>
          &copy; {new Date().getFullYear()} Vincent Dharma Simanjaya. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

export default HomeMobile;
```

### `src/Home/HomeDesktop.tsx` (new)

```tsx
import { useState } from "react";
import { Headers } from "./Sections";
import { ORDERED_HOME_SECTIONS } from "./homeSections";

function HomeDesktop() {
  const [activeIndex, setActiveIndex] = useState(0);

  const isFirstSection = activeIndex === 0;
  const isLastSection = activeIndex === ORDERED_HOME_SECTIONS.length - 1;

  function goToPrevious() {
    setActiveIndex((currentIndex) => Math.max(0, currentIndex - 1));
  }

  function goToNext() {
    setActiveIndex((currentIndex) =>
      Math.min(ORDERED_HOME_SECTIONS.length - 1, currentIndex + 1),
    );
  }

  return (
    <div id="page-desktop">
      <Headers
        activeSection={ORDERED_HOME_SECTIONS[activeIndex].id}
        onNavigate={(sectionId) =>
          setActiveIndex(
            ORDERED_HOME_SECTIONS.findIndex((section) => section.id === sectionId),
          )
        }
      />

      <div id="desktop-viewport">
        <div
          id="desktop-track"
          style={{
            width: `${ORDERED_HOME_SECTIONS.length * 100}%`,
            transform: `translateX(-${(activeIndex * 100) / ORDERED_HOME_SECTIONS.length}%)`,
          }}
        >
          {ORDERED_HOME_SECTIONS.map(({ id, Component }) => (
            <div className="desktop-slide" key={id}>
              <Component />
            </div>
          ))}
        </div>
      </div>

      <div id="desktop-pagination">
        <button
          type="button"
          className="button"
          onClick={goToPrevious}
          disabled={isFirstSection}
        >
          Prev
        </button>
        <button
          type="button"
          className="button primary"
          onClick={goToNext}
          disabled={isLastSection}
        >
          Next
        </button>
      </div>

      <footer id="site-footer">
        <p>
          &copy; {new Date().getFullYear()} Vincent Dharma Simanjaya. All rights
          reserved.
        </p>
      </footer>
    </div>
  );
}

export default HomeDesktop;
```

### `Headers.tsx` changes

Today `Headers` always renders anchor links (`href="#about"`) for in-page scrolling. In desktop mode there's nothing to scroll to — each section is a slide — so nav clicks need to change `activeIndex` instead. `Headers` gains two optional props; when absent, it renders exactly as it does today (mobile, anchor-based):

```tsx
import { Link } from "react-router";
import type { HomePageSections } from "../homeSections";

type HeadersProps = {
  activeSection?: HomePageSections;
  onNavigate?: (sectionId: HomePageSections) => void;
};

export default function Headers({ activeSection, onNavigate }: HeadersProps) {
  const isPaginated = onNavigate !== undefined;

  function renderNavItem(sectionId: HomePageSections, label: string, href: string) {
    if (!isPaginated) {
      return <a href={href}>{label}</a>;
    }
    return (
      <button
        type="button"
        className={activeSection === sectionId ? "active" : undefined}
        onClick={() => onNavigate(sectionId)}
      >
        {label}
      </button>
    );
  }

  return (
    <header id="site-header">
      <nav id="main-nav">
        <a href="#hero" className="brand">
          Vincent
        </a>
        <ul>
          <li>{renderNavItem("ABOUT_ME", "About", "#")}</li>
          <li>{renderNavItem("SKILLS", "Skills", "#skills")}</li>
          <li>{renderNavItem("PROJECTS", "Projects", "#projects")}</li>
          <li>{renderNavItem("CONTACT_ME", "Contact", "#contact")}</li>
          <li>
            <Link to="/about">Demo route</Link>
          </li>
        </ul>
      </nav>
    </header>
  );
}
```

## CSS additions (`src/index.css`)

Following the existing convention in this file (plain CSS with custom properties, no Tailwind is set up in this project yet despite the general project preference — flagging this so it can be revisited separately if we want to introduce Tailwind).

```css
#page-desktop {
  display: flex;
  flex-direction: column;
  height: 100vh;
}

#desktop-viewport {
  flex: 1;
  overflow: hidden;
}

#desktop-track {
  display: flex;
  height: 100%;
  transition: transform 0.4s ease;
}

.desktop-slide {
  width: 100%;
  height: 100%;
  overflow-y: auto;
  flex-shrink: 0;
}

#desktop-pagination {
  display: flex;
  justify-content: center;
  gap: 1rem;
  padding: 1rem;
  border-top: 1px solid var(--border);
}

#desktop-pagination .button:disabled {
  opacity: 0.4;
  cursor: not-allowed;
}

#main-nav button {
  background: none;
  border: none;
  color: var(--muted);
  font-size: 0.95rem;
  cursor: pointer;
  padding: 0;
  font-family: inherit;
}

#main-nav button:hover,
#main-nav button.active {
  color: var(--text);
}
```

Each `.desktop-slide` is `height: 100%` with its own `overflow-y: auto`, since sections like Skills/Projects have more content than fits in one viewport height — they scroll internally rather than growing the page (the page itself doesn't scroll; only the active slide can, vertically).

## Behavior summary

- Width `< 640px` (phones): `HomeMobile` — unchanged scrolling page, unchanged nav anchors.
- Width `>= 640px` (tablets incl. iPad, and desktop): `HomeDesktop` — one section fullscreen at a time; clicking a nav item or Prev/Next slides `#desktop-track` horizontally via CSS `transform`/`transition`; Prev disabled on the first section, Next disabled on the last.
- No drag/swipe-gesture handling — navigation is buttons/nav-clicks only, per the approved scope.
- Works in both iPad orientations since `usePlatform` reacts live to `matchMedia` changes on rotation.

## Out of scope

- Drag/touch swipe gestures (explicitly deferred — buttons only for now).
- Keyboard arrow-key navigation (not requested).
- Introducing Tailwind CSS project-wide (existing file already uses plain CSS; new styles follow that convention for consistency).
