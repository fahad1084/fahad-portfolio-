"use client";

import { useMemo, useState } from "react";
import { projects, type ProjectCategory } from "@/data/content";
import ProjectCard from "./ProjectCard";

const filters: ("All" | ProjectCategory)[] = [
  "All",
  "Flutter",
  "Web",
  "AI/ML",
  "Data",
];

export default function ProjectGrid() {
  const [active, setActive] = useState<"All" | ProjectCategory>("All");

  const visible = useMemo(() => {
    if (active === "All") return projects;
    return projects.filter((p) => p.categories.includes(active));
  }, [active]);

  return (
    <section id="work" className="px-6 py-24">
      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
          03 · Work
        </p>
        <div className="flex flex-wrap items-end justify-between gap-6 mb-10">
          <h2 className="font-display font-semibold text-3xl md:text-4xl text-text">
            Things I&apos;ve shipped.
          </h2>

          <div className="flex flex-wrap gap-2">
            {filters.map((f) => (
              <button
                key={f}
                onClick={() => setActive(f)}
                className={`rounded-full px-4 py-2 text-xs font-mono uppercase tracking-widest transition-colors ${
                  active === f
                    ? "bg-accent text-bg"
                    : "glass-panel text-text-dim hover:text-accent"
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {visible.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
