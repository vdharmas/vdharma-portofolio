import { DeviceFrame } from "./ProjectShowcase";
import "./ProjectDetailShowcase.css";

type ProjectDetailShowcaseProps = {
  title: string;
  description: string;
  highlights: string[];
  desktopMedia?: string;
  mobileMedia?: string;
  link?: string;
  onBackToProjects?: () => void;
};

function ProjectDetailShowcase({
  title,
  description,
  highlights,
  desktopMedia,
  mobileMedia,
  link,
  onBackToProjects,
}: ProjectDetailShowcaseProps) {
  return (
    <article className="project-detail">
      <button onClick={onBackToProjects} className="project-detail-back-link">
        &larr; Back to projects
      </button>
      <div className="project-detail-mockups">
        <DeviceFrame
          variant="desktop"
          media={desktopMedia}
          alt={`${title} desktop view`}
        />
        <DeviceFrame
          variant="mobile"
          media={mobileMedia}
          alt={`${title} mobile view`}
        />
      </div>
      <div className="project-detail-info">
        <h1>{title}</h1>
        <p>{description}</p>
        <h2>What I did</h2>
        <ul className="highlight-list">
          {highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {link && <a href={link}>View project &rarr;</a>}
      </div>
    </article>
  );
}

export default ProjectDetailShowcase;
