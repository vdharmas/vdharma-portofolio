import { SKILL_CATEGORIES } from "../../contsnts";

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
