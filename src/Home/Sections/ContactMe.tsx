import "./ContactMe.css";

export default function ContactMe() {
  return (
    <section id="contact">
      <h2>Get in touch</h2>
      <p>Have a project in mind or just want to say hi?</p>
      <a className="button primary" href="mailto: vincent.simanjaya@gmail.com">
        vincent.simanjaya@gmail.com
      </a>
      <ul className="social-list">
        <li>
          <a
            href="https://github.com/vdharmas"
            aria-label="GitHub"
            target="_blank"
            rel="noreferrer"
          >
            <svg className="icon">
              <use href="/icons.svg#github-icon" />
            </svg>
          </a>
        </li>
        <li>
          <a
            href="https://x.com"
            aria-label="X"
            target="_blank"
            rel="noreferrer"
          >
            <svg className="icon">
              <use href="/icons.svg#x-icon" />
            </svg>
          </a>
        </li>
      </ul>
    </section>
  );
}
