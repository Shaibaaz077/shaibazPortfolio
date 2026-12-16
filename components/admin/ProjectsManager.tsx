"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { uid, usePortfolio } from "@/lib/store";
import type { Project } from "@/lib/types";
import { Button, Modal, TextArea, TextInput, splitCommas } from "./ui";

interface Draft {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tech: string;
  liveUrl: string;
  githubUrl: string;
  imageUrl: string;
}

const emptyDraft = (): Draft => ({
  id: uid(),
  title: "",
  subtitle: "",
  description: "",
  tech: "",
  liveUrl: "",
  githubUrl: "",
  imageUrl: "",
});

const toDraft = (p: Project): Draft => ({ ...p, tech: p.tech.join(", ") });
const fromDraft = (d: Draft): Project => ({ ...d, tech: splitCommas(d.tech) });

export default function ProjectsManager() {
  const { data, update } = usePortfolio();
  const [draft, setDraft] = useState<Draft | null>(null);
  const [isNew, setIsNew] = useState(false);

  const openNew = () => {
    setDraft(emptyDraft());
    setIsNew(true);
  };
  const openEdit = (p: Project) => {
    setDraft(toDraft(p));
    setIsNew(false);
  };

  const save = () => {
    if (!draft || !draft.title.trim()) return;
    const project = fromDraft(draft);
    update((d) => ({
      ...d,
      projects: isNew
        ? [...d.projects, project]
        : d.projects.map((p) => (p.id === project.id ? project : p)),
    }));
    setDraft(null);
  };

  const remove = (p: Project) => {
    if (!window.confirm(`Delete "${p.title}"?`)) return;
    update((d) => ({ ...d, projects: d.projects.filter((x) => x.id !== p.id) }));
  };

  const set = (k: keyof Draft) => (e: { target: { value: string } }) =>
    setDraft((d) => (d ? { ...d, [k]: e.target.value } : d));

  return (
    <div>
      <div className="mb-5 flex items-center justify-between">
        <h2 className="text-xl font-semibold text-white">Projects ({data.projects.length})</h2>
        <Button onClick={openNew}>
          <Plus size={16} /> Add project
        </Button>
      </div>

      <div className="space-y-3">
        {data.projects.map((p) => (
          <div key={p.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
            <div className="min-w-0">
              <div className="font-semibold text-white">{p.title}</div>
              <div className="truncate text-sm text-gray-400">{p.subtitle}</div>
              <div className="mt-1 text-xs text-gray-500">{p.tech.join(" · ")}</div>
            </div>
            <div className="flex gap-2">
              <Button variant="ghost" onClick={() => openEdit(p)}>
                <Pencil size={15} /> Edit
              </Button>
              <Button variant="danger" onClick={() => remove(p)}>
                <Trash2 size={15} /> Delete
              </Button>
            </div>
          </div>
        ))}
        {data.projects.length === 0 && <p className="text-gray-400">No projects. Add your first one.</p>}
      </div>

      {draft && (
        <Modal title={isNew ? "Add project" : "Edit project"} onClose={() => setDraft(null)}>
          <div className="space-y-4">
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Title *" value={draft.title} onChange={set("title")} />
              <TextInput label="Subtitle" value={draft.subtitle} onChange={set("subtitle")} />
            </div>
            <TextArea label="Description" value={draft.description} onChange={set("description")} />
            <TextInput label="Tech stack" value={draft.tech} onChange={set("tech")} hint="Comma separated, e.g. Next.js, TypeScript, Tailwind CSS" />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Live demo URL" value={draft.liveUrl} onChange={set("liveUrl")} placeholder="https://" />
              <TextInput label="GitHub URL" value={draft.githubUrl} onChange={set("githubUrl")} placeholder="https://github.com/..." />
            </div>
            <TextInput label="Cover image URL" value={draft.imageUrl} onChange={set("imageUrl")} placeholder="https://... (optional)" />
            <div className="flex justify-end gap-3 pt-2">
              <Button variant="ghost" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button onClick={save} disabled={!draft.title.trim()}>
                {isNew ? "Add project" : "Save changes"}
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
