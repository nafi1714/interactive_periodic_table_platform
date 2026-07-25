import { Search } from 'lucide-react';
import { CATEGORY_META, CATEGORY_ORDER } from '../../utils/categories';

export default function Hero({ query, setQuery, activeCategory, setActiveCategory, elementCount }) {
  return (
    <section className="relative overflow-hidden border-b border-white/5 bg-grid-glow">
      {/* Decorative orbital rings */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center opacity-70">
        <div className="relative h-[520px] w-[520px]">
          {[220, 170, 120].map((size, i) => (
            <div
              key={size}
              className="absolute rounded-full border"
              style={{
                width: size * 2,
                height: size * 2,
                top: `calc(50% - ${size}px)`,
                left: `calc(50% - ${size}px)`,
                borderColor: ['rgba(59,130,246,0.18)', 'rgba(34,211,238,0.16)', 'rgba(168,85,247,0.18)'][i],
              }}
            >
              <span
                className={`absolute h-2.5 w-2.5 rounded-full ${
                  ['bg-signal-blue', 'bg-signal-cyan', 'bg-signal-violet'][i]
                }`}
                style={{
                  top: -5,
                  left: '50%',
                  boxShadow: '0 0 12px currentColor',
                  animation: `orbit ${8 + i * 4}s linear infinite`,
                  transformOrigin: `1px ${size}px`,
                }}
              />
            </div>
          ))}
          <div className="absolute left-1/2 top-1/2 h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-gradient-to-br from-signal-cyan to-signal-blue blur-[1px]" />
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-4 py-16 text-center sm:px-6 sm:py-24">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 text-xs font-medium text-ink-300">
          {elementCount} elements · real, sourced data
        </span>

        <h1 className="mx-auto mt-6 max-w-3xl font-display text-4xl font-semibold leading-[1.1] tracking-tight text-ink-100 sm:text-6xl">
          Explore matter,
          <br />
          <span className="text-gradient">atom by atom.</span>
        </h1>

        <p className="mx-auto mt-5 max-w-xl text-balance text-base text-ink-500 sm:text-lg">
          An interactive periodic table with real atomic structure visualizations,
          side-by-side comparisons, and a learning dashboard that remembers your progress.
        </p>

        <div className="mx-auto mt-8 max-w-xl">
          <label htmlFor="global-search" className="sr-only">
            Search elements by name, symbol, or atomic number
          </label>
          <div className="relative">
            <Search
              size={18}
              className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-ink-700"
            />
            <input
              id="global-search"
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search “oxygen”, “Au”, or atomic number 79…"
              className="glass w-full rounded-2xl py-3.5 pl-11 pr-4 text-sm text-ink-100 placeholder:text-ink-700 shadow-glass transition-shadow focus:shadow-glow"
            />
          </div>
        </div>

        <div className="mx-auto mt-6 flex max-w-2xl flex-wrap items-center justify-center gap-2">
          <button
            onClick={() => setActiveCategory(null)}
            className={`rounded-full border px-3 py-1 text-xs font-medium transition-colors ${
              !activeCategory
                ? 'border-signal-cyan/50 bg-signal-cyan/10 text-signal-cyan'
                : 'border-white/8 text-ink-500 hover:text-ink-100'
            }`}
          >
            All categories
          </button>
          {CATEGORY_ORDER.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(activeCategory === cat ? null : cat)}
              className="rounded-full border px-3 py-1 text-xs font-medium transition-colors"
              style={
                activeCategory === cat
                  ? { borderColor: CATEGORY_META[cat].color, color: CATEGORY_META[cat].color, background: `${CATEGORY_META[cat].color}1a` }
                  : { borderColor: 'rgba(255,255,255,0.08)', color: '#8b93a7' }
              }
            >
              {CATEGORY_META[cat].short}
            </button>
          ))}
        </div>
      </div>
    </section>
  );
}
