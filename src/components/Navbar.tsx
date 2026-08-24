"use client";

import { useEffect, useRef, useState } from "react";
import { Menu, X } from "lucide-react";

const links = [
  { label: "About", href: "#about" },
  { label: "Work", href: "#work" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [active, setActive] = useState<string>("");
  const [mobileOpen, setMobileOpen] = useState(false);
  const [indicator, setIndicator] = useState({ left: 0, width: 0, opacity: 0 });
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  // Scroll-spy: track which section is currently in view
  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.href.slice(1)))
      .filter((el): el is HTMLElement => el !== null);

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(`#${entry.target.id}`);
          }
        });
      },
      { rootMargin: "-45% 0px -50% 0px", threshold: 0 }
    );

    sections.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  // Move the sliding indicator under the active link (desktop only)
  useEffect(() => {
    const el = linkRefs.current[active];
    if (el) {
      setIndicator({ left: el.offsetLeft, width: el.offsetWidth, opacity: 1 });
    } else {
      setIndicator((prev) => ({ ...prev, opacity: 0 }));
    }
  }, [active]);

  // Close mobile menu on any hash link click
  const closeMobile = () => setMobileOpen(false);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-500 ease-out ${
        scrolled || mobileOpen
          ? "bg-bg/90 backdrop-blur-xl border-b border-glass-border shadow-[0_8px_30px_rgba(0,0,0,0.35)] py-3"
          : "bg-transparent py-5"
      }`}
    >
      <nav className="mx-auto max-w-5xl px-6 flex items-center justify-between">
        <a
          href="#home"
          onClick={closeMobile}
          className="flex items-center gap-2.5 group"
        >
          <span className="flex items-center justify-center w-9 h-9 rounded-lg border border-accent/40 bg-accent-soft font-display font-semibold text-sm text-accent tracking-tight transition-transform duration-300 group-hover:scale-105">
            FN
          </span>
          <span className="font-display font-semibold text-sm text-text tracking-tight">
            Fahad Noor
          </span>
        </a>

        <ul className="hidden md:flex items-center gap-8 font-mono text-xs uppercase tracking-widest text-text-dim relative">
          {links.map((link) => (
            <li key={link.href}>
              <a
                ref={(el) => {
                  linkRefs.current[link.href] = el;
                }}
                href={link.href}
                className={`pb-1 transition-colors ${
                  active === link.href ? "text-accent" : "hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <span
            className="absolute -bottom-1 h-[1.5px] bg-accent transition-all duration-300 ease-out"
            style={{
              left: indicator.left,
              width: indicator.width,
              opacity: indicator.opacity,
            }}
          />
        </ul>

        <a
          href="#contact"
          className="hidden md:inline-flex items-center gap-2 rounded-full border border-glass-border px-4 py-2 text-xs font-mono uppercase tracking-widest text-text hover:border-accent hover:text-accent transition-colors"
        >
          Let&apos;s talk
        </a>

        {/* Mobile hamburger toggle */}
        <button
          onClick={() => setMobileOpen((prev) => !prev)}
          className="md:hidden flex items-center justify-center w-9 h-9 rounded-lg border border-glass-border text-text"
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
        >
          {mobileOpen ? <X size={18} /> : <Menu size={18} />}
        </button>
      </nav>

      {/* Mobile dropdown panel */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-300 ease-out ${
          mobileOpen ? "max-h-80 opacity-100 mt-3" : "max-h-0 opacity-0"
        }`}
      >
        <ul className="mx-auto max-w-5xl px-6 flex flex-col gap-1 font-mono text-sm uppercase tracking-widest text-text-dim">
          {links.map((link) => (
            <li key={link.href}>
              <a
                href={link.href}
                onClick={closeMobile}
                className={`block py-3 border-b border-glass-border transition-colors ${
                  active === link.href ? "text-accent" : "hover:text-accent"
                }`}
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-4 pb-2">
            <a
              href="#contact"
              onClick={closeMobile}
              className="inline-flex items-center justify-center w-full gap-2 rounded-full border border-glass-border px-4 py-3 text-xs text-text hover:border-accent hover:text-accent transition-colors"
            >
              Let&apos;s talk
            </a>
          </li>
        </ul>
      </div>
    </header>
  );
}
