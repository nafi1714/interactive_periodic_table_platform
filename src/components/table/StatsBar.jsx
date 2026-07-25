import { Star, History, Layers, Orbit } from 'lucide-react';
import ProgressRing from '../shared/ProgressRing';

export default function StatsBar({ totalElements, exploredCount, favoritesCount, categoryCount }) {
  const cards = [
    {
      icon: Orbit,
      label: 'Total elements',
      value: totalElements,
      sub: 'confirmed, 1–118',
    },
    {
      icon: Layers,
      label: 'Categories',
      value: categoryCount,
      sub: 'chemical families',
    },
    {
      icon: Star,
      label: 'Favorites',
      value: favoritesCount,
      sub: favoritesCount === 1 ? 'element saved' : 'elements saved',
    },
    {
      icon: History,
      label: 'Explored',
      value: exploredCount,
      sub: `of ${totalElements} elements`,
      ring: true,
    },
  ];

  return (
    <section className="mx-auto max-w-[1400px] px-4 py-6 sm:px-6" aria-label="Your progress">
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {cards.map(({ icon: Icon, label, value, sub, ring }) => (
          <div
            key={label}
            className="glass flex items-center gap-4 rounded-2xl p-4 transition-transform hover:-translate-y-0.5"
          >
            {ring ? (
              <ProgressRing value={value} max={totalElements} color="#a855f7" />
            ) : (
              <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/5 text-signal-cyan">
                <Icon size={18} strokeWidth={2} />
              </span>
            )}
            <div className="min-w-0">
              <p className="font-display text-xl font-semibold text-ink-100">{value}</p>
              <p className="truncate text-xs text-ink-500">{label} · {sub}</p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
