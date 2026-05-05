import { site } from "@/data/site";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2
          id="contact-heading"
          className="text-sm font-medium uppercase tracking-widest text-[var(--color-fg-muted)]"
        >
          Contact
          <span className="sr-only"> — 연락처</span>
        </h2>

        <p className="mt-6 max-w-xl text-base leading-relaxed text-[var(--color-fg)] sm:text-lg">
          새로운 협업, 도구 제안, 또는 그냥 인사도 환영합니다.
        </p>

        <ul className="mt-8 space-y-3" aria-label="연락 채널">
          <li>
            <a
              href={site.social.github}
              target="_blank"
              rel="noreferrer noopener"
              className="group inline-flex items-center gap-3 text-base font-medium text-[var(--color-fg)] hover:underline underline-offset-4"
            >
              <span
                aria-hidden="true"
                className="inline-flex h-9 w-9 items-center justify-center rounded-md border border-[var(--color-border)] transition-colors group-hover:bg-[var(--color-bg-subtle)]"
              >
                <GitHubIcon />
              </span>
              <span>GitHub</span>
              <span
                className="font-mono text-sm text-[var(--color-fg-muted)]"
                lang="en"
              >
                {site.social.githubHandle}
              </span>
              <span className="sr-only"> (새 창에서 열림)</span>
            </a>
          </li>
        </ul>
      </div>
    </section>
  );
}

function GitHubIcon() {
  return (
    <svg
      width="18"
      height="18"
      viewBox="0 0 24 24"
      fill="currentColor"
      role="img"
      aria-hidden="true"
      focusable="false"
    >
      <path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.58.11.79-.25.79-.56v-2c-3.2.7-3.88-1.36-3.88-1.36-.52-1.34-1.28-1.7-1.28-1.7-1.05-.72.08-.71.08-.71 1.16.08 1.77 1.2 1.77 1.2 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.24-1.28-5.24-5.69 0-1.26.45-2.29 1.19-3.1-.12-.29-.52-1.46.11-3.05 0 0 .97-.31 3.18 1.18a11.05 11.05 0 015.79 0c2.21-1.49 3.18-1.18 3.18-1.18.63 1.59.23 2.76.11 3.05.74.81 1.19 1.84 1.19 3.1 0 4.42-2.69 5.39-5.25 5.68.41.36.78 1.06.78 2.14v3.17c0 .31.21.68.8.56C20.21 21.39 23.5 17.07 23.5 12 23.5 5.65 18.35.5 12 .5z" />
    </svg>
  );
}
