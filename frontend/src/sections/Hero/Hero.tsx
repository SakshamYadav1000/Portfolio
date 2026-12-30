import { ArrowUpRight, Download, Github } from "lucide-react";
import { ActionButton } from "../../components/ui/ActionButton";
import "./Hero.css";

export function Hero() {
  return (
    <section
      className="hero container"
      id="home"
      tabIndex={-1}
      aria-labelledby="hero-title"
    >
      <article className="comic-cover">
        <header className="cover-masthead">
          <p className="cover-edition eyebrow">
            <span className="cover-edition-mark" aria-hidden="true">
              ✳
            </span>
            <span>Field notes · Vol. 01</span>
          </p>

          <span className="cover-masthead-note eyebrow">
            A portfolio in orbit
          </span>
        </header>

        <div className="cover-stage">
          <div className="cover-art-frame">
            <img
              className="space-art"
              src="/images/space-battle.webp"
              alt=""
              aria-hidden="true"
              fetchPriority="high"
              decoding="async"
            />

            <div className="cover-burst" aria-hidden="true">
              Beyond
              <br />
              the known!
            </div>
          </div>

          <div className="cover-title-block">
            <p className="cover-role eyebrow">
              Software Engineer <span aria-hidden="true">✳</span>
            </p>

            <h1 id="hero-title">
              <span className="cover-title-line">Saksham</span>
              <span className="cover-title-line cover-title-line--second">
                Yadav<span className="title-period">.</span>
              </span>
            </h1>
          </div>

          <div className="cover-info-grid">
            <div className="cover-narration">
              <p className="cover-narration-label eyebrow">From the logbook</p>

              <p className="cover-intro">
                I build thoughtful software and explore the places where
                engineering meets imagination. Solve the problems by code, and
                trying to change the code into a canvas. Every project is
                another opportunity to learn, experiment and solve problems.
              </p>

              <div className="hero-actions">
                <ActionButton
                  href="#projects"
                  className="cover-action cover-action--projects"
                >
                  Explore projects
                  <ArrowUpRight size={18} aria-hidden="true" />
                </ActionButton>

                <ActionButton
                  href="https://github.com/SakshamYadav1000"
                  variant="secondary"
                  target="_blank"
                  rel="noreferrer"
                  className="cover-action"
                >
                  <Github size={18} aria-hidden="true" />
                  GitHub
                </ActionButton>
              </div>
            </div>

            <div className="cover-about">
              <p className="cover-about-label eyebrow">The explorer's notes</p>

              <h2>
                Curious by nature.
                <br />
                <span>Driven to build.</span>
              </h2>

              <p className="cover-about-copy">
                I'm a software engineering enthusiast focused on understanding
                systems, strengthening my foundations and turning ideas into
                useful software through practical projects.
              </p>

              <a
                className="cover-resume-link"
                href="/resume.pdf"
                target="_blank"
                rel="noreferrer"
                aria-label="Open resume PDF in a new tab"
              >
                <Download size={17} aria-hidden="true" />
                View resume
                <ArrowUpRight size={16} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </article>
    </section>
  );
}
