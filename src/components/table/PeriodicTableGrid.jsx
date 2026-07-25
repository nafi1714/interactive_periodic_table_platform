import ElementTile from './ElementTile';
import { CATEGORY_META, CATEGORY_ORDER } from '../../utils/categories';

export default function PeriodicTableGrid({ elements, matchSet, onSelect, isFavorite }) {
  const noMatches = matchSet && matchSet.size === 0;

  return (
    <section className="mx-auto max-w-[1400px] px-4 pb-16 sm:px-6" aria-label="Periodic table of elements">
      {noMatches ? (
        <div className="glass flex flex-col items-center gap-2 rounded-2xl py-20 text-center">
          <p className="font-display text-lg text-ink-100">No elements match your filters</p>
          <p className="text-sm text-ink-500">Try a different search term or clear a filter.</p>
        </div>
      ) : (
        <>
          <p className="mb-2 text-xs text-ink-700 sm:hidden">Scroll horizontally to explore the full table →</p>
          <div className="overflow-x-auto pb-2">
            <div
              className="grid gap-1 sm:gap-1.5"
              style={{
                gridTemplateColumns: 'repeat(18, minmax(38px, 1fr))',
                gridTemplateRows: 'repeat(10, minmax(38px, 1fr))',
                minWidth: 760,
              }}
            >
              {elements.map((el) => (
                <ElementTile
                  key={el.number}
                  element={el}
                  onSelect={onSelect}
                  isFavorite={isFavorite(el.number)}
                  isDimmed={matchSet ? !matchSet.has(el.number) : false}
                />
              ))}
            </div>
          </div>
        </>
      )}

      <ul className="mt-6 flex flex-wrap justify-center gap-x-4 gap-y-2" aria-label="Category legend">
        {CATEGORY_ORDER.filter((c) => c !== 'unknown').map((cat) => (
          <li key={cat} className="flex items-center gap-1.5 text-xs text-ink-500">
            <span className="h-2 w-2 rounded-full" style={{ background: CATEGORY_META[cat].color }} />
            {CATEGORY_META[cat].label}
          </li>
        ))}
      </ul>
    </section>
  );
}
