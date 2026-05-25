import { Position } from "reactflow";

// constants/nodeStyles.js
const COLOR_MAP = {
  blue:   { dot: 'bg-blue-500',   ring: 'ring-blue-500/20',   header: 'text-blue-600',   accent: '#3b82f6', border: 'border-slate-200' },
  purple: { dot: 'bg-violet-500', ring: 'ring-violet-500/20', header: 'text-violet-600', accent: '#8b5cf6', border: 'border-slate-200' },
  teal:   { dot: 'bg-teal-500',   ring: 'ring-teal-500/20',   header: 'text-teal-600',   accent: '#14b8a6', border: 'border-slate-200' },
  green:  { dot: 'bg-emerald-500',ring: 'ring-emerald-500/20',header: 'text-emerald-600',accent: '#10b981', border: 'border-slate-200' },
  amber:  { dot: 'bg-amber-500',  ring: 'ring-amber-500/20',  header: 'text-amber-600',  accent: '#f59e0b', border: 'border-slate-200' },
  orange: { dot: 'bg-orange-500', ring: 'ring-orange-500/20', header: 'text-orange-600', accent: '#f97316', border: 'border-slate-200' },
  rose:   { dot: 'bg-rose-500',   ring: 'ring-rose-500/20',   header: 'text-rose-600',   accent: '#f43f5e', border: 'border-slate-200' },
  indigo: { dot: 'bg-indigo-500', ring: 'ring-indigo-500/20', header: 'text-indigo-600', accent: '#6366f1', border: 'border-slate-200' },
  pink:   { dot: 'bg-pink-500',   ring: 'ring-pink-500/20',   header: 'text-pink-600',   accent: '#ec4899', border: 'border-slate-200' },
  gray:   { dot: 'bg-slate-400',  ring: 'ring-slate-400/20',  header: 'text-slate-600',  accent: '#94a3b8', border: 'border-slate-200' },
};

const POSITION_MAP = {
  left:   Position.Left,
  right:  Position.Right,
  top:    Position.Top,
  bottom: Position.Bottom,
};

// ── Shared input classes 
const inputCls =
  'w-full rounded-md border border-slate-200 bg-white text-slate-800 ' +
  'text-xs px-2.5 py-1.5 outline-none transition-all placeholder-slate-400 ' +
  'focus:border-blue-400 focus:ring-2 focus:ring-blue-100';
 
const labelCls =
  'text-[10px] font-semibold uppercase tracking-widest text-slate-400';


export { COLOR_MAP, POSITION_MAP, inputCls, labelCls };