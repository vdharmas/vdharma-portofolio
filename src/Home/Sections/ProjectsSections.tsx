import { DBO, Kodesk, PUTJ, Sellflow, Tripwell } from "../../projects";

function ProjectsSection() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <div className="project-showcase-list">
        <Kodesk />
        <Sellflow />
        <Tripwell />
        <PUTJ />
        <DBO />
      </div>
    </section>
  );
}

export default ProjectsSection;
