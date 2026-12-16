import type { Metadata } from "next";
import type { ReactNode } from "react";
import { PortfolioProvider } from "@/lib/store";
// @ts-expect-error Next.js handles global CSS imports at build time.
import "./global.css";

export const metadata: Metadata = {
  title: "Mohd Shaibaaz — Frontend Developer (React.js / Next.js)",
  description:
    "Portfolio of Mohd Shaibaaz, a Frontend Developer specializing in React.js, Next.js and TypeScript, building AI-powered web applications.",
  icons: {
    icon: "/iconImg.jpeg",
  },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en">
      <body className="font-sans">
        <PortfolioProvider>{children}</PortfolioProvider>
      </body>
    </html>
  );
}
