import { X } from 'lucide-react';

const PHASES = ['Solid', 'Liquid', 'Gas'];

export default function FilterBar({ filters, setFilters, resultCount, totalCount }) {
  const { group, period, phase } = filters;
  const hasActiveFilters = group || period || phase;

  const clear = () => setFilters({ group: null, period: null, phase: null });

  return (
    <div className="mx-auto flex max-w-[1400px] flex-wrap items-center gap-3 px-4 pb-4 sm:px-6">
      <select
        aria-label="Filter by group"
        value={group ?? ''}
        onChange={(e) => setFilters((f) => ({ ...f, group: e.target.value ? Number(e.target.value) : null }))}
        className="glass rounded-lg px-3 py-1.5 text-xs text-ink-300 [&>option]:bg-void-800"
      >
        <option value="">All groups</option>
        {Array.from({ length: 18 }, (_, i) => i + 1).map((g) => (
          <option key={g} value={g}>
            Group {g}
          </option>
        ))}
      </select>

      <select
        aria-label="Filter by period"
        value={period ?? ''}
        onChange={(e) => setFilters((f) => ({ ...f, period: e.target.value ? Number(e.target.value) : null }))}
        className="glass rounded-lg px-3 py-1.5 text-xs text-ink-300 [&>option]:bg-void-800"
      >
        <option value="">All periods</option>
        {Array.from({ length: 7 }, (_, i) => i + 1).map((p) => (
          <option key={p} value={p}>
            Period {p}
          </option>
        ))}
      </select>

      <div className="flex items-center gap-1 rounded-lg border border-white/8 bg-white/[0.02] p-1">
        {PHASES.map((p) => (
          <button
            key={p}
            onClick={() => setFilters((f) => ({ ...f, phase: f.phase === p ? null : p }))}
            className={`rounded-md px-2.5 py-1 text-xs font-medium transition-colors ${
              phase === p ? 'bg-signal-blue/20 text-signal-cyan' : 'text-ink-500 hover:text-ink-100'
            }`}
          >
            {p}
          </button>
        ))}
      </div>

      {hasActiveFilters && (
        <button
          onClick={clear}
          className="flex items-center gap-1 rounded-lg px-2 py-1.5 text-xs text-ink-500 hover:text-signal-cyan"
        >
          <X size={13} /> Clear filters
        </button>
      )}

      <span className="ml-auto font-mono text-xs text-ink-700">
        {resultCount} / {totalCount} shown
      </span>
    </div>
  );
}
