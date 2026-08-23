import type { Project } from "@/data/content";

export default function ProjectCard({ project }: { project: Project }) {
  const inProgress = project.status === "in-development";

  return (
    <article
      className={`rounded-2xl p-6 flex flex-col h-full transition-all duration-300 hover:-translate-y-1 ${
        inProgress
          ? "bg-glass border border-dashed border-amber-400/30 backdrop-blur-[16px] hover:border-amber-400/60"
          : "glass-panel hover:border-accent/40"
      }`}
    >
      <div className="flex items-start justify-between gap-3 mb-3">
        <h3 className="font-display font-semibold text-xl text-text">
          {project.name}
        </h3>

        {inProgress ? (
          <span className="flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-widest text-amber-400 bg-amber-400/10 rounded-full px-2.5 py-1 shrink-0">
            <span className="relative flex h-1.5 w-1.5">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-amber-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-amber-400" />
            </span>
            In Development
          </span>
        ) : (
          project.featured && (
            <span className="font-mono text-[10px] uppercase tracking-widest text-accent bg-accent-soft rounded-full px-2.5 py-1 shrink-0">
              Featured
            </span>
          )
        )}
      </div>

      <p
        className={`font-mono text-xs mb-3 ${
          inProgress ? "text-amber-400/80" : "text-accent"
        }`}
      >
        {project.tagline}
      </p>

      <p
        className={`text-sm leading-relaxed mb-5 flex-1 ${
          inProgress ? "text-text-dim/80" : "text-text-dim"
        }`}
      >
        {project.description}
      </p>

      <div className="flex flex-wrap gap-2 mb-5">
        {project.stack.map((tech) => (
          <span
            key={tech}
            className="font-mono text-[10px] uppercase tracking-wide text-text-faint border border-glass-border rounded-full px-2.5 py-1"
          >
            {tech}
          </span>
        ))}
      </div>

      {project.links.length > 0 ? (
        <div className="flex gap-4 mt-auto pt-2 border-t border-glass-border">
          {project.links.map((link) => (
            <a
              key={link.url}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="text-sm text-text hover:text-accent transition-colors inline-flex items-center gap-1"
            >
              {link.label} <span aria-hidden>→</span>
            </a>
          ))}
        </div>
      ) : (
        <div className="mt-auto pt-2 border-t border-glass-border">
          <span className="text-sm text-text-faint italic">
            Private repository
          </span>
        </div>
      )}
    </article>
  );
}
