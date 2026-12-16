"use client";

import { Award, GraduationCap } from "lucide-react";
import { usePortfolio } from "@/lib/store";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Education() {
  const { data } = usePortfolio();
  return (
    <Section id="education" eyebrow="Education" title="Education & certifications">
      <div className="grid gap-6 lg:grid-cols-2">
        <div className="space-y-5">
          {data.education.map((e) => (
            <Reveal key={e.id}>
              <div className="glass flex gap-4 rounded-2xl p-6">
                <GraduationCap className="mt-1 shrink-0 text-violet-300" size={24} />
                <div>
                  <h3 className="font-semibold text-white">{e.school}</h3>
                  <p className="text-gray-300">{e.degree}</p>
                  <p className="mt-1 text-sm text-gray-500">
                    {e.period}
                    {e.note ? ` · ${e.note}` : ""}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
        <Reveal>
          <div className="glass rounded-2xl p-6">
            <ul className="space-y-4">
              {data.certifications.map((c, i) => (
                <li key={i} className="flex gap-3 text-gray-300">
                  <Award size={20} className="mt-0.5 shrink-0 text-amber-300" />
                  <span>{c}</span>
                </li>
              ))}
            </ul>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
