import { useState, useRef, useEffect } from 'react';
import { ChevronDown } from 'lucide-react';
import { categoryColor } from '../../utils/categories';

export default function ElementPicker({ elements, value, onChange, label }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState('');
  const ref = useRef(null);

  useEffect(() => {
    const handler = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  const filtered = elements.filter(
    (el) =>
      el.name.toLowerCase().includes(query.toLowerCase()) ||
      el.symbol.toLowerCase().includes(query.toLowerCase())
  );

  return (
    <div ref={ref} className="relative w-full">
      <span className="mb-1.5 block text-xs font-semibold uppercase tracking-wide text-ink-700">
        {label}
      </span>
      <button
        onClick={() => setOpen((o) => !o)}
        className="glass flex w-full items-center justify-between rounded-xl px-4 py-3 text-left"
        aria-haspopup="listbox"
        aria-expanded={open}
      >
        {value ? (
          <span className="flex items-center gap-2.5">
            <span
              className="flex h-8 w-8 items-center justify-center rounded-lg font-display text-sm font-bold"
              style={{ color: categoryColor(value.category), background: `${categoryColor(value.category)}1a` }}
            >
              {value.symbol}
            </span>
            <span className="text-sm text-ink-100">{value.name}</span>
          </span>
        ) : (
          <span className="text-sm text-ink-700">Choose an element…</span>
        )}
        <ChevronDown size={16} className="text-ink-700" />
      </button>

      {open && (
        <div className="glass-strong absolute z-30 mt-2 max-h-72 w-full overflow-hidden rounded-xl">
          <input
            autoFocus
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search…"
            className="w-full border-b border-white/8 bg-transparent px-4 py-2.5 text-sm text-ink-100 outline-none placeholder:text-ink-700"
          />
          <ul role="listbox" className="max-h-56 overflow-y-auto py-1">
            {filtered.slice(0, 40).map((el) => (
              <li key={el.number}>
                <button
                  onClick={() => {
                    onChange(el);
                    setOpen(false);
                    setQuery('');
                  }}
                  className="flex w-full items-center gap-2.5 px-4 py-2 text-left text-sm text-ink-300 hover:bg-white/5 hover:text-ink-100"
                >
                  <span className="font-mono text-[10px] text-ink-700">{el.number}</span>
                  <span style={{ color: categoryColor(el.category) }} className="font-display font-semibold">
                    {el.symbol}
                  </span>
                  {el.name}
                </button>
              </li>
            ))}
            {filtered.length === 0 && (
              <li className="px-4 py-3 text-sm text-ink-700">No matches</li>
            )}
          </ul>
        </div>
      )}
    </div>
  );
}
