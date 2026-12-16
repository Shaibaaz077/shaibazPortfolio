"use client";

import { useEffect, useState } from "react";
import { Plus, Trash2 } from "lucide-react";
import { uid, usePortfolio } from "@/lib/store";
import type { Profile } from "@/lib/types";
import { Button, TextArea, TextInput } from "./ui";

export default function ProfileEditor() {
  const { data, update } = usePortfolio();
  const [form, setForm] = useState<Profile>(data.profile);
  const [saved, setSaved] = useState(false);

  useEffect(() => setForm(data.profile), [data.profile]);

  const set = (k: keyof Profile) => (e: { target: { value: string } }) => {
    setSaved(false);
    setForm((f) => ({ ...f, [k]: e.target.value }));
  };

  const setStat = (id: string, k: "value" | "label", v: string) => {
    setSaved(false);
    setForm((f) => ({ ...f, stats: f.stats.map((s) => (s.id === id ? { ...s, [k]: v } : s)) }));
  };

  const save = () => {
    update((d) => ({ ...d, profile: form }));
    setSaved(true);
  };

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-white">Profile & contact</h2>
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Full name" value={form.name} onChange={set("name")} />
        <TextInput label="Job title" value={form.title} onChange={set("title")} />
      </div>
      <TextInput label="Tagline" value={form.tagline} onChange={set("tagline")} />
      <TextArea label="About" rows={6} value={form.about} onChange={set("about")} />
      <div className="grid gap-4 sm:grid-cols-2">
        <TextInput label="Email" value={form.email} onChange={set("email")} />
        <TextInput label="Phone" value={form.phone} onChange={set("phone")} />
        <TextInput label="Location" value={form.location} onChange={set("location")} />
        <span />
        <TextInput label="GitHub URL" value={form.github} onChange={set("github")} placeholder="https://github.com/..." />
        <TextInput label="LinkedIn URL" value={form.linkedin} onChange={set("linkedin")} placeholder="https://linkedin.com/in/..." />
      </div>

      <div>
        <div className="mb-2 flex items-center justify-between">
          <span className="text-xs font-medium uppercase tracking-wider text-gray-400">Hero stats</span>
          <Button
            variant="ghost"
            onClick={() => {
              setSaved(false);
              setForm((f) => ({ ...f, stats: [...f.stats, { id: uid(), value: "", label: "" }] }));
            }}
          >
            <Plus size={14} /> Add stat
          </Button>
        </div>
        <div className="space-y-2">
          {form.stats.map((s) => (
            <div key={s.id} className="flex gap-2">
              <input
                value={s.value}
                onChange={(e) => setStat(s.id, "value", e.target.value)}
                placeholder="5+"
                className="w-24 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-400/60"
              />
              <input
                value={s.label}
                onChange={(e) => setStat(s.id, "label", e.target.value)}
                placeholder="Label"
                className="flex-1 rounded-xl border border-white/10 bg-white/5 px-3 py-2.5 text-sm text-white outline-none focus:border-violet-400/60"
              />
              <Button
                variant="danger"
                aria-label="Remove stat"
                onClick={() => setForm((f) => ({ ...f, stats: f.stats.filter((x) => x.id !== s.id) }))}
              >
                <Trash2 size={15} />
              </Button>
            </div>
          ))}
        </div>
      </div>

      <div className="flex items-center gap-3">
        <Button onClick={save}>Save profile</Button>
        {saved && <span className="text-sm text-emerald-300">Saved ✓</span>}
      </div>
    </div>
  );
}
