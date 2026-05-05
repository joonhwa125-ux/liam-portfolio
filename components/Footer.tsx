import { site } from "@/data/site";
import { CurrentYear } from "./CurrentYear";

export function Footer() {
  return (
    <footer className="border-t border-[var(--color-border)]">
      <div className="mx-auto flex max-w-3xl flex-col items-start justify-between gap-2 px-6 py-8 text-sm text-[var(--color-fg-muted)] sm:flex-row sm:items-center">
        <p>
          © <CurrentYear /> {site.name}{" "}
          <span lang="en">({site.nameEn})</span>. All rights reserved.
        </p>
        <p className="font-mono text-xs" lang="en">
          Built with Next.js · Tailwind
        </p>
      </div>
    </footer>
  );
}
