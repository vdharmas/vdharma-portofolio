import ProjectShowcase from "../../projects/ProjectShowcase";
import { PROJECTS } from "../../projects/projectsData";
import "./ProjectsSections.css";

function ProjectsSection() {
  return (
    <section id="projects">
      <h2>PROJECTS</h2>
      <div className="project-showcase-list">
        {PROJECTS.map((project) => (
          <ProjectShowcase key={project.slug} {...project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
