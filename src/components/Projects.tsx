import { projects } from "../data/projects";
import { useReveal } from "../hooks/useReveal";
import type { Project } from "../types";

function ProjectCard({ project }: { project: Project }) {
  return (
    <div className="project-card">
      <div className="project-top">
        <span className="project-index">{project.index}</span>
        <span className={`project-tag ${project.tagType === "work" ? "work" : ""}`}>
          {project.tag}
        </span>
      </div>
      <h3 className="project-title">{project.title}</h3>
      <p className="project-desc">{project.description}</p>
      <div className="project-stack">
        {project.stack.map((tech) => (
          <span key={tech}>{tech}</span>
        ))}
      </div>
    </div>
  );
}

export function Projects() {
  const headRef = useReveal<HTMLDivElement>();
  const gridRef = useReveal<HTMLDivElement>();

  return (
    <section id="projects">
      <div className="sec-head reveal" ref={headRef}>
        <span className="sec-num">03 — Layihələr</span>
        <h2 className="sec-title">Sıfırdan qurduğum işlər.</h2>
      </div>

      <div className="project-grid reveal-stagger" ref={gridRef}>
        {projects.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>
    </section>
  );
}
