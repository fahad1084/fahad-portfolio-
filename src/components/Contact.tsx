"use client";

import { useState, type FormEvent } from "react";
import { SiGithub, SiDiscord, SiReddit } from "react-icons/si";
import { FaLinkedin } from "react-icons/fa";
import type { IconType } from "react-icons";
import { resumeUrl, socials } from "@/data/content";

const socialIconMap: Record<string, IconType> = {
  SiGithub,
  FaLinkedin,
  SiDiscord,
  SiReddit,
};

const FORM_ENDPOINT = "https://formspree.io/f/xaewzlpo";

type Status = "idle" | "loading" | "success" | "error";

export default function Contact() {
  const [status, setStatus] = useState<Status>("idle");

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setStatus("loading");

    const form = e.currentTarget;
    const data = new FormData(form);

    try {
      const res = await fetch(FORM_ENDPOINT, {
        method: "POST",
        body: data,
        headers: { Accept: "application/json" },
      });

      if (res.ok) {
        setStatus("success");
        form.reset();
      } else {
        setStatus("error");
      }
    } catch {
      setStatus("error");
    }
  };

  return (
    <section id="contact" className="px-6 py-24">
      <div className="mx-auto max-w-5xl glass-panel rounded-3xl p-8 md:p-12">
        <div className="grid md:grid-cols-2 gap-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-widest text-accent mb-3">
              04 · Contact
            </p>
            <h2 className="font-display font-semibold text-3xl md:text-4xl text-text mb-4">
              Let&apos;s build something.
            </h2>
            <p className="text-text-dim leading-relaxed mb-8">
              Open to freelance work, internships, and collaboration.
              Fastest way to reach me is email — I usually reply within a
              day.
            </p>

            <a
              href={resumeUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent text-bg font-medium px-6 py-3 text-sm hover:opacity-90 transition-opacity mb-8"
            >
              Download Resume
            </a>

            <div className="flex flex-wrap gap-4">
              {socials.map((s) => {
                const Icon = socialIconMap[s.icon];
                return (
                  <a
                    key={s.label}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-mono text-xs uppercase tracking-widest text-text-dim hover:text-accent transition-colors"
                  >
                    {Icon && <Icon className="w-4 h-4" />}
                    {s.label}
                  </a>
                );
              })}
            </div>
          </div>

          {status === "success" ? (
            <div className="flex flex-col items-center justify-center text-center rounded-lg border border-accent/30 bg-accent-soft p-8">
              <p className="font-display font-semibold text-xl text-accent mb-2">
                Message sent.
              </p>
              <p className="text-sm text-text-dim mb-6">
                Thanks for reaching out — I&apos;ll get back to you soon.
              </p>
              <button
                onClick={() => setStatus("idle")}
                className="text-xs font-mono uppercase tracking-widest text-text-dim hover:text-accent transition-colors"
              >
                Send another message
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-text-faint block mb-2">
                  Name
                </label>
                <input
                  type="text"
                  name="name"
                  required
                  className="w-full rounded-lg bg-bg/60 border border-glass-border px-4 py-3 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-text-faint block mb-2">
                  Email
                </label>
                <input
                  type="email"
                  name="email"
                  required
                  className="w-full rounded-lg bg-bg/60 border border-glass-border px-4 py-3 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent"
                  placeholder="you@example.com"
                />
              </div>
              <div>
                <label className="font-mono text-[10px] uppercase tracking-widest text-text-faint block mb-2">
                  Message
                </label>
                <textarea
                  name="message"
                  required
                  rows={4}
                  className="w-full rounded-lg bg-bg/60 border border-glass-border px-4 py-3 text-sm text-text placeholder:text-text-faint focus:outline-none focus:border-accent resize-none"
                  placeholder="What are you building?"
                />
              </div>

              {status === "error" && (
                <p className="text-xs text-red-400">
                  Something went wrong — please try again or email me
                  directly.
                </p>
              )}

              <button
                type="submit"
                disabled={status === "loading"}
                className="w-full rounded-lg bg-accent text-bg font-medium px-6 py-3 text-sm hover:opacity-90 transition-opacity disabled:opacity-60 disabled:cursor-not-allowed"
              >
                {status === "loading" ? "Sending…" : "Send Message"}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
