import { useEffect, useState, useCallback } from 'react';
import { motion } from 'framer-motion';
import { X, Star, ChevronLeft, ChevronRight } from 'lucide-react';
import CategoryBadge from '../shared/CategoryBadge';
import OverviewTab from './OverviewTab';
import AtomVisualizer from './AtomVisualizer';
import PropertiesTab from './PropertiesTab';
import NotesTab from './NotesTab';
import { categoryColor } from '../../utils/categories';

const TABS = ['Overview', 'Atomic Structure', 'Properties', 'Notes'];

export default function ElementModal({ element, elements, onClose, onNavigate, isFavorite, toggleFavorite, note, setNote }) {
  const [tab, setTab] = useState('Overview');

  useEffect(() => {
    setTab('Overview');
  }, [element?.number]);

  const handleKeyDown = useCallback(
    (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        const next = elements.find((el) => el.number === element.number + 1);
        if (next) onNavigate(next);
      }
      if (e.key === 'ArrowLeft') {
        const prev = elements.find((el) => el.number === element.number - 1);
        if (prev) onNavigate(prev);
      }
    },
    [element, elements, onClose, onNavigate]
  );

  useEffect(() => {
    document.addEventListener('keydown', handleKeyDown);
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = '';
    };
  }, [handleKeyDown]);

  if (!element) return null;
  const color = categoryColor(element.category);
  const prevEl = elements.find((el) => el.number === element.number - 1);
  const nextEl = elements.find((el) => el.number === element.number + 1);

  return (
      <motion.div
        className="fixed inset-0 z-50 flex items-end justify-center bg-void-950/80 backdrop-blur-sm sm:items-center sm:p-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        onClick={onClose}
        role="dialog"
        aria-modal="true"
        aria-label={`${element.name} details`}
      >
        <motion.div
          onClick={(e) => e.stopPropagation()}
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 24 }}
          transition={{ duration: 0.22, ease: 'easeOut' }}
          className="glass-strong relative flex max-h-[92vh] w-full max-w-3xl flex-col overflow-hidden rounded-t-3xl shadow-glass sm:rounded-3xl"
        >
          {/* Header */}
          <div
            className="relative shrink-0 border-b border-white/8 px-5 pb-4 pt-5 sm:px-8 sm:pt-7"
            style={{ background: `linear-gradient(180deg, ${color}14, transparent)` }}
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-4">
                <span
                  className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl border font-display text-2xl font-bold sm:h-20 sm:w-20 sm:text-3xl"
                  style={{ borderColor: `${color}55`, color, background: `${color}14` }}
                >
                  {element.symbol}
                </span>
                <div>
                  <p className="font-mono text-xs text-ink-700">#{element.number}</p>
                  <h2 className="font-display text-xl font-semibold text-ink-100 sm:text-2xl">
                    {element.name}
                  </h2>
                  <div className="mt-1.5">
                    <CategoryBadge category={element.category} size="sm" />
                  </div>
                </div>
              </div>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={() => toggleFavorite(element.number)}
                  aria-pressed={isFavorite}
                  aria-label={isFavorite ? 'Remove from favorites' : 'Add to favorites'}
                  className="rounded-full border border-white/8 bg-white/[0.03] p-2 text-ink-500 hover:text-signal-amber"
                >
                  <Star size={16} className={isFavorite ? 'fill-signal-amber text-signal-amber' : ''} />
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close"
                  className="rounded-full border border-white/8 bg-white/[0.03] p-2 text-ink-500 hover:text-ink-100"
                >
                  <X size={16} />
                </button>
              </div>
            </div>

            {/* Prev/next */}
            <div className="mt-4 flex items-center justify-between">
              <button
                disabled={!prevEl}
                onClick={() => prevEl && onNavigate(prevEl)}
                className="flex items-center gap-1 rounded-full px-2 py-1 text-xs text-ink-500 hover:text-ink-100 disabled:opacity-20"
              >
                <ChevronLeft size={14} /> {prevEl ? `${prevEl.symbol}` : ''}
              </button>
              <nav className="flex gap-1 overflow-x-auto" aria-label="Element detail sections">
                {TABS.map((t) => (
                  <button
                    key={t}
                    onClick={() => setTab(t)}
                    aria-current={tab === t ? 'true' : undefined}
                    className={`whitespace-nowrap rounded-full px-3 py-1.5 text-xs font-medium transition-colors ${
                      tab === t ? 'bg-white/10 text-ink-100' : 'text-ink-500 hover:text-ink-300'
                    }`}
                  >
                    {t}
                  </button>
                ))}
              </nav>
              <button
                disabled={!nextEl}
                onClick={() => nextEl && onNavigate(nextEl)}
                className="flex items-center gap-1 rounded-full px-2 py-1 text-xs text-ink-500 hover:text-ink-100 disabled:opacity-20"
              >
                {nextEl ? `${nextEl.symbol}` : ''} <ChevronRight size={14} />
              </button>
            </div>
          </div>

          {/* Body */}
          <div className="overflow-y-auto px-5 py-6 sm:px-8">
            {tab === 'Overview' && <OverviewTab element={element} />}
            {tab === 'Atomic Structure' && <AtomVisualizer element={element} />}
            {tab === 'Properties' && <PropertiesTab element={element} />}
            {tab === 'Notes' && <NotesTab element={element} note={note} setNote={setNote} />}
          </div>
        </motion.div>
      </motion.div>
  );
}
