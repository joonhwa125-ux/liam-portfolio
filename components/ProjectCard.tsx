import type { Project } from "@/data/projects";

type Props = { project: Project };

export function ProjectCard({ project }: Props) {
  const primaryHref = project.href ?? project.repo;

  return (
    <article
      aria-labelledby={`${project.slug}-title`}
      className="flex flex-col gap-3 border-b border-[var(--color-border)] py-6 last:border-b-0 sm:py-8"
    >
      <div className="flex items-baseline justify-between gap-4">
        <h3
          id={`${project.slug}-title`}
          className="text-lg font-medium tracking-tight text-[var(--color-fg)]"
        >
          {project.title}
        </h3>
        <span
          className="shrink-0 font-mono text-xs text-[var(--color-fg-subtle)]"
          aria-label={`연도: ${project.year}`}
        >
          {project.year}
        </span>
      </div>

      <p className="text-sm font-medium text-[var(--color-fg-muted)]">
        {project.tagline}
      </p>

      <p className="max-w-2xl text-sm leading-relaxed text-[var(--color-fg-muted)]">
        {project.description}
      </p>

      <ul
        aria-label={`${project.title} 사용 기술`}
        className="mt-1 flex flex-wrap gap-1.5"
      >
        {project.tags.map((tag) => (
          <li
            key={tag}
            className="rounded border border-[var(--color-border)] px-2 py-0.5 font-mono text-xs text-[var(--color-fg-muted)]"
          >
            {tag}
          </li>
        ))}
      </ul>

      {primaryHref && (
        <a
          href={primaryHref}
          target="_blank"
          rel="noreferrer noopener"
          className="mt-2 inline-flex items-center gap-1 self-start text-sm font-medium text-[var(--color-fg)] hover:underline underline-offset-4"
        >
          자세히 보기
          <span aria-hidden="true">↗</span>
          <span className="sr-only">
            {" "}
            — {project.title} (새 창에서 열림)
          </span>
        </a>
      )}
    </article>
  );
}
