export type Project = {
  slug: string;
  title: string;
  tagline: string;
  description: string;
  year: string;
  tags: string[];
  href?: string;
  repo?: string;
};

export const projects: Project[] = [
  {
    slug: "project-alpha",
    title: "Project Alpha",
    tagline: "Developer productivity CLI",
    description:
      "A command-line tool that streamlines repetitive development workflows. Configurable, scriptable, and built to fit existing pipelines.",
    year: "2026",
    tags: ["TypeScript", "Node.js", "CLI"],
  },
  {
    slug: "tool-beta",
    title: "Tool Beta",
    tagline: "Build-time analysis utility",
    description:
      "An ergonomic utility for inspecting and reporting on build artifacts, designed to slot into CI without configuration overhead.",
    year: "2025",
    tags: ["Rust", "WASM", "Tooling"],
  },
  {
    slug: "devkit-gamma",
    title: "Devkit Gamma",
    tagline: "Component starter kit",
    description:
      "An opinionated starter kit for shipping accessible UI components quickly, with sensible defaults and zero-runtime styles.",
    year: "2025",
    tags: ["React", "Tailwind", "a11y"],
  },
];
