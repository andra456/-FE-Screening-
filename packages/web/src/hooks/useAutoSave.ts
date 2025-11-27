"use client";
import { useEffect, useRef } from "react";

export function keyForRole(role: string) {
  return role === "admin" ? "draft_admin" : "draft_ops";
}

export function useAutoSave<T extends object>(
  data: T,
  role: string,
  onSaved?: (key: string) => void
) {
  const timer = useRef<number | null>(null);
  useEffect(() => {
    if (timer.current) window.clearTimeout(timer.current);
    timer.current = window.setTimeout(() => {
      try {
        localStorage.setItem(
          keyForRole(role),
          JSON.stringify({ savedAt: new Date().toISOString(), data })
        );
        onSaved?.(keyForRole(role));
      } catch (e) {
        console.error(e);
      }
    }, 2000);
    return () => {
      if (timer.current) {
        window.clearTimeout(timer.current);
        timer.current = null;
      }
    };
  }, [data, role, onSaved]);

  function restore(): T | null {
    try {
      const raw = localStorage.getItem(keyForRole(role));
      if (!raw) return null;
      const parsed = JSON.parse(raw);
      return parsed?.data ?? null;
    } catch {
      return null;
    }
  }
  function clearDraft() {
    localStorage.removeItem(keyForRole(role));
  }
  return { restore, clearDraft };
}
