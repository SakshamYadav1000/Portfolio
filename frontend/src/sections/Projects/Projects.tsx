import { useState } from "react";
import {
  Activity,
  ArrowUpRight,
  ChevronDown,
  Github,
  ShieldCheck,
} from "lucide-react";
import "./Projects.css";

type Project = {
  id: string;
  number: string;
  name: string;
  category: string;
  description: string;
  solution: string;
  technologies: string[];
  status: string;
  repository: string;
  demo: string;
  detailPage: string;
};

type UpcomingProject = {
  id: string;
  number: string;
  name: string;
  category: string;
  status: string;
  description: string;
};

const projects: Project[] = [
  {
    id: "sentinel",
    number: "01",
    name: "Sentinel",
    category: "Machine Learning · FinTech",
    description:
      "Credit card fraud detection is a challenging problem: suspicious transactions are rare, and missing them can be costly.",
    solution:
      "A machine-learning application that analyzes transaction data, identifies potentially fraudulent activity, and presents the results through a web interface.",
    technologies: ["Python", "FastAPI", "React", "TypeScript", "Scikit-learn"],
    status: "Completed",
    repository: "https://github.com/SakshamYadav1000/Sentinel",
    demo: "https://sentinel-v2-z9xz.onrender.com/app",
    detailPage: "/projects/sentinel",
  },
];

const upcomingProjects: UpcomingProject[] = [
  {
    id: "shipgrid",
    number: "01",
    name: "Shipgrid",
    category: "Upcoming Project",
    status: "Planned",
    description: "Project details will be added as development progresses.",
  },
  {
    id: "hp1",
    number: "02",
    name: "HP1",
    category: "Upcoming Project",
    status: "Planned",
    description: "Project details will be added as development progresses.",
  },
];

function SentinelArtwork() {
  return (
    <div
      className="project-artwork"
      aria-label="Sentinel fraud detection interface preview"
    >
      <div className="sentinel-artwork-header">
        <span className="sentinel-brand">
          <ShieldCheck size={19} aria-hidden="true" />
          SENTINEL
        </span>
        <span className="sentinel-live">
          <span />
          ANALYSIS ACTIVE
        </span>
      </div>

      <div className="sentinel-artwork-body">
        <div className="sentinel-artwork-sidebar" aria-hidden="true">
          <span className="sentinel-sidebar-icon sentinel-sidebar-icon--active" />
          <span className="sentinel-sidebar-icon" />
          <span className="sentinel-sidebar-icon" />
          <span className="sentinel-sidebar-icon" />
        </div>

        <div className="sentinel-artwork-dashboard">
          <div className="sentinel-dashboard-heading">
            <span>TRANSACTION ANALYSIS</span>
            <Activity size={16} aria-hidden="true" />
          </div>

          <div className="sentinel-metrics">
            <div className="sentinel-metric">
              <span>TRANSACTIONS</span>
              <strong>2,847</strong>
            </div>
            <div className="sentinel-metric">
              <span>FLAGGED</span>
              <strong className="sentinel-metric-warning">12</strong>
            </div>
          </div>

          <div className="sentinel-chart">
            <div className="sentinel-chart-label">
              <span>ACTIVITY OVERVIEW</span>
              <span>24H</span>
            </div>
            <div className="sentinel-chart-bars" aria-hidden="true">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
          </div>

          <div className="sentinel-detection">
            <span className="sentinel-detection-icon">
              <ShieldCheck size={17} aria-hidden="true" />
            </span>
            <span>
              <strong>Threat detection</strong>
              <small>Model analysis complete</small>
            </span>
            <span className="sentinel-detection-status">SECURE</span>
          </div>
        </div>
      </div>

      <div className="sentinel-artwork-footer">
        <span>FRAUD DETECTION SYSTEM</span>
        <span>CASE FILE 001</span>
      </div>
    </div>
  );
}

export function Projects() {
  const [expandedProject, setExpandedProject] = useState<string | null>(null);

  function toggleUpcomingProject(projectId: string) {
    setExpandedProject((current) => (current === projectId ? null : projectId));
  }

  return (
    <section
      className="projects-section"
      id="projects"
      tabIndex={-1}
      aria-labelledby="projects-heading"
    >
      <div className="projects-inner container">
        <header className="projects-header">
          <div className="projects-heading-copy">
            <p className="projects-kicker eyebrow">
              <span>Chapter 02</span>
              <span className="projects-kicker-rule" aria-hidden="true" />
              <span>Selected projects</span>
            </p>

            <h2 id="projects-heading">Things I've built.</h2>
          </div>

          <div className="projects-header-stamp" aria-hidden="true">
            <span>PROJECT</span>
            <strong>ARCHIVE</strong>
            <span>EST. 2026</span>
          </div>
        </header>

        <div className="projects-subsection">
          <div className="projects-subsection-heading">
            <span className="eyebrow">01 / Completed work</span>
          </div>

          <div className="projects-list">
            {projects.map((project) => (
              <article className="project-card" key={project.id}>
                <div className="project-card-topline">
                  <span className="project-number">
                    FILE NO. {project.number}
                  </span>
                  <span className="project-status">
                    <span className="project-status-dot" />
                    {project.status}
                  </span>
                </div>

                <div className="project-card-layout">
                  <a
                    className="project-visual-link"
                    href={project.detailPage}
                    aria-label={`View ${project.name} case study`}
                  >
                    <SentinelArtwork />
                    <span className="project-visual-open">
                      <ArrowUpRight size={20} aria-hidden="true" />
                    </span>
                  </a>

                  <div className="project-card-content">
                    <p className="project-category eyebrow">
                      {project.category}
                    </p>

                    <h3>{project.name}</h3>

                    <p className="project-description">{project.description}</p>

                    <div className="project-solution">
                      <span className="project-solution-label eyebrow">
                        The approach
                      </span>
                      <p>{project.solution}</p>
                    </div>

                    <div className="project-technologies">
                      {project.technologies.map((technology) => (
                        <span key={technology}>{technology}</span>
                      ))}
                    </div>

                    <div className="project-card-actions">
                      <a
                        className="project-case-study"
                        href={project.detailPage}
                      >
                        Explore case study
                        <ArrowUpRight size={18} aria-hidden="true" />
                      </a>

                      <div className="project-external-links">
                        <a
                          href={project.repository}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} GitHub repository`}
                        >
                          <Github size={19} aria-hidden="true" />
                        </a>

                        <a
                          href={project.demo}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`${project.name} live demo`}
                        >
                          <ArrowUpRight size={19} aria-hidden="true" />
                        </a>
                      </div>
                    </div>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="upcoming-projects">
          <div className="projects-subsection-heading upcoming-projects-heading">
            <span className="eyebrow">02 / In the works</span>
          </div>

          <div className="upcoming-projects-list">
            {upcomingProjects.map((project) => {
              const isExpanded = expandedProject === project.id;
              const detailsId = `upcoming-${project.id}-details`;

              return (
                <article
                  className={`upcoming-project-card${isExpanded ? " is-expanded" : ""}`}
                  key={project.id}
                >
                  <button
                    className="upcoming-project-toggle"
                    type="button"
                    aria-expanded={isExpanded}
                    aria-controls={detailsId}
                    onClick={() => toggleUpcomingProject(project.id)}
                  >
                    <span className="upcoming-project-number">
                      {project.number}
                    </span>

                    <span className="upcoming-project-title">
                      <span className="upcoming-project-category eyebrow">
                        {project.category}
                      </span>
                      <span className="upcoming-project-name">
                        {project.name}
                      </span>
                    </span>

                    <span className="upcoming-project-status">
                      <span className="upcoming-project-status-dot" />
                      {project.status}
                    </span>

                    <span className="upcoming-project-indicator">
                      <ChevronDown size={22} aria-hidden="true" />
                    </span>
                  </button>

                  <div
                    className="upcoming-project-details"
                    id={detailsId}
                    hidden={!isExpanded}
                  >
                    <p>{project.description}</p>
                    <span className="upcoming-project-note eyebrow">
                      More information coming soon
                    </span>
                  </div>
                </article>
              );
            })}
          </div>
        </div>

        <footer className="projects-footer">
          <span className="eyebrow">End of transmission</span>
          <span className="projects-footer-star" aria-hidden="true">
            ✳
          </span>
          <span className="eyebrow">More projects to come</span>
        </footer>
      </div>
    </section>
  );
}
