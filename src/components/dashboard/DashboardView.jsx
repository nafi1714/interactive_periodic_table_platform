import { Star, History, NotebookPen, LayoutDashboard } from 'lucide-react';
import ProgressRing from '../shared/ProgressRing';
import CategoryBadge from '../shared/CategoryBadge';
import { categoryColor } from '../../utils/categories';

function ElementChip({ el, onSelect, sub }) {
  return (
    <button
      onClick={() => onSelect(el)}
      className="glass flex w-full items-center gap-3 rounded-xl p-3 text-left transition-transform hover:-translate-y-0.5"
    >
      <span
        className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg font-display text-sm font-bold"
        style={{ color: categoryColor(el.category), background: `${categoryColor(el.category)}1a` }}
      >
        {el.symbol}
      </span>
      <div className="min-w-0">
        <p className="truncate text-sm text-ink-100">{el.name}</p>
        <p className="truncate text-xs text-ink-500">{sub}</p>
      </div>
    </button>
  );
}

export default function DashboardView({ elements, favorites, notes, history, exploredCount, onSelect }) {
  const favoriteElements = favorites
    .map((n) => elements.find((e) => e.number === n))
    .filter(Boolean);
  const notedElements = Object.keys(notes)
    .map((n) => elements.find((e) => e.number === Number(n)))
    .filter(Boolean);
  const recent = history.slice(0, 8).map((h) => elements.find((e) => e.number === h.number)).filter(Boolean);

  const total = elements.length;

  return (
    <section className="mx-auto max-w-[1200px] px-4 py-10 sm:px-6">
      <div className="mb-8 flex flex-wrap items-center justify-between gap-4">
        <div>
          <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs text-ink-300">
            <LayoutDashboard size={13} /> Your dashboard
          </span>
          <h1 className="mt-4 font-display text-3xl font-semibold text-ink-100">
            Everything you've explored, in one place
          </h1>
        </div>
        <div className="glass flex items-center gap-4 rounded-2xl p-4">
          <ProgressRing value={exploredCount} max={total} size={64} color="#22d3ee" />
          <div>
            <p className="font-display text-lg font-semibold text-ink-100">
              {exploredCount} / {total}
            </p>
            <p className="text-xs text-ink-500">elements explored</p>
          </div>
        </div>
      </div>

      <div className="grid gap-8 lg:grid-cols-3">
        <div>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-300">
            <Star size={15} className="text-signal-amber" /> Favorites ({favoriteElements.length})
          </h2>
          {favoriteElements.length === 0 ? (
            <EmptyState text="Tap the star on any element to save it here." />
          ) : (
            <div className="space-y-2">
              {favoriteElements.map((el) => (
                <ElementChip key={el.number} el={el} onSelect={onSelect} sub={<CategoryBadge category={el.category} size="sm" />} />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-300">
            <NotebookPen size={15} className="text-signal-violet" /> Your notes ({notedElements.length})
          </h2>
          {notedElements.length === 0 ? (
            <EmptyState text="Notes you write on an element's page will show up here." />
          ) : (
            <div className="space-y-2">
              {notedElements.map((el) => (
                <ElementChip
                  key={el.number}
                  el={el}
                  onSelect={onSelect}
                  sub={notes[el.number].slice(0, 40) + (notes[el.number].length > 40 ? '…' : '')}
                />
              ))}
            </div>
          )}
        </div>

        <div>
          <h2 className="mb-3 flex items-center gap-2 text-sm font-semibold text-ink-300">
            <History size={15} className="text-signal-cyan" /> Recently viewed
          </h2>
          {recent.length === 0 ? (
            <EmptyState text="Elements you open will appear here as a quick history." />
          ) : (
            <div className="space-y-2">
              {recent.map((el) => (
                <ElementChip key={el.number} el={el} onSelect={onSelect} sub={`#${el.number} · ${el.category_raw || ''}`} />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}

function EmptyState({ text }) {
  return (
    <div className="glass rounded-xl border-dashed p-5 text-center text-xs text-ink-700">
      {text}
    </div>
  );
}
