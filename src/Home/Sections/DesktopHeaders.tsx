import type { HomePageSections } from "../homeSections";

type HeadersProps = {
  activeSection?: HomePageSections;
  onNavigate?: (sectionId: HomePageSections) => void;
};

export default function DesktopHeaders({
  activeSection,
  onNavigate,
}: HeadersProps) {
  const isPaginated = onNavigate !== undefined;

  function renderNavItem(
    sectionId: HomePageSections,
    label: string,
    href: string,
  ) {
    if (!isPaginated) {
      return <a href={href}>{label}</a>;
    }
    return (
      <button
        type="button"
        className={activeSection === sectionId ? "active" : undefined}
        onClick={() => onNavigate(sectionId)}
      >
        {label}
      </button>
    );
  }

  return (
    <header id="site-header">
      <nav id="main-nav">
        <a href="#hero" className="brand">
          Vincent
        </a>
        <ul>
          <li>{renderNavItem("ABOUT_ME", "About", "#hero")}</li>
          <li>{renderNavItem("SKILLS", "Skills", "#skills")}</li>
          <li>{renderNavItem("PROJECTS", "Projects", "#projects")}</li>
          <li>{renderNavItem("CONTACT_ME", "Contact", "#contact")}</li>
        </ul>
      </nav>
    </header>
  );
}
