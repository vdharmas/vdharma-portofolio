import { scrollToID } from "./helpers";
import {
  IntroductionSections,
  ProjectsSection,
  SkillsSection,
  Headers,
  ContactMeSection,
} from "./Sections";

function HomeMobile() {
  const scrollToProjects = () => {
    scrollToID("projects");
  };
  return (
    <div id="page">
      <Headers />
      <IntroductionSections onPressProjects={scrollToProjects} />
      <main>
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
