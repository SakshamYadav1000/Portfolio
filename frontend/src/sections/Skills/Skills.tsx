import { ArrowUpRight, Code2, Database, Layers3, Terminal } from "lucide-react";
import "./Skills.css";

type SkillGroup = {
  number: string;
  title: string;
  description: string;
  skills: string[];
  icon: typeof Code2;
};

const skillGroups: SkillGroup[] = [
  {
    number: "01",
    title: "Languages",
    description: "Programming and markup languages",
    skills: ["Python", "C++", "SQL · PostgreSQL", "HTML", "CSS"],
    icon: Code2,
  },
  {
    number: "02",
    title: "Core Concepts",
    description: "Foundations of software engineering",
    skills: [
      "Data Structures & Algorithms",
      "OOP",
      "DBMS",
      "REST APIs",
      "Linux",
    ],
    icon: Layers3,
  },
  {
    number: "03",
    title: "Frameworks & Libraries",
    description: "Tools used to build and test software",
    skills: [
      "FastAPI",
      "SQLAlchemy",
      "Pydantic",
      "Alembic",
      "Pytest",
      "Scikit-learn",
      "Pandas",
      "NumPy",
    ],
    icon: Database,
  },
  {
    number: "04",
    title: "Developer Tools",
    description: "Development workflow and tooling",
    skills: ["Git", "GitHub", "Docker", "VS Code"],
    icon: Terminal,
  },
];

const projectExposure = ["React", "TypeScript", "Vite"];

export function Skills() {
  return (
    <section
      className="skills-section"
      id="skills"
      tabIndex={-1}
      aria-labelledby="skills-heading"
    >
      <div className="skills-inner container">
        <header className="skills-header">
          <div className="skills-heading-copy">
            <p className="skills-kicker eyebrow">
              <span>Chapter 03</span>
              <span className="skills-kicker-rule" aria-hidden="true" />
              <span>Technical inventory</span>
            </p>

            <h2 id="skills-heading-copy">Tools of the trade.</h2>

            <p className="skills-intro">
              Technologies, concepts, and tools I've been learning and working
              with.
            </p>
          </div>

          <div className="skills-header-stamp" aria-hidden="true">
            <span>FIELD</span>
            <strong>MANUAL</strong>
            <span>NO. 003</span>
          </div>
        </header>

        <div className="skills-grid">
          {skillGroups.map((group) => {
            const Icon = group.icon;

            return (
              <article className="skill-group" key={group.number}>
                <div className="skill-group-topline">
                  <span className="skill-group-number">
                    INDEX / {group.number}
                  </span>
                  <Icon size={21} aria-hidden="true" />
                </div>

                <div className="skill-group-heading">
                  <h3>{group.title}</h3>
                  <p>{group.description}</p>
                </div>

                <ul className="skill-list">
                  {group.skills.map((skill) => (
                    <li key={skill}>{skill}</li>
                  ))}
                </ul>
              </article>
            );
          })}
        </div>

        <div className="skills-additional">
          <div className="skills-additional-heading">
            <p className="eyebrow">Project stack exposure</p>
            <h3>Beyond the core toolkit.</h3>
            <p>
              Additional technologies used while developing and working with
              project codebases.
            </p>
          </div>

          <div className="skills-additional-list">
            {projectExposure.map((technology) => (
              <span key={technology}>{technology}</span>
            ))}
          </div>
        </div>

        <div className="skills-problem-solving">
          <div className="skills-problem-solving-mark" aria-hidden="true">
            <Code2 size={25} />
          </div>

          <div className="skills-problem-solving-copy">
            <p className="eyebrow">Problem solving</p>
            <h3>100+ problems solved.</h3>
            <p>
              Practising Data Structures and Algorithms through LeetCode, with a
              focus on strengthening problem-solving fundamentals.
            </p>
          </div>

          <a
            className="skills-leetcode-link"
            href="https://leetcode.com/u/SakshamYadav1000/"
            target="_blank"
            rel="noreferrer"
          >
            LeetCode
            <ArrowUpRight size={17} aria-hidden="true" />
          </a>
        </div>

        <footer className="skills-footer">
          <span className="eyebrow">Knowledge in progress</span>
          <span className="skills-footer-star" aria-hidden="true">
            ✳
          </span>
          <span className="eyebrow">Always learning</span>
        </footer>
      </div>
    </section>
  );
}
