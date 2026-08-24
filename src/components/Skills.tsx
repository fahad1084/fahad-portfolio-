import {
  SiFlutter,
  SiDart,
  SiReact,
  SiHtml5,
  SiSharp,
  SiDotnet,
  SiPython,
  SiFirebase,
  SiSupabase,
} from "react-icons/si";
import { Cloud, Braces, LayoutGrid, Database } from "lucide-react";
import type { IconType } from "react-icons";
import { skills } from "@/data/content";

const iconMap: Record<string, IconType> = {
  SiFlutter,
  SiDart,
  SiReact,
  SiJavascript: Braces,
  SiHtml5,
  SiSharp,
  SiDotnet,
  SiPython,
  SiFirebase,
  SiSupabase,
  SiAmazonwebservices: Cloud,
  SiMysql: Database,
  SiBootstrap: LayoutGrid,
};

export default function Skills() {
  return (
    <section id="skills" className="relative px-6 py-24 overflow-hidden">
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-[280px] right-0 translate-x-1/3 w-[500px] h-[500px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-5xl">
        <p className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
          02 · Stack
        </p>
        <h2 className="font-display font-semibold text-3xl md:text-4xl text-text mb-10">
          Tools I reach for.
        </h2>

        <div className="grid grid-cols-3 md:grid-cols-6 auto-rows-[80px] md:auto-rows-[90px] gap-3">
          {skills.map((skill) => {
            const Icon = iconMap[skill.icon];
            return (
              <div
                key={skill.name}
                className={`rounded-xl flex items-center justify-center text-center transition-all duration-300 hover:-translate-y-0.5 group ${
                  skill.featured
                    ? "col-span-3 row-span-1 md:col-span-2 md:row-span-2 flex-row md:flex-col gap-3 md:gap-2 bg-accent-soft border border-accent/40 hover:border-accent"
                    : "col-span-1 row-span-1 flex-col gap-2 glass-panel hover:border-accent/40"
                }`}
              >
                {Icon && (
                  <Icon
                    className={`transition-colors ${
                      skill.featured
                        ? "w-8 h-8 md:w-9 md:h-9 text-accent"
                        : "w-5 h-5 text-text-dim group-hover:text-accent"
                    }`}
                  />
                )}
                <span
                  className={`font-mono ${
                    skill.featured
                      ? "text-xs md:text-sm text-accent"
                      : "text-[10px] text-text-dim"
                  }`}
                >
                  {skill.name}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
