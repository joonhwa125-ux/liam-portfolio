import { site } from "@/data/site";

export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-3xl px-6 pt-8 pb-24 sm:pt-10 sm:pb-32">
        <p className="mb-6 inline-flex items-center gap-2 rounded-full border border-[var(--color-border)] px-3 py-1 text-xs font-medium text-[var(--color-fg-muted)]">
          <span
            aria-hidden="true"
            className="inline-block h-1.5 w-1.5 rounded-full bg-emerald-500"
          />
          현재 새로운 프로젝트를 받고 있습니다
        </p>

        <h1
          id="hero-heading"
          className="text-4xl font-semibold tracking-tight text-[var(--color-fg)] sm:text-5xl"
        >
          {site.name}
          <span lang="en">&apos;s portfolio</span>
          <span className="sr-only" lang="en">
            {" "}
            ({site.nameEn})
          </span>
        </h1>

        <p className="mt-3 text-lg text-[var(--color-fg-muted)]">
          {site.title}
        </p>

        <p className="mt-8 max-w-xl text-base leading-relaxed text-[var(--color-fg)] sm:text-lg">
          {site.tagline} 작은 도구가 큰 차이를 만듭니다 — 워크플로를 간결하게 만드는
          개발자 도구와 유틸리티를 설계하고 직접 만듭니다.
        </p>

        <div className="mt-10 flex flex-wrap items-center gap-3">
          <a
            href="#projects"
            className="inline-flex items-center gap-2 rounded-md bg-[var(--color-fg)] px-4 py-2.5 text-sm font-medium text-[var(--color-bg)] transition-opacity hover:opacity-90"
          >
            작업물 보기
            <span aria-hidden="true">→</span>
          </a>
          <a
            href="#contact"
            className="inline-flex items-center gap-2 rounded-md border border-[var(--color-border-strong)] px-4 py-2.5 text-sm font-medium text-[var(--color-fg)] transition-colors hover:bg-[var(--color-bg-subtle)]"
          >
            연락하기
          </a>
        </div>
      </div>
    </section>
  );
}
