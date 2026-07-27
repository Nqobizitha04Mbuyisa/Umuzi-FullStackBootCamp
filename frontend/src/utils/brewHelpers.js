export const BREW_METHODS = [
  'V60',
  'French Press',
  'Aeropress',
  'Espresso',
  'Chemex',
];

export const GRIND_SIZES = [
  'Extra Fine',
  'Fine',
  'Medium-Fine',
  'Medium',
  'Medium-Coarse',
  'Coarse',
  'Extra Coarse',
];

export const formatBrewTime = (seconds) => {
  if (seconds == null) return '—';
  const m = Math.floor(seconds / 60);
  const s = seconds % 60;
  if (m === 0) return `${s}s`;
  return `${m}m ${s.toString().padStart(2, '0')}s`;
};

export const formatDate = (iso) => {
  if (!iso) return '';
  const d = new Date(iso);
  return d.toLocaleDateString(undefined, {
    year: 'numeric',
    month: 'short',
    day: 'numeric',
  });
};

export const ratio = (grams, water) => {
  if (!grams || !water) return '—';
  const r = water / grams;
  return `1 : ${r.toFixed(1)}`;
};
