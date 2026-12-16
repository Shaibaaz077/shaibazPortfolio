"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { uid, usePortfolio } from "@/lib/store";
import type { SkillGroup } from "@/lib/types";
import { Button, Modal, TextInput, splitCommas } from "./ui";

interface Draft {
  id: string;
  category: string;
  items: string;
}

export default function SkillsManager() {
  const { data, update } = usePortfolio();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [isNew, setIsNew] = useState(false);

  const save = () => {
    if (!draft || !draft.category.trim()) return;
    const group: SkillGroup = { id: draft.id, category: draft.category.trim(), items: splitCommas(draft.items) };
    update((d) => ({
      ...d,
      skills: isNew ? [...d.skills, group] : d.skills.map((s) => (s.id === group.id ? group : s)),
    }));
    setDraft(null);
  };

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Skills ({data.skills.length} groups)</h2>
        <Button
          onClick={() => {
            setDraft({ id: uid(), category: "", items: "" });
            setIsNew(true);
          }}
        >
          <Plus size={16} /> Add group
        </Button>
      </div>
      <div className="space-y-3">
        {data.skills.map((s) => (
          <div key={s.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div className="min-w-0">
              <div className="font-semibold text-white">{s.category}</div>
              <div className="text-sm text-gray-400">{s.items.join(", ")}</div>
            </div>
            <div className="flex gap-2">
              <Button
                variant="ghost"
                onClick={() => {
                  setDraft({ id: s.id, category: s.category, items: s.items.join(", ") });
                  setIsNew(false);
                }}
              >
                <Pencil size={15} /> Edit
              </Button>
              <Button
                variant="danger"
                onClick={() => {
                  if (window.confirm(`Delete "${s.category}"?`))
                    update((d) => ({ ...d, skills: d.skills.filter((x) => x.id !== s.id) }));
                }}
              >
                <Trash2 size={15} /> Delete
              </Button>
            </div>
          </div>
        ))}
      </div>

      {draft && (
        <Modal title={isNew ? "Add skill group" : "Edit skill group"} onClose={() => setDraft(null)}>
          <div className="space-y-4">
            <TextInput label="Category *" value={draft.category} onChange={(e) => setDraft({ ...draft, category: e.target.value })} />
            <TextInput label="Skills" value={draft.items} onChange={(e) => setDraft({ ...draft, items: e.target.value })} hint="Comma separated" />
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button onClick={save} disabled={!draft.category.trim()}>
                Save
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
