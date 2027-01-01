import { githubUrl, projects } from "@/data/portfolio";

export default function ProjectsSection() {
  return (
    <section className="work-section" id="work">
      <div className="container section">
        <div className="section-heading">
          <div>
            <p className="eyebrow">THINGS I&apos;VE BUILT</p>
            <h2>
              Ideas, experiments
              <br />
              <em>& side projects.</em>
            </h2>
          </div>

          <p className="section-heading__note">
            A few things I&apos;ve made while exploring technology and
            bringing ideas to life.
            <a className="project-more-link" href={githubUrl} target="_blank" rel="noopener noreferrer">
              My GitHub <span aria-hidden="true">↗</span>
            </a>
          </p>
        </div>

        <div className="projects-grid">
          {projects.map((project) => (
            <a
              className="project-card"
              href={project.href}
              key={project.number}
              target={project.href.startsWith("http") ? "_blank" : undefined}
              rel={project.href.startsWith("http") ? "noopener noreferrer" : undefined}
            >
              <div className={`project-visual project-visual--${project.visual}`} aria-hidden="true">
                <span className="project-visual__category">
                  {project.number} / {project.category}
                </span>

                <span className="project-visual__symbol" aria-hidden="true">
                  {project.symbol}
                  <i>{project.accent}</i>
                </span>
              </div>

              <div className="project-card__details">
                <div>
                  <p>{project.type}</p>
                  <h3>{project.name}</h3>
                </div>
                <span className="project-card__arrow" aria-hidden="true">↗</span>
              </div>

              <p className="project-card__description">{project.description}</p>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
