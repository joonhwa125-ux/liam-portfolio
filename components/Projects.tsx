import { projects } from "@/data/projects";
import { ProjectCard } from "./ProjectCard";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-heading"
      className="border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-3xl px-6 py-20">
        <div className="flex items-baseline justify-between">
          <h2
            id="projects-heading"
            className="text-sm font-medium uppercase tracking-widest text-[var(--color-fg-muted)]"
          >
            Projects
            <span className="sr-only"> — 작업물</span>
          </h2>
          <span className="font-mono text-xs text-[var(--color-fg-subtle)]">
            {projects.length.toString().padStart(2, "0")}개
          </span>
        </div>

        <ul className="mt-2" aria-label="프로젝트 목록 — 최신순">
          {projects.map((project) => (
            <li key={project.slug}>
              <ProjectCard project={project} />
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
