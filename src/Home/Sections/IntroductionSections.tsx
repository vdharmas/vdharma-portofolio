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
    </section>
  );
}
