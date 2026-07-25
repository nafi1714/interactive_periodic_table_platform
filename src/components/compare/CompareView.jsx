import { useState } from 'react';
import { GitCompareArrows } from 'lucide-react';
import ElementPicker from './ElementPicker';
import CategoryBadge from '../shared/CategoryBadge';
import { formatMass, formatDensity, formatTemp } from '../../utils/elementHelpers';

const METRICS = [
  { key: 'atomic_mass', label: 'Atomic mass', unit: 'u', format: formatMass },
  { key: 'density', label: 'Density', unit: 'g/cm³', format: formatDensity },
  { key: 'melt', label: 'Melting point', unit: 'K', format: formatTemp },
  { key: 'boil', label: 'Boiling point', unit: 'K', format: formatTemp },
  { key: 'electronegativity_pauling', label: 'Electronegativity', unit: '' },
  { key: 'electron_affinity', label: 'Electron affinity', unit: 'kJ/mol' },
  { key: 'valence_electrons', label: 'Valence electrons', unit: '' },
];

function DualBar({ a, b, valueA, valueB }) {
  if (valueA == null || valueB == null) {
    return <p className="py-3 text-center text-xs text-ink-700">Data not available for one or both elements</p>;
  }
  const max = Math.max(Math.abs(valueA), Math.abs(valueB), 1);
  const pctA = (Math.abs(valueA) / max) * 100;
  const pctB = (Math.abs(valueB) / max) * 100;
  const aWins = valueA > valueB;
  const bWins = valueB > valueA;

  return (
    <div className="grid grid-cols-[1fr_auto_1fr] items-center gap-3 py-3">
      <div className="flex items-center justify-end gap-2">
        <span className={`font-mono text-sm ${aWins ? 'text-signal-cyan' : 'text-ink-300'}`}>{valueA}</span>
        <div className="h-2 w-24 overflow-hidden rounded-full bg-white/5">
          <div
            className="ml-auto h-full rounded-full"
            style={{ width: `${pctA}%`, background: aWins ? '#22d3ee' : '#3b4a70' }}
          />
        </div>
      </div>
      <span className="text-center text-[10px] uppercase tracking-wide text-ink-700 w-28">{a}</span>
      <div className="flex items-center gap-2">
        <div className="h-2 w-24 overflow-hidden rounded-full bg-white/5">
          <div
            className="h-full rounded-full"
            style={{ width: `${pctB}%`, background: bWins ? '#a855f7' : '#3b4a70' }}
          />
        </div>
        <span className={`font-mono text-sm ${bWins ? 'text-signal-violet' : 'text-ink-300'}`}>{valueB}</span>
      </div>
    </div>
  );
}

export default function CompareView({ elements }) {
  const [elA, setElA] = useState(elements.find((e) => e.symbol === 'Na'));
  const [elB, setElB] = useState(elements.find((e) => e.symbol === 'Cl'));

  return (
    <section className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
      <div className="mb-8 text-center">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-300">
          <GitCompareArrows size={13} /> Compare tool
        </span>
        <h1 className="mt-4 font-display text-3xl font-semibold text-ink-100">
          Put two elements side by side
        </h1>
        <p className="mt-2 text-sm text-ink-500">
          See how atomic mass, density, and reactivity-related properties stack up.
        </p>
      </div>

      <div className="grid grid-cols-2 gap-4">
        <ElementPicker elements={elements} value={elA} onChange={setElA} label="Element A" />
        <ElementPicker elements={elements} value={elB} onChange={setElB} label="Element B" />
      </div>

      {elA && elB && (
        <div className="glass mt-8 rounded-2xl p-5 sm:p-8">
          <div className="mb-2 flex items-center justify-between">
            <div className="text-center">
              <p className="font-display text-2xl font-bold" style={{ color: '#22d3ee' }}>
                {elA.symbol}
              </p>
              <CategoryBadge category={elA.category} size="sm" />
            </div>
            <span className="font-mono text-xs text-ink-700">vs</span>
            <div className="text-center">
              <p className="font-display text-2xl font-bold" style={{ color: '#a855f7' }}>
                {elB.symbol}
              </p>
              <CategoryBadge category={elB.category} size="sm" />
            </div>
          </div>

          <div className="divide-y divide-white/5">
            {METRICS.map((m) => (
              <div key={m.key}>
                <p className="pt-4 text-center text-xs font-medium text-ink-500">{m.label}</p>
                <DualBar
                  a={elA.symbol}
                  b={elB.symbol}
                  valueA={elA[m.key] != null ? Math.round(elA[m.key] * 100) / 100 : null}
                  valueB={elB[m.key] != null ? Math.round(elB[m.key] * 100) / 100 : null}
                />
              </div>
            ))}
          </div>

          <div className="mt-4 grid grid-cols-2 gap-4 text-center text-xs text-ink-500">
            <p>
              Electron config: <span className="font-mono text-ink-300">{elA.electron_configuration_semantic}</span>
            </p>
            <p>
              Electron config: <span className="font-mono text-ink-300">{elB.electron_configuration_semantic}</span>
            </p>
          </div>
        </div>
      )}
    </section>
  );
}
