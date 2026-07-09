import ProfileImage from "../../assets/Profile.png";
import "./DesktopIntroductionSections.css";

type Props = {
  onPressProjects: () => void;
};

export default function DesktopIntroductionSections({
  onPressProjects,
}: Props) {
  return (
    <section id="hero">
      <img
        src={ProfileImage}
        alt="Vincent Dharma Simanjaya"
        className="avatar"
      />
      <div className="intro-wrapper">
        <div>
          <h1>Hi, I&apos;m Vincent Dharma Simanjaya</h1>
          <p className="tagline">
            Full Stack engineer building fast, accessible web & mobile apps.
            With focus on <br />
            clean, scalable, and maintainable code.
          </p>
        </div>
        <div className="cta">
          <button className="button primary" onClick={onPressProjects}>
            View my work
          </button>
          <button
            className="button secondary"
            onClick={() =>
              (window.location.href = "mailto:vincent.simanjaya@gmail.com")
            }
          >
            Get in touch
          </button>
        </div>
      </div>
      <h2>About me</h2>
      <p>
        I&apos;m a Full Stack Engineer with over 6 years of experience designing
        and building web and mobile applications end to end. Solving problems
        and turning them into real-world app that can be used by multiple users
        is always been my passion. My expertise is around Javascript/Typescript
        technologies, you can see them on my skills page. During My career, I
        have worked on various projects, from small startups to large-scale
        enterprise applications. On those experiences, I have gained a deep
        understanding of the software development lifecycle, from designing
        phase to deployment and maintenance. I have experience in leadership
        roles in fx rontend development for small scale team for around 2 years
        and during those years I make technical decisions, breaking down tasks,
        mentoring team members, review code to maintain high code quality.
        Besides that I also have experience in backend development, DevOps, and
        mobile development building application from end to end while also
        maintaining the application in production. I enjoy taking on new
        challenges such as learning new tech stacks, improving existing systems,
        and turning complex problems into clean, simple interfaces.
      </p>
    </section>
  );
}
