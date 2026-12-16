"use client";

import { useRef, useState } from "react";
import { Download, RotateCcw, Upload } from "lucide-react";
import { usePortfolio } from "@/lib/store";
import type { PortfolioData } from "@/lib/types";
import { Button } from "./ui";

function isPortfolio(x: unknown): x is PortfolioData {
  if (!x || typeof x !== "object") return false;
  const o = x as Record<string, unknown>;
  return (
    typeof o.profile === "object" &&
    Array.isArray(o.skills) &&
    Array.isArray(o.experience) &&
    Array.isArray(o.education) &&
    Array.isArray(o.certifications) &&
    Array.isArray(o.projects)
  );
}

export default function DataTools() {
  const { data, replace, reset } = usePortfolio();
  const fileRef = useRef<HTMLInputElement>(null);
  const [msg, setMsg] = useState("");

  const exportJson = () => {
    const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "portfolio-data.json";
    a.click();
    URL.revokeObjectURL(url);
  };

  const importJson = async (file: File) => {
    try {
      const parsed: unknown = JSON.parse(await file.text());
      if (!isPortfolio(parsed)) throw new Error("bad shape");
      replace(parsed);
      setMsg("Imported successfully ✓");
    } catch {
      setMsg("That file isn't a valid portfolio export.");
    }
  };

  return (
    <div className="space-y-5">
      <h2 className="text-xl font-semibold text-white">Backup & reset</h2>
      <p className="max-w-2xl text-sm leading-relaxed text-gray-400">
        Your edits are saved in this browser. Export a JSON backup to move them to another device, or paste the
        exported values into <code className="rounded bg-white/10 px-1.5 py-0.5">lib/defaultData.ts</code> to make them
        the public default for every visitor.
      </p>
      <div className="flex flex-wrap gap-3">
        <Button onClick={exportJson}>
          <Download size={16} /> Export JSON
        </Button>
        <Button variant="ghost" onClick={() => fileRef.current?.click()}>
          <Upload size={16} /> Import JSON
        </Button>
        <Button
          variant="danger"
          onClick={() => {
            if (window.confirm("Reset everything to the original resume content?")) {
              reset();
              setMsg("Reset to defaults ✓");
            }
          }}
        >
          <RotateCcw size={16} /> Reset to defaults
        </Button>
        <input
          ref={fileRef}
          type="file"
          accept="application/json"
          className="hidden"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) void importJson(f);
            e.target.value = "";
          }}
        />
      </div>
      {msg && <p className="text-sm text-emerald-300">{msg}</p>}
    </div>
  );
}
