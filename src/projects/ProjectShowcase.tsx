import { useNavigate } from "react-router";
import "./ProjectShowcase.css";

export type DeviceFrameProps = {
  variant: "desktop" | "mobile";
  media?: string;
  alt: string;
};

export function DeviceFrame({ variant, media, alt }: DeviceFrameProps) {
  return (
    <div className={`device-frame device-frame--${variant}`}>
      {variant === "desktop" && (
        <div className="device-frame__chrome">
          <span className="device-dot" />
          <span className="device-dot" />
          <span className="device-dot" />
        </div>
      )}
      {variant === "mobile" && <div className="device-frame__notch" />}
      <div className="device-frame__screen">
        {media ? (
          <img src={media} alt={alt} loading="lazy" />
        ) : (
          <span className="device-frame__placeholder">
            {variant === "desktop" ? "Desktop preview" : "Mobile preview"}
          </span>
        )}
      </div>
    </div>
  );
}

type ProjectShowcaseProps = {
  slug: string;
  title: string;
  description: string;
  highlights: string[];
  desktopMedia?: string;
  mobileMedia?: string;
  link?: string;
};

function ProjectShowcase({
  slug,
  title,
  description,
  highlights,
  desktopMedia,
  mobileMedia,
  link,
}: ProjectShowcaseProps) {
  const navigate = useNavigate();

  return (
    <article className="project-showcase">
      <div className="project-mockups">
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
      <div className="project-info">
        <h3>{title}</h3>
        <p>{description}</p>
        <h4>What I did</h4>
        <ul className="highlight-list">
          {highlights.map((point) => (
            <li key={point}>{point}</li>
          ))}
        </ul>
        {link && <a href={link}>View project &rarr;</a>}
        <button
          type="button"
          className="project-details-button"
          onClick={() => navigate(`/projects/${slug}`)}
        >
          View details
        </button>
      </div>
    </article>
  );
}

export default ProjectShowcase;
