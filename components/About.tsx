"use client";

import { Briefcase, Code2, GraduationCap, Sparkles } from "lucide-react";
import { usePortfolio } from "@/lib/store";
import Reveal from "./Reveal";
import Section from "./Section";

export default function About() {
  const { data } = usePortfolio();
  const cards = [
    { icon: Code2, title: "Clean, typed code", text: "TypeScript-first, reusable component architecture." },
    { icon: Sparkles, title: "AI-powered UI", text: "LLM integrations with the Groq API in real products." },
    { icon: Briefcase, title: "Industry experience", text: "Shipped client-ready sites during an internship." },
    { icon: GraduationCap, title: "Always learning", text: "Certified in React, Redux Toolkit & Next.js." },
  ];

  return (
    <Section id="about" eyebrow="About me" title="Building interfaces that feel finished">
      <div className="grid gap-10 lg:grid-cols-[1.2fr_1fr]">
        <Reveal>
          <p className="text-lg leading-relaxed text-gray-300">{data.profile.about}</p>
        </Reveal>
        <div className="grid gap-4 sm:grid-cols-2">
          {cards.map((c, i) => (
            <Reveal key={c.title} delay={i * 80}>
              <div className="glass h-full rounded-2xl p-5 transition hover:border-violet-400/40">
                <c.icon size={22} className="text-violet-300" />
                <h3 className="mt-3 font-semibold text-white">{c.title}</h3>
                <p className="mt-1 text-sm text-gray-400">{c.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </Section>
  );
}
