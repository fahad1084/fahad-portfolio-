"use client";

import Image from "next/image";

const logLines = [
  "✓ compiled techify.apk",
  "✓ deployed urban-wheels",
  "> training vertex-flow model",
  "✓ 4 ML models shipped roadguard",
  "> building splitly",
  "✓ gemini vision integrated rated",
];

export default function Hero() {
  return (
    <section
      id="home"
      className="relative pt-40 pb-24 px-6 overflow-hidden noise-bg"
    >
      <div className="absolute inset-0 -z-10">
        <div className="absolute top-1/4 left-1/2 -translate-x-1/2 w-[600px] h-[600px] rounded-full bg-accent/10 blur-[120px]" />
      </div>

      <div className="mx-auto max-w-5xl">
        <div className="glass-panel bg-bg/50 rounded-3xl p-8 md:p-12 animate-[fadeUp_0.7s_ease-out]">
          <div className="grid md:grid-cols-[1.4fr_1fr] gap-8 items-center">
            {/* Left: text content */}
            <div>
              <p className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
                status: available for freelance &amp; internships
              </p>

              <h1 className="font-display font-semibold text-4xl md:text-5xl leading-[1.05] text-text mb-4">
                Muhammad Fahad Noor
              </h1>

              <p className="text-lg text-text-dim mb-8">
                Flutter &amp; frontend developer crafting seamless mobile and
                web experiences, final year CS student at Air University
                Islamabad, currently building{" "}
                <span className="text-text">Vertex Flow</span>, an automated
                ML training &amp; deployment platform.
              </p>

              <div className="flex flex-wrap gap-4">
                <a
                  href="#work"
                  className="rounded-full bg-accent text-bg font-medium px-6 py-3 text-sm hover:opacity-90 transition-opacity"
                >
                  View my work
                </a>
                <a
                  href="#contact"
                  className="rounded-full border border-glass-border px-6 py-3 text-sm text-text hover:border-accent hover:text-accent transition-colors"
                >
                  Get in touch
                </a>
              </div>
            </div>

            {/* Right: circular headshot with teal glow ring */}
            <div className="relative flex justify-center md:justify-end md:mr-10 order-first md:order-last">
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-64 h-64 md:w-72 md:h-72 rounded-full bg-accent/25 blur-[60px]" />
              </div>
              <div className="relative w-48 h-48 md:w-64 md:h-64 rounded-full ring-2 ring-accent/50 ring-offset-4 ring-offset-bg overflow-hidden">
                <Image
                  src="/fahad-avataR.png"
                  alt="Muhammad Fahad Noor"
                  fill
                  priority
                  sizes="(max-width: 768px) 12rem, 16rem"
                  className="object-cover"
                />
                <span className="absolute bottom-3 right-3 flex h-4 w-4 md:h-5 md:w-5">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex rounded-full h-full w-full bg-success border-[3px] border-bg" />
                </span>
              </div>
            </div>
          </div>

          {/* Signature element: build log ticker */}
          <div className="mt-10 rounded-xl bg-bg/60 border border-glass-border overflow-hidden">
            <div className="flex items-center gap-2 px-4 py-2 border-b border-glass-border">
              <span className="w-2.5 h-2.5 rounded-full bg-success/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-accent/50" />
              <span className="w-2.5 h-2.5 rounded-full bg-text-faint/50" />
              <span className="font-mono text-[10px] text-text-faint ml-2">
                build.log
              </span>
            </div>
            <div className="h-10 overflow-hidden relative">
              <div className="animate-[scrollUp_12s_linear_infinite] font-mono text-xs text-text-dim">
                {[...logLines, ...logLines].map((line, i) => (
                  <div key={i} className="px-4 py-2.5 leading-none">
                    {line}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>

      <style>{`
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(16px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes scrollUp {
          from { transform: translateY(0); }
          to { transform: translateY(-50%); }
        }
        @media (prefers-reduced-motion: reduce) {
          .animate-\\[scrollUp_12s_linear_infinite\\] { animation: none; }
        }
      `}</style>
    </section>
  );
}
