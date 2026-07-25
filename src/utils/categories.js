export const CATEGORY_META = {
  'alkali-metal': { label: 'Alkali Metal', color: '#f5726d', short: 'Alkali' },
  'alkaline-earth': { label: 'Alkaline Earth Metal', color: '#f5a524', short: 'Alk. Earth' },
  'lanthanide': { label: 'Lanthanide', color: '#c084fc', short: 'Lanthanide' },
  'actinide': { label: 'Actinide', color: '#e879a8', short: 'Actinide' },
  'transition-metal': { label: 'Transition Metal', color: '#38bdf8', short: 'Transition' },
  'post-transition-metal': { label: 'Post-Transition Metal', color: '#4ade80', short: 'Post-Trans.' },
  'metalloid': { label: 'Metalloid', color: '#facc15', short: 'Metalloid' },
  'nonmetal': { label: 'Nonmetal', color: '#2dd4bf', short: 'Nonmetal' },
  'noble-gas': { label: 'Noble Gas', color: '#a78bfa', short: 'Noble Gas' },
  'unknown': { label: 'Unknown / Predicted', color: '#8b93a7', short: 'Unknown' },
};

export const CATEGORY_ORDER = [
  'alkali-metal',
  'alkaline-earth',
  'lanthanide',
  'actinide',
  'transition-metal',
  'post-transition-metal',
  'metalloid',
  'nonmetal',
  'noble-gas',
  'unknown',
];

export function categoryColor(cat) {
  return CATEGORY_META[cat]?.color || CATEGORY_META.unknown.color;
}

export function categoryLabel(cat) {
  return CATEGORY_META[cat]?.label || 'Unknown';
}

export const PHASE_META = {
  Solid: { icon: '▪', color: '#8b93a7' },
  Liquid: { icon: '≈', color: '#38bdf8' },
  Gas: { icon: '◌', color: '#22d3ee' },
};
