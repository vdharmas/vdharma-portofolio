import ProfileImage from "../../assets/Profile.png";

export default function IntroductionSections() {
  return (
    <section id="hero">
      <img
        src={ProfileImage}
        alt="Vincent Dharma Simanjaya"
        className="avatar"
      />
      <h1>Hi, I&apos;m Vincent Dharma Simanjaya</h1>
      <p className="tagline">
        Frontend engineer building fast, accessible web & mobile apps.
      </p>
      <div className="cta">
        <a href="#projects" className="button primary">
          View my work
        </a>
        <a href="#contact" className="button">
          Get in touch
        </a>
      </div>
      <h2>About me</h2>
      <p>
        I&apos;m a software engineer with over 6 years of experience designing
        and building web and mobile applications end to end. I enjoy taking on
        new challenges such as learning new tech stacks, improving existing
        systems, and turning complex problems into clean, simple interfaces. I
        have leading experience in frontend development for small scale team,
        but I also have experience in backend development, DevOps, and mobile
        development.
      </p>
    </section>
  );
}
