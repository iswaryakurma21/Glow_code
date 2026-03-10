
import React from 'react';
import { 
  Droplet, 
  Sparkles, 
  Layers, 
  Waves, 
  ZapOff, 
  Dna, 
  RefreshCcw,
  Scissors,
  Wind,
  Zap
} from 'lucide-react';
import { BaseProfile, Concern, ThemeColors } from './types';

export const THEMES: Record<string, ThemeColors> = {
  normal: { primary: 'teal', bg: 'bg-slate-950', text: 'text-teal-400', accent: 'bg-teal-500', border: 'border-teal-500/30', gradient: 'from-teal-500 to-emerald-600', neonShadow: 'shadow-[0_0_20px_rgba(20,184,166,0.3)]' },
  oily: { primary: 'amber', bg: 'bg-slate-950', text: 'text-amber-400', accent: 'bg-amber-500', border: 'border-amber-500/30', gradient: 'from-amber-500 to-orange-600', neonShadow: 'shadow-[0_0_20px_rgba(245,158,11,0.3)]' },
  dry: { primary: 'sky', bg: 'bg-slate-950', text: 'text-sky-400', accent: 'bg-sky-500', border: 'border-sky-500/30', gradient: 'from-sky-500 to-indigo-600', neonShadow: 'shadow-[0_0_20px_rgba(14,165,233,0.3)]' },
  combination: { primary: 'violet', bg: 'bg-slate-950', text: 'text-violet-400', accent: 'bg-violet-500', border: 'border-violet-500/30', gradient: 'from-violet-500 to-purple-600', neonShadow: 'shadow-[0_0_20px_rgba(139,92,246,0.3)]' },
  sensitive: { primary: 'rose', bg: 'bg-slate-950', text: 'text-rose-400', accent: 'bg-rose-500', border: 'border-rose-500/30', gradient: 'from-rose-500 to-pink-600', neonShadow: 'shadow-[0_0_20px_rgba(244,63,94,0.3)]' },
  hair_oily: { primary: 'emerald', bg: 'bg-slate-950', text: 'text-emerald-400', accent: 'bg-emerald-500', border: 'border-emerald-500/30', gradient: 'from-emerald-500 to-teal-600', neonShadow: 'shadow-[0_0_20px_rgba(16,185,129,0.3)]' },
  hair_dry: { primary: 'orange', bg: 'bg-slate-950', text: 'text-orange-400', accent: 'bg-orange-500', border: 'border-orange-500/30', gradient: 'from-orange-500 to-red-600', neonShadow: 'shadow-[0_0_20px_rgba(249,115,22,0.3)]' },
  hair_thinning: { primary: 'indigo', bg: 'bg-slate-950', text: 'text-indigo-400', accent: 'bg-indigo-500', border: 'border-indigo-500/30', gradient: 'from-indigo-500 to-blue-600', neonShadow: 'shadow-[0_0_20px_rgba(99,102,241,0.3)]' },
  hair_curly: { primary: 'fuchsia', bg: 'bg-slate-950', text: 'text-fuchsia-400', accent: 'bg-fuchsia-500', border: 'border-fuchsia-500/30', gradient: 'from-fuchsia-500 to-purple-600', neonShadow: 'shadow-[0_0_20px_rgba(217,70,239,0.3)]' }
};

export const SKIN_TYPES: BaseProfile[] = [
  { id: 'normal', name: 'Normal', icon: 'Waves', effect: 'Balanced Hydration', theme: 'normal' },
  { id: 'oily', name: 'Oily', icon: 'Droplet', effect: 'Sebum Regulation', theme: 'oily' },
  { id: 'dry', name: 'Dry', icon: 'ZapOff', effect: 'Barrier Repair', theme: 'dry' },
  { id: 'combination', name: 'Combination', icon: 'Layers', effect: 'Zonal Control', theme: 'combination' },
];

export const SKIN_CONCERNS: Concern[] = [
  { id: 'acne', name: 'Acne Prone', icon: 'Sparkles' },
  { id: 'aging', name: 'Aging', icon: 'Clock' },
  { id: 'darkspots', name: 'Pigmentation', icon: 'Sun' },
  { id: 'redness', name: 'Redness', icon: 'ShieldAlert' },
];

export const HAIR_TYPES: BaseProfile[] = [
  { id: 'hair_oily', name: 'Oily Scalp', icon: 'Droplet', effect: 'Clarifying Control', theme: 'hair_oily' },
  { id: 'hair_dry', name: 'Dry/Damaged', icon: 'ZapOff', effect: 'Protein Restore', theme: 'hair_dry' },
  { id: 'hair_thinning', name: 'Thinning', icon: 'Dna', effect: 'Follicle Boost', theme: 'hair_thinning' },
  { id: 'hair_curly', name: 'Curly/Coiled', icon: 'RefreshCcw', effect: 'Lipid Definition', theme: 'hair_curly' },
];

export const HAIR_CONCERNS: Concern[] = [
  { id: 'dandruff', name: 'Dandruff', icon: 'Wind' },
  { id: 'frizz', name: 'Frizz', icon: 'Zap' },
  { id: 'breakage', name: 'Breakage', icon: 'Scissors' },
  { id: 'loss', name: 'Volume Loss', icon: 'Activity' },
];
