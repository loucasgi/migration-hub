"use client";

import { useSyncExternalStore } from "react";

const listeners = new Set<() => void>();
const subscribe = (cb: () => void) => {
  listeners.add(cb);
  window.addEventListener("storage", cb);
  return () => {
    listeners.delete(cb);
    window.removeEventListener("storage", cb);
  };
};
const notify = () => listeners.forEach((cb) => cb());

/** Migration checklist whose progress is stored in the visitor's browser (no account, no server). */
export default function Checklist({ migrationSlug, items }: { migrationSlug: string; items: string[] }) {
  const key = `migration-checklist:${migrationSlug}`;
  const raw = useSyncExternalStore(
    subscribe,
    () => localStorage.getItem(key),
    () => null // server / static render: nothing is checked yet
  );

  const parsed: unknown = (() => {
    try {
      return raw ? JSON.parse(raw) : null;
    } catch {
      return null;
    }
  })();
  const done: boolean[] =
    Array.isArray(parsed) && parsed.length === items.length ? parsed.map(Boolean) : items.map(() => false);

  const save = (next: boolean[]) => {
    localStorage.setItem(key, JSON.stringify(next));
    notify();
  };

  const count = done.filter(Boolean).length;
  const pct = Math.round((count / items.length) * 100);

  return (
    <div>
      <div className="mb-3 flex items-center gap-3 text-sm text-stone-600">
        <div className="h-2 flex-1 overflow-hidden rounded-full bg-stone-200" aria-hidden>
          <div className="h-full bg-emerald-600 transition-all" style={{ width: `${pct}%` }} />
        </div>
        <span>
          {count}/{items.length} done
        </span>
      </div>
      <ol className="space-y-2">
        {items.map((item, i) => (
          <li key={i}>
            <label className="flex cursor-pointer items-start gap-3 rounded-lg border border-stone-200 bg-white p-3 hover:border-emerald-300">
              <input
                type="checkbox"
                className="mt-1 h-4 w-4 accent-emerald-700"
                checked={done[i]}
                onChange={(e) => save(done.map((v, j) => (j === i ? e.target.checked : v)))}
              />
              <span className={done[i] ? "text-stone-400 line-through" : "text-stone-800"}>{item}</span>
            </label>
          </li>
        ))}
      </ol>
      <button
        type="button"
        onClick={() => save(items.map(() => false))}
        className="mt-3 text-xs text-stone-500 underline hover:text-stone-800"
      >
        Reset checklist
      </button>
    </div>
  );
}
