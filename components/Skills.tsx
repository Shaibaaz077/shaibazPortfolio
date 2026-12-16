"use client";

import { usePortfolio } from "@/lib/store";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Skills() {
  const { data } = usePortfolio();
  return (
    <Section id="skills" eyebrow="Technical skills" title="Tools I build with">
      <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
        {data.skills.map((g, i) => (
          <Reveal key={g.id} delay={(i % 3) * 80}>
            <div className="glass h-full rounded-2xl p-6 transition hover:border-violet-400/40">
              <h3 className="text-sm font-semibold uppercase tracking-wider text-violet-300">{g.category}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {g.items.map((item) => (
                  <span
                    key={item}
                    className="rounded-lg border border-white/10 bg-white/5 px-3 py-1.5 text-sm text-gray-200"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
