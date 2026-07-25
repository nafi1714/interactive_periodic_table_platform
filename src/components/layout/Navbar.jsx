import { Atom, GitCompareArrows, LayoutDashboard, Sparkles } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'table', label: 'Table', icon: Atom },
  { id: 'compare', label: 'Compare', icon: GitCompareArrows },
  { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
];

export default function Navbar({ view, setView }) {
  return (
    <header className="sticky top-0 z-40 glass-strong">
      <nav
        className="mx-auto flex max-w-[1400px] items-center justify-between gap-4 px-4 py-3 sm:px-6"
        aria-label="Primary"
      >
        <button
          onClick={() => setView('table')}
          className="flex items-center gap-2.5 rounded-lg focus-visible:outline-offset-4"
        >
          <span className="relative flex h-9 w-9 items-center justify-center">
            <span className="absolute h-9 w-9 rounded-full border border-signal-cyan/40 animate-orbit" style={{ animationDuration: '6s' }} />
            <span className="absolute h-6 w-9 rounded-full border border-signal-violet/40 animate-orbit-reverse" style={{ animationDuration: '4.5s' }} />
            <span className="h-2 w-2 rounded-full bg-signal-cyan shadow-glow" />
          </span>
          <span className="font-display text-lg font-semibold tracking-tight text-ink-100">
            Nucleus
          </span>
        </button>

        <ul className="flex items-center gap-1 rounded-full border border-white/8 bg-white/[0.03] p-1">
          {NAV_ITEMS.map(({ id, label, icon: Icon }) => (
            <li key={id}>
              <button
                onClick={() => setView(id)}
                aria-current={view === id ? 'page' : undefined}
                className={`flex items-center gap-1.5 rounded-full px-3 py-1.5 text-sm font-medium transition-colors sm:px-4 ${
                  view === id
                    ? 'bg-gradient-to-r from-signal-blue to-signal-cyan text-void-950'
                    : 'text-ink-500 hover:text-ink-100'
                }`}
              >
                <Icon size={15} strokeWidth={2.25} />
                <span className="hidden sm:inline">{label}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="hidden items-center gap-1.5 rounded-full border border-white/8 bg-white/[0.02] px-3 py-1.5 text-xs text-ink-500 md:flex">
          <Sparkles size={13} className="text-signal-amber" />
          Quiz &amp; Reaction Lab — coming in the next phase
        </div>
      </nav>
    </header>
  );
}
