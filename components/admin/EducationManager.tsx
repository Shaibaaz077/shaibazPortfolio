"use client";

import { useState } from "react";
import { Pencil, Plus, Trash2 } from "lucide-react";
import { uid, usePortfolio } from "@/lib/store";
import type { Education } from "@/lib/types";
import { Button, Modal, TextArea, TextInput, splitLines } from "./ui";

export default function EducationManager() {
  const { data, update } = usePortfolio();
  const [draft, setDraft] = useState<Education | null>(null);
  const [isNew, setIsNew] = useState(false);
  const [certs, setCerts] = useState(data.certifications.join("\n"));
  const [certSaved, setCertSaved] = useState(false);

  const save = () => {
    if (!draft || !draft.school.trim()) return;
    update((d) => ({
      ...d,
      education: isNew ? [...d.education, draft] : d.education.map((x) => (x.id === draft.id ? draft : x)),
    }));
    setDraft(null);
  };

  return (
    <div className="space-y-10">
      <div>
        <div className="mb-5 flex items-center justify-between">
          <h2 className="text-xl font-semibold text-white">Education</h2>
          <Button
            onClick={() => {
              setDraft({ id: uid(), school: "", degree: "", period: "", note: "" });
              setIsNew(true);
            }}
          >
            <Plus size={16} /> Add education
          </Button>
        </div>
        <div className="space-y-3">
          {data.education.map((e) => (
            <div key={e.id} className="glass flex flex-wrap items-center justify-between gap-3 rounded-2xl p-4">
              <div>
                <div className="font-semibold text-white">{e.school}</div>
                <div className="text-sm text-gray-400">
                  {e.degree} · {e.period}
                </div>
              </div>
              <div className="flex gap-2">
                <Button
                  variant="ghost"
                  onClick={() => {
                    setDraft(e);
                    setIsNew(false);
                  }}
                >
                  <Pencil size={15} /> Edit
                </Button>
                <Button
                  variant="danger"
                  onClick={() => {
                    if (window.confirm(`Delete "${e.school}"?`))
                      update((d) => ({ ...d, education: d.education.filter((x) => x.id !== e.id) }));
                  }}
                >
                  <Trash2 size={15} /> Delete
                </Button>
              </div>
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-4">
        <h2 className="text-xl font-semibold text-white">Certifications</h2>
        <TextArea
          label="Certifications"
          rows={6}
          value={certs}
          onChange={(e) => {
            setCerts(e.target.value);
            setCertSaved(false);
          }}
          hint="One per line"
        />
        <div className="flex items-center gap-3">
          <Button
            onClick={() => {
              update((d) => ({ ...d, certifications: splitLines(certs) }));
              setCertSaved(true);
            }}
          >
            Save certifications
          </Button>
          {certSaved && <span className="text-sm text-emerald-300">Saved ✓</span>}
        </div>
      </div>

      {draft && (
        <Modal title={isNew ? "Add education" : "Edit education"} onClose={() => setDraft(null)}>
          <div className="space-y-4">
            <TextInput label="School *" value={draft.school} onChange={(e) => setDraft({ ...draft, school: e.target.value })} />
            <TextInput label="Degree" value={draft.degree} onChange={(e) => setDraft({ ...draft, degree: e.target.value })} />
            <div className="grid gap-4 sm:grid-cols-2">
              <TextInput label="Period" value={draft.period} onChange={(e) => setDraft({ ...draft, period: e.target.value })} />
              <TextInput label="Note" value={draft.note} onChange={(e) => setDraft({ ...draft, note: e.target.value })} placeholder="CGPA: 7.82" />
            </div>
            <div className="flex justify-end gap-3">
              <Button variant="ghost" onClick={() => setDraft(null)}>
                Cancel
              </Button>
              <Button onClick={save} disabled={!draft.school.trim()}>
                Save
              </Button>
            </div>
          </div>
        </Modal>
      )}
    </div>
  );
}
