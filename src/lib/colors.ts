// One colour per category. Tailwind only generates classes it can find in source,
// so every class is written out in full here. Keep names in sync with CATEGORY_COLORS in scripts/lib.mjs.
export type CategoryColor = "indigo" | "sky" | "pink" | "amber" | "teal" | "violet" | "emerald" | "red" | "orange" | "lime" | "slate" | "cyan";

type Palette = {
  dot: string;      // small colour marker
  badge: string;    // label on cards and pages
  chip: string;     // selected filter chip
  chipIdle: string; // unselected filter chip
  accent: string;   // left edge of cards
  bar: string;      // solid bar, e.g. top of category cards
};

export const colorPalette: Record<CategoryColor, Palette> = {
  indigo: { dot: "bg-indigo-500", badge: "bg-indigo-100 text-indigo-800 ring-indigo-300", chip: "bg-indigo-600 text-white border-indigo-600", chipIdle: "bg-white text-indigo-800 border-indigo-300 hover:bg-indigo-50", accent: "border-l-indigo-500", bar: "bg-indigo-500" },
  sky: { dot: "bg-sky-500", badge: "bg-sky-100 text-sky-800 ring-sky-300", chip: "bg-sky-600 text-white border-sky-600", chipIdle: "bg-white text-sky-800 border-sky-300 hover:bg-sky-50", accent: "border-l-sky-500", bar: "bg-sky-500" },
  pink: { dot: "bg-pink-500", badge: "bg-pink-100 text-pink-800 ring-pink-300", chip: "bg-pink-600 text-white border-pink-600", chipIdle: "bg-white text-pink-800 border-pink-300 hover:bg-pink-50", accent: "border-l-pink-500", bar: "bg-pink-500" },
  amber: { dot: "bg-amber-500", badge: "bg-amber-100 text-amber-900 ring-amber-300", chip: "bg-amber-500 text-white border-amber-500", chipIdle: "bg-white text-amber-900 border-amber-300 hover:bg-amber-50", accent: "border-l-amber-500", bar: "bg-amber-500" },
  teal: { dot: "bg-teal-500", badge: "bg-teal-100 text-teal-800 ring-teal-300", chip: "bg-teal-600 text-white border-teal-600", chipIdle: "bg-white text-teal-800 border-teal-300 hover:bg-teal-50", accent: "border-l-teal-500", bar: "bg-teal-500" },
  violet: { dot: "bg-violet-500", badge: "bg-violet-100 text-violet-800 ring-violet-300", chip: "bg-violet-600 text-white border-violet-600", chipIdle: "bg-white text-violet-800 border-violet-300 hover:bg-violet-50", accent: "border-l-violet-500", bar: "bg-violet-500" },
  emerald: { dot: "bg-emerald-500", badge: "bg-emerald-100 text-emerald-800 ring-emerald-300", chip: "bg-emerald-600 text-white border-emerald-600", chipIdle: "bg-white text-emerald-800 border-emerald-300 hover:bg-emerald-50", accent: "border-l-emerald-500", bar: "bg-emerald-500" },
  red: { dot: "bg-red-500", badge: "bg-red-100 text-red-800 ring-red-300", chip: "bg-red-600 text-white border-red-600", chipIdle: "bg-white text-red-800 border-red-300 hover:bg-red-50", accent: "border-l-red-500", bar: "bg-red-500" },
  orange: { dot: "bg-orange-500", badge: "bg-orange-100 text-orange-900 ring-orange-300", chip: "bg-orange-600 text-white border-orange-600", chipIdle: "bg-white text-orange-900 border-orange-300 hover:bg-orange-50", accent: "border-l-orange-500", bar: "bg-orange-500" },
  lime: { dot: "bg-lime-500", badge: "bg-lime-100 text-lime-900 ring-lime-300", chip: "bg-lime-600 text-white border-lime-600", chipIdle: "bg-white text-lime-900 border-lime-300 hover:bg-lime-50", accent: "border-l-lime-500", bar: "bg-lime-500" },
  slate: { dot: "bg-slate-500", badge: "bg-slate-200 text-slate-800 ring-slate-400", chip: "bg-slate-600 text-white border-slate-600", chipIdle: "bg-white text-slate-800 border-slate-400 hover:bg-slate-50", accent: "border-l-slate-500", bar: "bg-slate-500" },
  cyan: { dot: "bg-cyan-500", badge: "bg-cyan-100 text-cyan-900 ring-cyan-300", chip: "bg-cyan-600 text-white border-cyan-600", chipIdle: "bg-white text-cyan-900 border-cyan-300 hover:bg-cyan-50", accent: "border-l-cyan-500", bar: "bg-cyan-500" },
};

export const paletteFor = (color: string): Palette => colorPalette[color as CategoryColor] ?? colorPalette.slate;
