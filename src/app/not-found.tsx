import Link from "next/link";

export default function NotFound() {
  return (
    <main className="min-h-screen flex items-center justify-center px-6 noise-bg">
      <div className="glass-panel rounded-3xl p-10 md:p-14 max-w-lg w-full text-center">
        <p className="font-mono text-xs uppercase tracking-widest text-accent mb-4">
          error: 404
        </p>

        <h1 className="font-display font-semibold text-3xl md:text-4xl text-text mb-4">
          This page doesn&apos;t exist.
        </h1>

        <p className="text-text-dim mb-8">
          The page you&apos;re looking for was moved, renamed, or never
          existed in the first place.
        </p>

        <div className="rounded-xl bg-bg/60 border border-glass-border overflow-hidden mb-8 text-left">
          <div className="flex items-center gap-2 px-4 py-2 border-b border-glass-border">
            <span className="w-2.5 h-2.5 rounded-full bg-red-400/70" />
            <span className="w-2.5 h-2.5 rounded-full bg-accent/50" />
            <span className="w-2.5 h-2.5 rounded-full bg-text-faint/50" />
            <span className="font-mono text-[10px] text-text-faint ml-2">
              error.log
            </span>
          </div>
          <div className="font-mono text-xs text-text-dim px-4 py-3 leading-relaxed">
            <span className="text-red-400">✗</span> route not found
            <br />
            <span className="text-accent">→</span> redirecting you home
          </div>
        </div>

        <Link
          href="/"
          className="inline-flex items-center gap-2 rounded-full bg-accent text-bg font-medium px-6 py-3 text-sm hover:opacity-90 transition-opacity"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
