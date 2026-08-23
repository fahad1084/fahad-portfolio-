"use client";

export default function Footer() {
  return (
    <footer className="px-6 py-8 border-t border-glass-border">
      <div className="mx-auto max-w-5xl grid grid-cols-1 sm:grid-cols-3 items-center gap-4 font-mono text-xs uppercase tracking-widest text-text-faint">
        <p className="text-center sm:text-left">
          Muhammad Fahad Noor © {new Date().getFullYear()}
        </p>
        <p className="text-center">Flutter / React / AI</p>
        <a
          href="#home"
          className="hover:text-accent transition-colors inline-flex items-center gap-1.5 justify-center sm:justify-end"
        >
          Back to top <span aria-hidden>↑</span>
        </a>
      </div>
    </footer>
  );
}
