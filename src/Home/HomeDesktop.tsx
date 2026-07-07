import { useMemo, useState, type ReactElement } from "react";
import {
  DesktopHeaders,
  IntroductionSections,
  ProjectsSection,
  SkillsSection,
} from "./Sections";

import { HomePageSections } from "../types";

type HomeSectionConfig = {
  id: HomePageSections;
  label: string;
};

function HomeDesktop() {
  const [activeIndex, setActiveIndex] = useState(0);

  const ORDERED_HOME_SECTIONS: HomeSectionConfig[] = [
    {
      id: HomePageSections.ABOUT_ME,
      label: "About",
    },
    { id: HomePageSections.SKILLS, label: "Skills" },
    {
      id: HomePageSections.PROJECTS,
      label: "Projects",
    },
  ];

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

  const sectionCount = ORDERED_HOME_SECTIONS.length;
  const slideWidthPercent = 100 / sectionCount;

  const PreviousText = useMemo(() => {
    const sectionPrev =
      activeIndex > 0 ? ORDERED_HOME_SECTIONS[activeIndex - 1] : null;

    return sectionPrev ? sectionPrev.label : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  const NextText = useMemo(() => {
    const sectionNext =
      activeIndex < ORDERED_HOME_SECTIONS.length - 1
        ? ORDERED_HOME_SECTIONS[activeIndex + 1]
        : null;

    return sectionNext ? sectionNext.label : null;
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [activeIndex]);

  return (
    <div id="page-desktop">
      <DesktopHeaders
        activeSection={ORDERED_HOME_SECTIONS[activeIndex].id}
        onNavigate={(sectionId) =>
          setActiveIndex(
            ORDERED_HOME_SECTIONS.findIndex(
              (section) => section.id === sectionId,
            ),
          )
        }
      />

      <div id="desktop-viewport">
        <div
          id="desktop-track"
          style={{
            width: `${sectionCount * 100}%`,
            transform: `translateX(-${activeIndex * slideWidthPercent}%)`,
          }}
        >
          {ORDERED_HOME_SECTIONS.map(({ id }) => {
            let content: ReactElement = <div />;
            if (id === HomePageSections.ABOUT_ME) {
              content = (
                <IntroductionSections
                  onPressProjects={() => setActiveIndex(1)}
                />
              );
            } else if (id === HomePageSections.SKILLS) {
              content = <SkillsSection />;
            } else if (id === HomePageSections.PROJECTS) {
              content = <ProjectsSection />;
            }

            return (
              <div
                className="desktop-slide"
                key={id}
                style={{ width: `${slideWidthPercent}%` }}
              >
                {content}
              </div>
            );
          })}
        </div>
      </div>

      <div id="desktop-pagination">
        {PreviousText ? (
          <button
            type="button"
            className="button"
            onClick={goToPrevious}
            disabled={isFirstSection}
          >
            Go to {PreviousText}
          </button>
        ) : (
          <div />
        )}
        {NextText ? (
          <button
            type="button"
            className="button"
            onClick={goToNext}
            disabled={isLastSection}
          >
            Go to {NextText}
          </button>
        ) : (
          <div />
        )}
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
