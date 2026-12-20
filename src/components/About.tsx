import { projects } from "@/data/content";

// Counted from the project list, so the numbers stay right when projects are added.
const stats = [
  {
    value: String(projects.filter((p) => p.status !== "in-development").length),
    label: "shipped projects",
  },
  { value: "7th", label: "semester → FYP" },
  {
    value: String(projects.filter((p) => p.categories.includes("AI/ML")).length),
    label: "AI-integrated apps",
  },
];

export default function About() {
  return (
    <section id="about" className="relative px-6 py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/3 left-0 -translate-x-1/3 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-5xl grid md:grid-cols-[1fr_1.3fr] gap-12 items-start">
        <div>
          <p className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
            01 · About
          </p>
          <h2 className="font-display font-semibold text-4xl md:text-5xl leading-tight text-text">
            Building things that ship, not just prototypes.
          </h2>
        </div>

        <div className="space-y-6">
          <p className="text-text-dim leading-relaxed">
            I&apos;m a final year Computer Science student at Air University
            Islamabad, focused on app development and frontend engineering.
            I work mainly in Flutter for cross-platform mobile apps and
            React for the web, with a growing focus on wiring AI directly
            into product experiences, from computer-vision outfit scoring
            to a full ML training platform for my final year project.
          </p>
          <p className="text-text-dim leading-relaxed">
            Outside of coursework, I build and ship personal projects end to
            end (design, frontend, backend, and deployment), and I&apos;m
            currently exploring course-based CS Master&apos;s programs
            abroad while finishing my degree.
          </p>

          <div className="grid grid-cols-3 gap-4 pt-4">
            {stats.map((stat) => (
              <div
                key={stat.label}
                className="glass-panel rounded-xl p-4 text-center"
              >
                <p className="font-display font-semibold text-2xl text-accent">
                  {stat.value}
                </p>
                <p className="text-xs text-text-faint mt-1">{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
