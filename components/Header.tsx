import Link from "next/link";
import { site } from "@/data/site";

const nav = [
  { href: "#about", label: "About" },
  { href: "#projects", label: "Projects" },
  { href: "#contact", label: "Contact" },
];

export function Header() {
  return (
    <header className="sticky top-0 z-40 w-full border-b border-[var(--color-border)] bg-[var(--color-bg)]/85 backdrop-blur supports-[backdrop-filter]:bg-[var(--color-bg)]/65">
      <div className="mx-auto flex h-14 max-w-3xl items-center justify-between px-6">
        <Link
          href="/"
          className="font-medium tracking-tight text-[var(--color-fg)] hover:opacity-80"
          aria-label={`${site.name} 포트폴리오 홈으로 이동`}
        >
          {site.name} 포트폴리오
          <span className="sr-only" lang="en">
            {" "}
            ({site.nameEn})
          </span>
        </Link>
        <nav aria-label="주요 네비게이션">
          <ul className="flex items-center gap-1 text-sm">
            {nav.map((item) => (
              <li key={item.href}>
                <a
                  href={item.href}
                  className="rounded-md px-3 py-2 text-[var(--color-fg-muted)] transition-colors hover:text-[var(--color-fg)]"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  );
}
