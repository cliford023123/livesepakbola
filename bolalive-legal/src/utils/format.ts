import type { LegalAccessType } from '../types/football';

/** Inisial tim untuk badge, contoh "Persija Jakarta" -> "PJ". */
export const initials = (name: string): string => {
  const words = name
    .split(' ')
    .map((w) => w.trim())
    .filter((w) => w.length > 0);
  if (words.length === 0) return '?';
  if (words.length === 1) return words[0].slice(0, 2).toUpperCase();
  return (words[0][0] + words[1][0]).toUpperCase();
};

export const formatStatValue = (value: number, unit?: '%' | 'count' | 'xg'): string => {
  if (unit === '%') return `${value}%`;
  if (unit === 'xg') return value.toFixed(1);
  return String(value);
};

export const accessTypeLabel = (type: LegalAccessType): string => {
  switch (type) {
    case 'free':
      return 'Gratis';
    case 'free_to_air':
      return 'Free-to-Air';
    case 'subscription':
      return 'Berlangganan';
    case 'login_required':
      return 'Perlu Login';
  }
};

export const clamp = (value: number, min: number, max: number): number =>
  Math.min(max, Math.max(min, value));
