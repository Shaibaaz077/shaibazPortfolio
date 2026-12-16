"use client";

import { usePortfolio } from "@/lib/store";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Experience() {
  const { data } = usePortfolio();
  return (
    <Section id="experience" eyebrow="Experience" title="Where I've worked">
      <div className="relative space-y-6 border-l border-white/10 pl-8">
        {data.experience.map((e) => (
          <Reveal key={e.id}>
            <div className="relative">
              <span className="absolute -left-[41px] top-2 h-4 w-4 rounded-full border-4 border-[#07070d] bg-violet-400" />
              <div className="glass rounded-2xl p-6">
                <div className="flex flex-wrap items-baseline justify-between gap-2">
                  <div>
                    <h3 className="text-xl font-semibold text-white">{e.role}</h3>
                    <p className="text-violet-300">{e.company}</p>
                  </div>
                  <span className="rounded-full border border-white/10 px-3 py-1 text-xs text-gray-400">
                    {e.period}
                  </span>
                </div>
                <ul className="mt-4 space-y-2.5">
                  {e.bullets.map((b, i) => (
                    <li key={i} className="flex gap-3 text-gray-300">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-blue-400" />
                      <span>{b}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
