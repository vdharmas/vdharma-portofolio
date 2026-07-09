import { useNavigate, useParams } from "react-router";
import { usePlatform } from "../hooks/usePlatform";
import ProjectDetailShowcase from "./ProjectDetailShowcase";
import { PROJECTS } from "./projectsData";

function ProjectDetail() {
  const { projectSlug } = useParams<{ projectSlug: string }>();
  const project = PROJECTS.find((candidate) => candidate.slug === projectSlug);
  const platform = usePlatform();
  const navigate = useNavigate();

  if (!project) {
    return <p className="project-detail-not-found">Project not found.</p>;
  }

  function handleBackToProjects() {
    if (platform === "mobile") {
      navigate("/", { state: { scrollToId: "#projects" } });
    } else {
      navigate("/", { state: { activeIndex: 2 } });
    }
  }

  return (
    <ProjectDetailShowcase {...project} onBackToProjects={handleBackToProjects} />
  );
}

export default ProjectDetail;
