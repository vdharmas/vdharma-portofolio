# Project Showcase Mockups

This spec covers a "mock display" for each of the 5 project folders already created under `src/projects/` (DBO, Kodesk, PUTJ, Sellflow, Tripwell): a framed desktop-view mockup and mobile-view mockup, a description, and a bulleted "what I did" list. No real screenshots exist yet, so every project renders a clearly-labeled placeholder box for now, and content is obvious placeholder copy (matching the site's existing "Project One/Two/Three" style) for the user to fill in later.

## Decisions

- **Media**: framed device-mockup style (desktop browser frame + mobile phone frame) with a dashed-border placeholder box where no media is supplied. Some projects will later use GIFs instead of static screenshots, so the media prop is just a URL/import passed straight into a plain `<img>` — GIFs animate with no special handling needed.
- **Copy**: placeholder text for now (title + description + "what I did" bullets), in the same spirit as the rest of the site's placeholder content.

## Architecture

Mirrors the existing barrel-export pattern already used in `src/Home/Sections/index.ts`:

1. `src/projects/ProjectShowcase.tsx` — shared reusable component (device frames + info block), used by all 5 project files so the frame markup/CSS is written once.
2. One file per project folder (`src/projects/DBO/DBO.tsx`, etc.) — thin wrapper passing project-specific placeholder text into `ProjectShowcase`.
3. `src/projects/index.ts` — barrel export of the 5 project components.
4. `src/Home/Sections/ProjectsSections.tsx` — renders the 5 real projects instead of the previous generic 3-card placeholder grid.
5. `src/index.css` — new classes for the showcase layout and device frames.

## Component

```tsx
type DeviceFrameProps = {
  variant: "desktop" | "mobile";
  media?: string;
  alt: string;
};

function DeviceFrame({ variant, media, alt }: DeviceFrameProps) {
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
  title: string;
  description: string;
  highlights: string[];
  desktopMedia?: string;
  mobileMedia?: string;
  link?: string;
};

function ProjectShowcase({
  title,
  description,
  highlights,
  desktopMedia,
  mobileMedia,
  link,
}: ProjectShowcaseProps) {
  return (
    <article className="project-showcase">
      <div className="project-mockups">
        <DeviceFrame variant="desktop" media={desktopMedia} alt={`${title} desktop view`} />
        <DeviceFrame variant="mobile" media={mobileMedia} alt={`${title} mobile view`} />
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
      </div>
    </article>
  );
}

export default ProjectShowcase;
```

Per-project file (identical shape for all 5, only text differs), e.g. `src/projects/Kodesk/Kodesk.tsx`:

```tsx
import ProjectShowcase from "../ProjectShowcase";

export default function Kodesk() {
  return (
    <ProjectShowcase
      title="Kodesk"
      description="Add a description of what Kodesk is and the problem it solves."
      highlights={[
        "Add a bullet point about your role on this project",
        "Add another responsibility or contribution",
        "Add a notable feature or result you delivered",
      ]}
    />
  );
}
```

`src/projects/index.ts`:

```ts
export { default as DBO } from "./DBO/DBO";
export { default as Kodesk } from "./Kodesk/Kodesk";
export { default as PUTJ } from "./PUTJ/PUTJ";
export { default as Sellflow } from "./Sellflow/Sellflow";
export { default as Tripwell } from "./Tripwell/Tripwell";
```

`src/Home/Sections/ProjectsSections.tsx`:

```tsx
import { DBO, Kodesk, PUTJ, Sellflow, Tripwell } from "../../projects";

export default function ProjectsSection() {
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
```

## Styling

Added to `src/index.css`:

```css
.project-showcase-list {
  display: flex;
  flex-direction: column;
  gap: 3rem;
}

.project-showcase {
  display: flex;
  gap: 2.5rem;
  align-items: center;
}

.project-mockups {
  position: relative;
  flex: 0 0 auto;
  width: min(100%, 420px);
}

.device-frame {
  background: var(--surface);
  border: 1px solid var(--border);
  border-radius: 12px;
  overflow: hidden;
  box-shadow: 0 12px 30px rgba(0, 0, 0, 0.35);
}

.device-frame--desktop {
  aspect-ratio: 16 / 10;
}

.device-frame__chrome {
  display: flex;
  gap: 0.4rem;
  padding: 0.5rem 0.75rem;
  background: #0d0f14;
}

.device-dot {
  width: 0.55rem;
  height: 0.55rem;
  border-radius: 50%;
  background: var(--border);
}

.device-frame--mobile {
  position: absolute;
  right: -1.5rem;
  bottom: -1.5rem;
  width: 6.5rem;
  aspect-ratio: 9 / 19;
  border-radius: 20px;
}

.device-frame__notch {
  height: 0.9rem;
  display: flex;
  justify-content: center;
  align-items: flex-start;
  background: #0d0f14;
}

.device-frame__notch::after {
  content: "";
  width: 1.5rem;
  height: 0.35rem;
  margin-top: 0.25rem;
  border-radius: 999px;
  background: var(--border);
}

.device-frame__screen {
  height: calc(100% - 1.9rem);
  display: flex;
  align-items: center;
  justify-content: center;
  background: #1b1f28;
}

.device-frame__screen img {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.device-frame__placeholder {
  color: var(--muted);
  font-size: 0.75rem;
  text-align: center;
  padding: 0.5rem;
  border: 1px dashed var(--border);
  border-radius: 8px;
  margin: 0.75rem;
}

.project-info {
  flex: 1;
  min-width: 0;
}

.project-info h3 {
  margin-top: 0;
}

.project-info h4 {
  font-size: 0.85rem;
  text-transform: uppercase;
  letter-spacing: 0.04em;
  color: var(--muted);
  margin-bottom: 0.5rem;
}

.highlight-list {
  margin: 0 0 1rem;
  padding-left: 1.25rem;
  color: var(--text);
}

.highlight-list li {
  margin-bottom: 0.4rem;
}

@media (max-width: 1023px) {
  .project-showcase {
    flex-direction: column;
    align-items: stretch;
  }

  .project-mockups {
    width: 100%;
    max-width: 320px;
    margin: 0 auto;
  }
}
```

The mobile frame overlaps the desktop frame's bottom-right corner on wide screens (a common portfolio composition) via `position: absolute` inside the `position: relative` `.project-mockups` wrapper, capped at `width: min(100%, 420px)` so it can't overflow the viewport at any width, including iPad portrait/landscape.

## Verification

1. `npx tsc -b --noEmit` and `npx eslint .` — no errors.
2. Load the page in the browser and check:
   - Desktop width: 5 showcases stacked vertically, each with a desktop frame (traffic-light dots) and a smaller phone frame overlapping its bottom-right corner, both showing dashed "Desktop preview"/"Mobile preview" placeholder text since no media is wired up yet.
   - iPad portrait (<1024px): mockups stack above the text block, centered, not clipped or overflowing.
   - Bullet points ("What I did") and description render per project with the placeholder copy.
