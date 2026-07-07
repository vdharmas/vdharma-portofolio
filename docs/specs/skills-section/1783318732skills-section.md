# Skills Section: Categorized Logo Columns

This spec covers restructuring the Skills section from a flat list of skill-name pills into three labeled categories (Frontend, Backend, DevOps), laid out as horizontal columns with vertical dividers on tablet/desktop widths, each skill shown as a logo inside a uniform square tile. Below 1024px width the columns stack vertically with the category order reversed (DevOps, Backend, Frontend, top to bottom).

## Decisions

- **Breakpoint**: reversal/stacking triggers below **1024px**. This intentionally includes iPad portrait (~768px), not just phone widths — confirmed with the project owner despite CLAUDE.md's tablet-first target, since the request was explicit.
- **Reverse meaning**: on the stacked layout, category order flips top-to-bottom to DevOps → Backend → Frontend.
- **Logo sourcing**: hotlinked directly from devicon's jsdelivr CDN. No local asset download — simpler, no files to manage, accepted tradeoff of a runtime dependency on jsdelivr's uptime.

## Logo sources

Simple Icons was checked first but excludes AWS (removed from the project for trademark reasons) and has no CapRover or React Native entries. Devicon is used instead for every icon so the whole set comes from one consistent source, with one exception (CapRover, pulled from its own repo). Every URL below was verified to return HTTP 200 before writing this spec.

| Category | Skill | Source URL |
|---|---|---|
| Frontend | JavaScript | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg` |
| Frontend | TypeScript | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg` |
| Frontend | React | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg` |
| Frontend | React Native | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/reactnative/reactnative-original.svg` |
| Frontend | Next.js | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg` |
| Frontend | Apollo | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apollographql/apollographql-original.svg` |
| Frontend | Expo | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/expo/expo-original.svg` |
| Backend | PostgreSQL | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg` |
| Backend | GraphQL | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg` (no `-original` variant exists for this one) |
| Backend | Express | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg` |
| Backend | Node.js | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg` |
| Backend | Prisma | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg` |
| DevOps | Docker | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg` |
| DevOps | CapRover | `https://raw.githubusercontent.com/caprover/caprover-website/master/graphics/logo.svg` — not on devicon/simple-icons at all, pulled from CapRover's own official website repo |
| DevOps | AWS | `https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg` — devicon only has a wordmark for AWS (no icon-only mark), so this tile shows the full "aws" text logo letterboxed inside the square rather than a pure icon |

**Known visual issue and fix**: Express, Next.js, and Prisma's devicon marks are solid black, designed for light backgrounds, and would be invisible against this site's dark theme (`--bg: #0f1115`, `--surface: #171a21`). Fix: every logo tile gets a light background box (`#f5f5f7`), not the dark `--surface` color, so all logos render consistently regardless of their own color palette. This uniform box is also what delivers the "same style of square size" requirement — consistency comes from the tile container, not from the source images matching each other.

## Component

`src/Home/Sections/SkillsSection.tsx` groups skills into three categories, each rendered as a column:

```tsx
type Skill = { name: string; logo: string };

const SKILL_CATEGORIES: { title: string; skills: Skill[] }[] = [
  {
    title: "Frontend",
    skills: [
      { name: "JavaScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/javascript/javascript-original.svg" },
      { name: "TypeScript", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/typescript/typescript-original.svg" },
      { name: "React", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/react/react-original.svg" },
      { name: "React Native", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/reactnative/reactnative-original.svg" },
      { name: "Next.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nextjs/nextjs-original.svg" },
      { name: "Apollo", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/apollographql/apollographql-original.svg" },
      { name: "Expo", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/expo/expo-original.svg" },
    ],
  },
  {
    title: "Backend",
    skills: [
      { name: "PostgreSQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/postgresql/postgresql-original.svg" },
      { name: "GraphQL", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/graphql/graphql-plain.svg" },
      { name: "Express", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/express/express-original.svg" },
      { name: "Node.js", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/nodejs/nodejs-original.svg" },
      { name: "Prisma", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/prisma/prisma-original.svg" },
    ],
  },
  {
    title: "DevOps",
    skills: [
      { name: "Docker", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/docker/docker-original.svg" },
      { name: "CapRover", logo: "https://raw.githubusercontent.com/caprover/caprover-website/master/graphics/logo.svg" },
      { name: "AWS", logo: "https://cdn.jsdelivr.net/gh/devicons/devicon/icons/amazonwebservices/amazonwebservices-original-wordmark.svg" },
    ],
  },
];

function SkillsSection() {
  return (
    <section id="skills">
      <h2>Skills</h2>
      <div className="skills-columns">
        {SKILL_CATEGORIES.map((category) => (
          <div className="skill-column" key={category.title}>
            <h3>{category.title}</h3>
            <div className="skill-tile-grid">
              {category.skills.map((skill) => (
                <div className="skill-tile" key={skill.name}>
                  <div className="skill-logo-box">
                    <img src={skill.logo} alt={skill.name} loading="lazy" />
                  </div>
                  <span>{skill.name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

export default SkillsSection;
```

## Styling

Added to `src/index.css`, reusing existing tokens (`--border`, `--muted`) and following the same pattern as the existing `.project-grid`/`.project-card` rules:

```css
.skills-columns {
  display: flex;
  gap: 2rem;
}

.skill-column {
  flex: 1;
  padding-left: 2rem;
  border-left: 1px solid var(--border);
}

.skill-column:first-child {
  padding-left: 0;
  border-left: none;
}

.skill-column h3 {
  margin-top: 0;
}

.skill-tile-grid {
  display: flex;
  flex-wrap: wrap;
  gap: 1.25rem;
}

.skill-tile {
  display: flex;
  flex-direction: column;
  align-items: center;
  gap: 0.5rem;
  width: 5rem;
}

.skill-logo-box {
  width: 4.5rem;
  height: 4.5rem;
  background: #f5f5f7;
  border: 1px solid var(--border);
  border-radius: 12px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0.75rem;
}

.skill-logo-box img {
  width: 100%;
  height: 100%;
  object-fit: contain;
}

.skill-tile span {
  font-size: 0.8rem;
  color: var(--muted);
  text-align: center;
}

@media (max-width: 1023px) {
  .skills-columns {
    flex-direction: column-reverse;
    gap: 2.5rem;
  }

  .skill-column {
    padding-left: 0;
    border-left: none;
    padding-top: 1.5rem;
    border-top: 1px solid var(--border);
  }

  .skill-column:last-child {
    padding-top: 0;
    border-top: none;
  }
}
```

`column-reverse` flips visual order without reordering the DOM, so the divider logic targets DOM position, not visual position: the DOM's last child (DevOps) displays first and loses its `border-top`, while the DOM's first and middle children (Frontend, Backend) gain one since something now sits above them after the flip.

## Verification

1. `npx tsc -b --noEmit` — no type errors.
2. `npx eslint .` — no lint errors.
3. Manual check in the browser:
   - ≥1024px: three columns side by side (Frontend | Backend | DevOps) with vertical dividers, all logos legible against their light tile background.
   - <1024px (including iPad portrait): stacked, reversed order top-to-bottom (DevOps, Backend, Frontend), horizontal dividers between groups.
   - Every logo image actually loads (no broken-image icons) — since these are hotlinked, this is the real test, not just the typecheck.
