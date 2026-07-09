import { SKILL_CATEGORIES } from "../../contants";
import "./SkillsSection.css";

function SkillsSection() {
  return (
    <section id="skills">
      <h2>Tech Stack</h2>
      <p>
        Ever since I started my journey as a software developer, I've been
        passionate about learning and exploring new technologies. Over the
        years, I've gained experience in a variety of programming languages,
        frameworks, and tools that have helped me build robust and scalable
        applications. That said, I believe that the tech stack is just a means
        to an end, and what truly matters is how we use these tools to solve
        real-world problems and create value for users. I'm always eager to
        learn and adapt to new technologies, and I look forward to continuing my
        journey as a software developer.
      </p>
      <p>Here is a list of technologies I have experience with:</p>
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
