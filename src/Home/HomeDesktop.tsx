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
      {/* <Headers
        activeSection={ORDERED_HOME_SECTIONS[activeIndex].id}
        onNavigate={(sectionId) =>
          setActiveIndex(
            ORDERED_HOME_SECTIONS.findIndex(
              (section) => section.id === sectionId,
            ),
          )
        }
      /> */}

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
