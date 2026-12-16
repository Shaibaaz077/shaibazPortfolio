"use client";

import { ArrowUpRight, Github } from "lucide-react";
import { usePortfolio } from "@/lib/store";
import Reveal from "./Reveal";
import Section from "./Section";

const gradients = [
  "from-violet-600/40 via-blue-600/30 to-transparent",
  "from-emerald-500/30 via-teal-600/30 to-transparent",
  "from-amber-500/30 via-rose-600/30 to-transparent",
  "from-sky-500/30 via-indigo-600/30 to-transparent",
];

export default function Projects() {
  const { data } = usePortfolio();
  return (
    <Section id="projects" eyebrow="Projects" title="Selected work">
      {data.projects.length === 0 && (
        <p className="text-gray-400">No projects yet. Add some from the admin dashboard.</p>
      )}
      <div className="grid gap-6 md:grid-cols-2">
        {data.projects.map((p, i) => (
          <Reveal key={p.id} delay={(i % 2) * 100}>
            <article className="glass group flex h-full flex-col overflow-hidden rounded-2xl transition hover:-translate-y-1 hover:border-violet-400/40">
              <div className={`relative h-44 bg-gradient-to-br ${gradients[i % gradients.length]}`}>
                {p.imageUrl ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <img src={p.imageUrl} alt={p.title} className="h-full w-full object-cover" />
                ) : (
                  <div className="grid h-full place-items-center text-5xl font-bold text-white/20">
                    {p.title.slice(0, 2).toUpperCase()}
                  </div>
                )}
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="text-xl font-semibold text-white">{p.title}</h3>
                <p className="text-sm text-violet-300">{p.subtitle}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-gray-400">{p.description}</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {p.tech.map((t) => (
                    <span key={t} className="rounded-md bg-white/5 px-2.5 py-1 text-xs text-gray-300">
                      {t}
                    </span>
                  ))}
                </div>
                {(p.liveUrl || p.githubUrl) && (
                  <div className="mt-5 flex gap-3">
                    {p.liveUrl && (
                      <a
                        href={p.liveUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg bg-white px-4 py-2 text-sm font-semibold text-gray-900 hover:bg-gray-200"
                      >
                        Live demo <ArrowUpRight size={15} />
                      </a>
                    )}
                    {p.githubUrl && (
                      <a
                        href={p.githubUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-lg border border-white/15 px-4 py-2 text-sm font-semibold text-white hover:bg-white/5"
                      >
                        <Github size={15} /> Code
                      </a>
                    )}
                  </div>
                )}
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
