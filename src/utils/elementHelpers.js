const SHELL_LABELS = ['K', 'L', 'M', 'N', 'O', 'P', 'Q'];

export function kelvinToCelsius(k) {
  if (k == null) return null;
  return Math.round((k - 273.15) * 10) / 10;
}

export function formatTemp(k) {
  if (k == null) return 'Unknown';
  const c = kelvinToCelsius(k);
  return `${k.toLocaleString()} K (${c.toLocaleString()} °C)`;
}

export function formatMass(mass) {
  if (mass == null) return 'Unknown';
  return `${mass} u`;
}

export function formatDensity(d) {
  if (d == null) return 'Unknown';
  return `${d} g/cm³`;
}

export function shellLabel(index) {
  return SHELL_LABELS[index] || `Shell ${index + 1}`;
}

export function formatElectronConfig(config) {
  if (!config) return 'Unknown';
  return config;
}

// Splits "1s2 2s2 2p2" into [{orbital:'1s', count:2}, ...]
export function parseElectronConfig(config) {
  if (!config) return [];
  return config.split(' ').map((part) => {
    const match = part.match(/^(\d+[a-z])(\d+)$/);
    if (!match) return { orbital: part, count: 0 };
    return { orbital: match[1], count: parseInt(match[2], 10) };
  });
}

export function blockName(block) {
  const map = { s: 's-block', p: 'p-block', d: 'd-block', f: 'f-block' };
  return map[block] || 'Unknown block';
}

export function isMetal(category) {
  return [
    'alkali-metal',
    'alkaline-earth',
    'lanthanide',
    'actinide',
    'transition-metal',
    'post-transition-metal',
  ].includes(category);
}

export function isNonmetal(category) {
  return ['nonmetal', 'noble-gas'].includes(category);
}

export function matchesSearch(el, query) {
  if (!query) return true;
  const q = query.trim().toLowerCase();
  return (
    el.name.toLowerCase().includes(q) ||
    el.symbol.toLowerCase().includes(q) ||
    String(el.number) === q ||
    (el.category_raw || '').toLowerCase().includes(q) ||
    (el.summary || '').toLowerCase().includes(q)
  );
}

export function firstIonizationEnergy(el) {
  return el.ionization_energies?.[0] ?? null;
}

export function groupLabel(el) {
  return el.group ? `Group ${el.group}` : 'N/A (f-block)';
}

export function periodLabel(el) {
  return `Period ${el.period}`;
}
