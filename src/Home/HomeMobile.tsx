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
