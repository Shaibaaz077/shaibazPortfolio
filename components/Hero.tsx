"use client";

import { ArrowDown, ArrowUpRight, Github, Linkedin, Mail, MapPin } from "lucide-react";
import { usePortfolio } from "@/lib/store";

export default function Hero() {
  const { data } = usePortfolio();
  const p = data.profile;
  const firstSkills = data.skills.flatMap((s) => s.items).slice(0, 6);

  return (
    <section id="top" className="relative overflow-hidden pt-32 pb-20 sm:pt-40">
      <div className="bg-grid pointer-events-none absolute inset-0" />
      <div className="pointer-events-none absolute -top-40 left-1/2 h-[480px] w-[780px] -translate-x-1/2 rounded-full bg-violet-600/20 blur-[120px]" />
      <div className="pointer-events-none absolute top-40 right-0 h-72 w-72 rounded-full bg-blue-500/10 blur-[100px]" />

      <div className="relative mx-auto grid max-w-6xl items-center gap-14 px-5 lg:grid-cols-[1.15fr_0.85fr]">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-emerald-400/20 bg-emerald-400/10 px-3.5 py-1.5 text-xs font-medium text-emerald-300">
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-emerald-400" />
            Open to frontend opportunities
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-[1.08] tracking-tight text-white sm:text-6xl">
            Hi, I&apos;m <span className="text-gradient">{p.name}</span>
          </h1>
          <p className="mt-3 text-xl font-medium text-gray-300 sm:text-2xl">{p.title}</p>
          <p className="mt-5 max-w-xl text-base leading-relaxed text-gray-400 sm:text-lg">{p.tagline}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 transition hover:brightness-110"
            >
              View my work <ArrowDown size={16} />
            </a>
            <a
              href="#contact"
              className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/5"
            >
              Get in touch <ArrowUpRight size={16} />
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-gray-400">
            <span className="inline-flex items-center gap-2">
              <MapPin size={15} className="text-violet-300" /> {p.location}
            </span>
            <a href={`mailto:${p.email}`} className="inline-flex items-center gap-2 hover:text-white">
              <Mail size={15} className="text-violet-300" /> {p.email}
            </a>
            <span className="flex items-center gap-3">
              {p.github && (
                <a href={p.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="hover:text-white">
                  <Github size={18} />
                </a>
              )}
              {p.linkedin && (
                <a href={p.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="hover:text-white">
                  <Linkedin size={18} />
                </a>
              )}
            </span>
          </div>
        </div>

        <div className="relative hidden lg:block">
          <div className="animate-float glass rounded-2xl p-5 shadow-2xl shadow-violet-900/20">
            <div className="mb-4 flex items-center gap-1.5">
              <span className="h-3 w-3 rounded-full bg-red-400/80" />
              <span className="h-3 w-3 rounded-full bg-yellow-400/80" />
              <span className="h-3 w-3 rounded-full bg-green-400/80" />
              <span className="ml-3 text-xs text-gray-500">developer.ts</span>
            </div>
            <pre className="overflow-hidden font-mono text-[13px] leading-7 text-gray-300">
              <code>
                <span className="text-violet-300">const</span> developer = {"{"}
                {"\n"}  name: <span className="text-emerald-300">&quot;{p.name}&quot;</span>,
                {"\n"}  role: <span className="text-emerald-300">&quot;{p.title}&quot;</span>,
                {"\n"}  stack: [
                {firstSkills.map((s) => `\n    "${s}",`).join("")}
                {"\n"}  ],
                {"\n"}  shipping: <span className="text-amber-300">true</span>,
                {"\n"}
                {"}"};
              </code>
            </pre>
          </div>
        </div>
      </div>

      <div className="relative mx-auto mt-16 grid max-w-6xl grid-cols-2 gap-4 px-5 md:grid-cols-4">
        {p.stats.map((s) => (
          <div key={s.id} className="glass rounded-2xl p-5 text-center">
            <div className="text-gradient text-3xl font-bold">{s.value}</div>
            <div className="mt-1 text-sm text-gray-400">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
