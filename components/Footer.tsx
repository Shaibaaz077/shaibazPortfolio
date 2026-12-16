"use client";

import { usePortfolio } from "@/lib/store";

export default function Footer() {
  const { data } = usePortfolio();
  return (
    <footer className="border-t border-white/10 py-8 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} {data.profile.name}. Built with Next.js, TypeScript & Tailwind CSS.
    </footer>
  );
}
