import "./ProjectShowcase.css";

export type DeviceFrameProps = {
  media?: string;
  alt: string;
};

export function DeviceFrame({ media, alt }: DeviceFrameProps) {
  return (
    <div className={`device-frame device-frame--desktop`}>
      <div className="device-frame__chrome">
        <span className="device-dot device-dot--red" />
        <span className="device-dot device-dot--yellow" />
        <span className="device-dot device-dot--green" />
      </div>
      <div className="device-frame__screen">
        {media ? (
          <img src={media} alt={alt} loading="lazy" />
        ) : (
          <span className="device-frame__placeholder">preview</span>
        )}
      </div>
      <div className="device-frame__bottom-bar" />
    </div>
  );
}

type ProjectShowcaseProps = {
  title: string;
  description: string;
  highlights: string[];
  desktopMedia?: string;
  link?: string;
  previewUrl?: string;
};

function ProjectShowcase({
  title,
  description,
  highlights,
  desktopMedia,
  link,
  previewUrl,
}: ProjectShowcaseProps) {
  return (
    <article className="project-showcase">
      <div className="project-mockups">
        <DeviceFrame media={desktopMedia} alt={`${title} desktop view`} />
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

        <div className="project-preview-buttons ">
          {previewUrl && (
            <a
              href={previewUrl}
              target="_blank"
              rel="noreferrer"
              className="project-details-button"
            >
              View screenshots
            </a>
          )}
          {link && (
            <a
              className="project-details-button"
              target="_blank"
              rel="noopener noreferrer"
              href={link}
            >
              View project &rarr;
            </a>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectShowcase;
