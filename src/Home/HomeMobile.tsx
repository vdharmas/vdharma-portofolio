import { useEffect } from "react";
import { useLocation } from "react-router";
import {
  IntroductionSections,
  ProjectsSection,
  SkillsSection,
  Headers,
  ContactMeSection,
} from "./Sections";
import { scrollToID } from "./helpers";
import "./HomeMobile.css";

type HomeMobileLocationState = {
  scrollToId?: string;
};

function HomeMobile() {
  const location = useLocation();

  useEffect(() => {
    const scrollToId = (location.state as HomeMobileLocationState | null)
      ?.scrollToId;
    if (scrollToId) {
      scrollToID(scrollToId);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <div id="page">
      <Headers />
      <main>
        <IntroductionSections />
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
