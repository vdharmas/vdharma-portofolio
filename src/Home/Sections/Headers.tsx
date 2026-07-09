import type { HomePageSections } from "../../types";
import { scrollToID } from "../helpers";
import "./Headers.css";

type HeadersProps = {
  activeSection?: HomePageSections;
  onNavigate?: (sectionId: HomePageSections) => void;
};

export default function Headers({ activeSection, onNavigate }: HeadersProps) {
  const isPaginated = onNavigate !== undefined;

  function renderNavItem(
    sectionId: HomePageSections,
    label: string,
    href: string,
  ) {
    if (!isPaginated) {
      return (
        <button
          type="button"
          className={activeSection === sectionId ? "active" : undefined}
          onClick={() => {
            scrollToID(href);
          }}
        >
          {label}
        </button>
      );
    }
    return (
      <button
        type="button"
        className={activeSection === sectionId ? "active" : undefined}
        onClick={() => {
          onNavigate(sectionId);
          scrollToID(href);
        }}
      >
        {label}
      </button>
    );
  }

  return (
    <header id="site-header">
      <nav id="main-nav">
        <ul>
          <li>{renderNavItem("ABOUT_ME", "About", "#hero-mobile")}</li>
          <li>{renderNavItem("SKILLS", "Skills", "#skills")}</li>
          <li>{renderNavItem("PROJECTS", "Projects", "#projects")}</li>
          <li>{renderNavItem("CONTACT_ME", "Contact", "#contact")}</li>
        </ul>
      </nav>
    </header>
  );
}
