import { ExternalLink } from 'lucide-react';
import { formatMass, groupLabel, periodLabel, blockName } from '../../utils/elementHelpers';

export default function OverviewTab({ element }) {
  const facts = [
    { label: 'Atomic mass', value: formatMass(element.atomic_mass) },
    { label: 'Phase (room temp)', value: element.phase || 'Unknown' },
    { label: 'Appearance', value: element.appearance || 'Not documented' },
    { label: 'Block', value: blockName(element.block) },
    { label: 'Group', value: groupLabel(element) },
    { label: 'Period', value: periodLabel(element) },
    { label: 'Discovered by', value: element.discovered_by || 'Unknown / ancient' },
    { label: 'Named by', value: element.named_by || '—' },
  ];

  return (
    <div className="space-y-6">
      {element.summary && (
        <p className="text-sm leading-relaxed text-ink-300">{element.summary}</p>
      )}

      <dl className="grid grid-cols-2 gap-3 sm:grid-cols-3">
        {facts.map(({ label, value }) => (
          <div key={label} className="glass rounded-xl p-3">
            <dt className="text-[10px] uppercase tracking-wide text-ink-700">{label}</dt>
            <dd className="mt-1 text-sm text-ink-100">{value}</dd>
          </div>
        ))}
      </dl>

      {element.source && (
        <a
          href={element.source}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs text-signal-cyan hover:underline"
        >
          Read more on Wikipedia <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
}
