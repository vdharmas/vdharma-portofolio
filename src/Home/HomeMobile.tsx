import {
  IntroductionSections,
  ProjectsSection,
  SkillsSection,
  Headers,
  ContactMeSection,
} from "./Sections";
import "./HomeMobile.css";

function HomeMobile() {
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
