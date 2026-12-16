"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { defaultData } from "./defaultData";
import type { PortfolioData } from "./types";

const STORAGE_KEY = "shaibaaz-portfolio-data-v1";

interface StoreValue {
  data: PortfolioData;
  loaded: boolean;
  update: (fn: (d: PortfolioData) => PortfolioData) => void;
  replace: (d: PortfolioData) => void;
  reset: () => void;
}

const StoreContext = createContext<StoreValue | null>(null);

export function uid(): string {
  return Math.random().toString(36).slice(2, 10) + Date.now().toString(36).slice(-4);
}

export function PortfolioProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<PortfolioData>(defaultData);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) setData(JSON.parse(raw) as PortfolioData);
    } catch {
      /* ignore corrupt storage */
    }
    setLoaded(true);
  }, []);

  const persist = useCallback((next: PortfolioData) => {
    setData(next);
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      /* storage unavailable */
    }
  }, []);

  const update = useCallback(
    (fn: (d: PortfolioData) => PortfolioData) => {
      setData((prev) => {
        const next = fn(prev);
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
        } catch {
          /* storage unavailable */
        }
        return next;
      });
    },
    []
  );

  const reset = useCallback(() => {
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      /* ignore */
    }
    setData(defaultData);
  }, []);

  return (
    <StoreContext.Provider value={{ data, loaded, update, replace: persist, reset }}>
      {children}
    </StoreContext.Provider>
  );
}

export function usePortfolio(): StoreValue {
  const ctx = useContext(StoreContext);
  if (!ctx) throw new Error("usePortfolio must be used inside PortfolioProvider");
  return ctx;
}
