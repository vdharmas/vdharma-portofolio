import ProjectShowcase from "../../projects/ProjectShowcase";
import { PROJECTS } from "../../projects/projectsData";
import "./ProjectsSections.css";

function ProjectsSection() {
  return (
    <section id="projects">
      <h2>Projects</h2>
      <p>Here are some </p>
      <div className="project-showcase-list">
        {PROJECTS.map((project) => (
          <ProjectShowcase key={project.slug} {...project} />
        ))}
      </div>
    </section>
  );
}

export default ProjectsSection;
