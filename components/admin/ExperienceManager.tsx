"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { uid, usePortfolio } from "@/lib/store";
import type { Experience } from "@/lib/types";
import { Button, Modal, TextArea, TextInput, splitLines } from "./ui";

interface Draft {
  id: string;
  company: string;
  role: string;
  period: string;
  bullets: string;
}

export default function ExperienceManager() {
  const { data, update } = usePortfolio();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [isNew, setIsNew] = useState(false);

  const save = () => {
    if (!draft || !draft.company.trim() || !draft.role.trim()) return;
    const item: Experience = {
      id: draft.id,
      company: draft.company.trim(),
      role: draft.role.trim(),
      period: draft.period.trim(),
      bullets: splitLines(draft.bullets),
    };
    update((d) => ({
      ...d,
      experience: isNew ? [...d.experience, item] : d.experience.map((x) => (x.id === item.id ? item : x)),
    }));
    setDraft(null);
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Experience ({data.experience.length})</h2>
        <Button
          onClick={() => {
            setDraft({ id: uid(), company: "", role: "", period: "", bullets: "" });
            setIsNew(true);
          }}
        >
          <Plus size={16} /> Add experience
        </Button>
      </div>
      <div className="space-y-3">
        {data.experience.map((e) => (
          <div key={e.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div>
              <div className="font-semibold text-white">{e.role}</div>
              <div className="text-sm text-gray-400">
                {e.company} · {e.period}
              </div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setDraft({ ...e, bullets: e.bullets.join("\n") });
                  setIsNew(false);
                }}
              >
                <Pencil size={15} /> Edit
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  if (window.confirm(`Delete "${e.role}"?`))
                    update((d) => ({ ...d, experience: d.experience.filter((x) => x.id !== e.id) }));
                }}
              >
                <Trash2 size={15} /> Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      {draft && (
        <Modal title={isNew ? "Add experience" : "Edit experience"} onClose={() => setDraft(null)}>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Role *" value={draft.role} onChange={(e) => setDraft({ ...draft, role: e.target.value })} />
              <TextInput label="Company *" value={draft.company} onChange={(e) => setDraft({ ...draft, company: e.target.value })} />
            </div>
            <TextInput label="Period" value={draft.period} onChange={(e) => setDraft({ ...draft, period: e.target.value })} placeholder="July 2025 – September 2025" />
            <TextArea label="Highlights" rows={7} value={draft.bullets} onChange={(e) => setDraft({ ...draft, bullets: e.target.value })} hint="One bullet per line" />
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button onClick={save} disabled={!draft.company.trim() || !draft.role.trim()}>
                Save
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
