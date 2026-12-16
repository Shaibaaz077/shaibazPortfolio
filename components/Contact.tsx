"use client";

import { Github, Linkedin, Mail, MapPin, Phone } from "lucide-react";
import { usePortfolio } from "@/lib/store";
import Reveal from "./Reveal";
import Section from "./Section";

export default function Contact() {
  const { data } = usePortfolio();
  const p = data.profile;
  const items = [
    { icon: Mail, label: "Email", value: p.email, href: `mailto:${p.email}` },
    { icon: Phone, label: "Phone", value: p.phone, href: `tel:${p.phone.replace(/\s/g, "")}` },
    { icon: MapPin, label: "Location", value: p.location, href: "" },
  ];

  return (
    <Section id="contact" eyebrow="Contact" title="Let's build something together">
      <Reveal>
        <div className="glass relative overflow-hidden rounded-3xl p-8 sm:p-12">
          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-violet-600/20 blur-[90px]" />
          <p className="relative max-w-xl text-lg text-gray-300">
            I&apos;m open to frontend roles and freelance projects. Drop me a message and I&apos;ll get back to you soon.
          </p>
          <div className="relative mt-8 grid gap-4 sm:grid-cols-3">
            {items.map((it) => {
              const inner = (
                <>
                  <it.icon size={20} className="text-violet-300" />
                  <div className="mt-3 text-xs uppercase tracking-wider text-gray-500">{it.label}</div>
                  <div className="mt-1 break-all text-sm text-white">{it.value}</div>
                </>
              );
              return it.href ? (
                <a key={it.label} href={it.href} className="rounded-2xl border border-white/10 bg-white/5 p-5 transition hover:border-violet-400/50">
                  {inner}
                </a>
              ) : (
                <div key={it.label} className="rounded-2xl border border-white/10 bg-white/5 p-5">
                  {inner}
                </div>
              );
            })}
          </div>
          <div className="relative mt-8 flex flex-wrap gap-3">
            <a
              href={`mailto:${p.email}`}
              className="rounded-xl bg-gradient-to-r from-violet-500 to-blue-500 px-6 py-3 text-sm font-semibold text-white shadow-lg shadow-violet-500/25 hover:brightness-110"
            >
              Send an email
            </a>
            {p.github && (
              <a href={p.github} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5">
                <Github size={16} /> GitHub
              </a>
            )}
            {p.linkedin && (
              <a href={p.linkedin} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-xl border border-white/15 px-5 py-3 text-sm font-semibold text-white hover:bg-white/5">
                <Linkedin size={16} /> LinkedIn
              </a>
            )}
          </div>
        </div>
      </Reveal>
    </Section>
  );
}
