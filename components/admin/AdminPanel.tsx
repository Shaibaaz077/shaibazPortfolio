"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowLeft, Briefcase, Database, FolderKanban, GraduationCap, Lock, LogOut, Sparkles, User } from "lucide-react";
import ProjectsManager from "./ProjectsManager";
import ProfileEditor from "./ProfileEditor";
import SkillsManager from "./SkillsManager";
import ExperienceManager from "./ExperienceManager";
import EducationManager from "./EducationManager";
import DataTools from "./DataTools";
import { Button } from "./ui";

const PASSCODE = process.env.NEXT_PUBLIC_ADMIN_PASSCODE ?? "admin123";
const AUTH_KEY = "shaibaaz-admin-auth";

const tabs = [
  { id: "projects", label: "Projects", icon: FolderKanban },
  { id: "profile", label: "Profile", icon: User },
  { id: "skills", label: "Skills", icon: Sparkles },
  { id: "experience", label: "Experience", icon: Briefcase },
  { id: "education", label: "Education", icon: GraduationCap },
  { id: "data", label: "Backup", icon: Database },
] as const;

type TabId = (typeof tabs)[number]["id"];

export default function AdminPanel() {
  const [authed, setAuthed] = useState(false);
  const [ready, setReady] = useState(false);
  const [code, setCode] = useState("");
  const [error, setError] = useState(false);
  const [tab, setTab] = useState<TabId>("projects");

  useEffect(() => {
    try {
      setAuthed(sessionStorage.getItem(AUTH_KEY) === "1");
    } catch {
      /* ignore */
    }
    setReady(true);
  }, []);

  if (!ready) return null;

  if (!authed) {
    return (
      <div className="grid min-h-screen place-items-center px-5">
        <form
          onSubmit={(e) => {
            e.preventDefault();
            if (code === PASSCODE) {
              try {
                sessionStorage.setItem(AUTH_KEY, "1");
              } catch {
                /* ignore */
              }
              setAuthed(true);
            } else setError(true);
          }}
          className="glass w-full max-w-sm rounded-2xl p-8"
        >
          <div className="mx-auto mb-5 grid h-12 w-12 place-items-center rounded-xl bg-gradient-to-br from-violet-500 to-blue-500">
            <Lock size={20} />
          </div>
          <h1 className="text-center text-xl font-semibold text-white">Admin access</h1>
          <p className="mt-1 text-center text-sm text-gray-400">Enter your passcode to manage the portfolio.</p>
          <input
            type="password"
            autoFocus
            value={code}
            onChange={(e) => {
              setCode(e.target.value);
              setError(false);
            }}
            placeholder="Passcode"
            className="mt-6 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm text-white outline-none focus:border-violet-400/60"
          />
          {error && <p className="mt-2 text-sm text-red-300">Incorrect passcode.</p>}
          <Button type="submit" className="mt-4 w-full">
            Unlock
          </Button>
          <Link href="/" className="mt-4 block text-center text-sm text-gray-400 hover:text-white">
            ← Back to portfolio
          </Link>
        </form>
      </div>
    );
  }

  return (
    <div className="min-h-screen">
      <header className="sticky top-0 z-40 border-b border-white/10 bg-[#07070d]/85 backdrop-blur-xl">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5">
          <div className="flex items-center gap-3">
            <Link href="/" className="grid h-9 w-9 place-items-center rounded-lg border border-white/10 text-gray-300 hover:text-white" aria-label="Back to site">
              <ArrowLeft size={16} />
            </Link>
            <span className="font-semibold text-white">Portfolio dashboard</span>
          </div>
          <Button
            variant="ghost"
            onClick={() => {
              try {
                sessionStorage.removeItem(AUTH_KEY);
              } catch {
                /* ignore */
              }
              setAuthed(false);
              setCode("");
            }}
          >
            <LogOut size={15} /> Lock
          </Button>
        </div>
      </header>

      <div className="mx-auto grid max-w-6xl gap-8 px-5 py-8 md:grid-cols-[220px_1fr]">
        <nav className="flex gap-2 overflow-x-auto md:flex-col">
          {tabs.map((t) => (
            <button
              key={t.id}
              onClick={() => setTab(t.id)}
              className={`flex shrink-0 items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                tab === t.id
                  ? "bg-violet-500/15 text-white ring-1 ring-violet-400/40"
                  : "text-gray-400 hover:bg-white/5 hover:text-white"
              }`}
            >
              <t.icon size={17} /> {t.label}
            </button>
          ))}
        </nav>

        <main className="min-w-0 pb-16">
          {tab === "projects" && <ProjectsManager />}
          {tab === "profile" && <ProfileEditor />}
          {tab === "skills" && <SkillsManager />}
          {tab === "experience" && <ExperienceManager />}
          {tab === "education" && <EducationManager />}
          {tab === "data" && <DataTools />}
        </main>
      </div>
    </div>
  );
}
