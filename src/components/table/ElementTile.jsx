import { motion } from 'framer-motion';
import { Star } from 'lucide-react';
import { categoryColor } from '../../utils/categories';

export default function ElementTile({ element, onSelect, isFavorite, isDimmed, style }) {
  const color = categoryColor(element.category);

  return (
    <motion.button
      layoutId={`tile-${element.number}`}
      onClick={() => onSelect(element)}
      style={{
        gridColumn: element.xpos,
        gridRow: element.ypos,
        ...style,
        '--cat-color': color,
      }}
      initial={false}
      animate={{ opacity: isDimmed ? 0.25 : 1, scale: isDimmed ? 0.94 : 1 }}
      whileHover={{ scale: isDimmed ? 0.94 : 1.08, zIndex: 20 }}
      transition={{ duration: 0.18 }}
      className="group relative flex aspect-square min-w-0 flex-col justify-between rounded-md border border-white/8 bg-white/[0.025] p-1 text-left focus-visible:z-20 sm:rounded-lg sm:p-1.5"
      aria-label={`${element.name}, atomic number ${element.number}`}
    >
      <span
        className="pointer-events-none absolute inset-0 rounded-md opacity-0 transition-opacity group-hover:opacity-100 sm:rounded-lg"
        style={{ boxShadow: `0 0 0 1.5px ${color}, 0 0 16px ${color}55 inset` }}
      />
      <div className="flex items-start justify-between">
        <span className="font-mono text-[8px] text-ink-700 sm:text-[10px]">{element.number}</span>
        {isFavorite && <Star size={8} className="fill-signal-amber text-signal-amber sm:size-[10px]" />}
      </div>
      <div>
        <p className="font-display text-xs font-semibold leading-none sm:text-base" style={{ color }}>
          {element.symbol}
        </p>
        <p className="mt-0.5 hidden truncate text-[8px] leading-tight text-ink-500 sm:block">
          {element.name}
        </p>
      </div>
    </motion.button>
  );
}
