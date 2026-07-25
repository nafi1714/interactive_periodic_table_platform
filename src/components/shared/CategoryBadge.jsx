import { categoryColor, categoryLabel } from '../../utils/categories';

export default function CategoryBadge({ category, size = 'md' }) {
  const color = categoryColor(category);
  const padding = size === 'sm' ? 'px-2 py-0.5 text-[10px]' : 'px-2.5 py-1 text-xs';

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border font-medium ${padding}`}
      style={{ borderColor: `${color}55`, color, background: `${color}14` }}
    >
      <span className="h-1.5 w-1.5 rounded-full" style={{ background: color }} />
      {categoryLabel(category)}
    </span>
  );
}
