import { useMemo, useState, type ReactElement } from "react";
import { useLocation } from "react-router";
import {
  DesktopHeaders,
  DesktopIntroductionSections,
  ProjectsSection,
  SkillsSection,
} from "./Sections";

import { HomePageSections } from "../types";
import "./HomeDesktop.css";

type HomeSectionConfig = {
  id: HomePageSections;
  label: string;
};

type HomeDesktopLocationState = {
  activeIndex?: number;
};

function HomeDesktop() {
  const location = useLocation();
  const initialActiveIndex =
    (location.state as HomeDesktopLocationState | null)?.activeIndex ?? 0;
  const [activeIndex, setActiveIndex] = useState(initialActiveIndex);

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
                <DesktopIntroductionSections
                  onPressProjects={() => setActiveIndex(2)}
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
            className="button pagination-prev"
            onClick={goToPrevious}
            disabled={isFirstSection}
          >
            <svg
              className="pagination-arrow left"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M19 12H5M12 19l-7-7 7-7" />
            </svg>{" "}
            Go to {PreviousText}
          </button>
        ) : (
          <div />
        )}
        {NextText ? (
          <button
            type="button"
            className="button pagination-next"
            onClick={goToNext}
            disabled={isLastSection}
          >
            Go to {NextText}
            <svg
              className="pagination-arrow right"
              width="22"
              height="22"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            >
              <path d="M5 12h14M12 5l7 7-7 7" />
            </svg>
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
