const skills = [
  "TypeScript",
  "React / Next.js",
  "Node.js",
  "Rust",
  "CLI / DX 툴링",
  "Tailwind CSS",
  "Accessibility (WCAG 2.2)",
];

export function About() {
  return (
    <section
      id="about"
      aria-labelledby="about-heading"
      className="border-b border-[var(--color-border)]"
    >
      <div className="mx-auto max-w-3xl px-6 py-20">
        <h2
          id="about-heading"
          className="text-sm font-medium uppercase tracking-widest text-[var(--color-fg-muted)]"
        >
          About
          <span className="sr-only"> — 저에 대하여</span>
        </h2>

        <div className="mt-6 grid gap-10 sm:grid-cols-3">
          <div className="sm:col-span-2">
            <p className="text-base leading-relaxed text-[var(--color-fg)] sm:text-lg">
              저는 매일 쓰는 작은 도구가 결국 생산성을 결정한다고 믿습니다.
              그래서 CLI, 빌드 유틸리티, 구성요소 키트처럼 기반에 가까운 것을
              주로 만듭니다.
            </p>
            <p className="mt-4 text-base leading-relaxed text-[var(--color-fg-muted)]">
              결과물은 단순할수록 좋다고 생각해서, 화려한 인터랙션보다
              일관된 행동·접근성·문서화에 더 많은 시간을 씁니다.
            </p>
          </div>

          <div>
            <h3
              id="skills-heading"
              className="text-sm font-medium text-[var(--color-fg)]"
            >
              주요 스택
            </h3>
            <ul
              aria-labelledby="skills-heading"
              className="mt-3 space-y-1.5 text-sm text-[var(--color-fg-muted)]"
            >
              {skills.map((s) => (
                <li key={s} className="flex items-center gap-2">
                  <span
                    aria-hidden="true"
                    className="inline-block h-1 w-1 rounded-full bg-[var(--color-border-strong)]"
                  />
                  {s}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
