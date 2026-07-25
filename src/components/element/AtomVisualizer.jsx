import { useState, useMemo } from 'react';
import { Pause, Play, ZoomIn, ZoomOut, RotateCcw, Tag } from 'lucide-react';
import { shellLabel } from '../../utils/elementHelpers';
import { categoryColor } from '../../utils/categories';

const BASE_RADIUS = 28;
const RADIUS_STEP = 24;
const SIZE = 340;
const CENTER = SIZE / 2;

export default function AtomVisualizer({ element }) {
  const [playing, setPlaying] = useState(true);
  const [zoom, setZoom] = useState(1);
  const [showLabels, setShowLabels] = useState(true);

  const shells = element.shells || [];
  const color = categoryColor(element.category);

  const shellData = useMemo(
    () =>
      shells.map((count, i) => ({
        index: i,
        count,
        radius: BASE_RADIUS + i * RADIUS_STEP,
        duration: 14 + i * 6, // outer shells drift slower — reads as more "settled"
        electrons: Array.from({ length: count }, (_, e) => (360 / count) * e),
      })),
    [shells]
  );

  const reset = () => {
    setZoom(1);
    setShowLabels(true);
    setPlaying(true);
  };

  return (
    <div className="flex flex-col items-center">
      <div className="relative overflow-hidden rounded-2xl border border-white/8 bg-void-950/60">
        <svg
          viewBox={`0 0 ${SIZE} ${SIZE}`}
          width="100%"
          height="100%"
          style={{ maxWidth: 360, transform: `scale(${zoom})`, transition: 'transform 0.25s ease' }}
          role="img"
          aria-label={`Bohr model of ${element.name} showing ${element.protons} protons, ${element.neutrons ?? '?'} neutrons, and ${element.electrons} electrons across ${shells.length} shells`}
        >
          <defs>
            <radialGradient id="nucleusGlow" cx="50%" cy="50%" r="50%">
              <stop offset="0%" stopColor={color} stopOpacity="0.9" />
              <stop offset="100%" stopColor={color} stopOpacity="0.15" />
            </radialGradient>
          </defs>

          {/* Shell rings */}
          {shellData.map((s) => (
            <circle
              key={s.index}
              cx={CENTER}
              cy={CENTER}
              r={s.radius}
              fill="none"
              stroke="rgba(255,255,255,0.14)"
              strokeWidth="1"
              strokeDasharray="2 3"
            />
          ))}

          {/* Nucleus */}
          <circle cx={CENTER} cy={CENTER} r={16} fill="url(#nucleusGlow)" />
          <circle cx={CENTER} cy={CENTER} r={16} fill="none" stroke={color} strokeWidth="1.5" />

          {/* Orbiting electrons, one rotating group per shell */}
          {shellData.map((s) => (
            <g
              key={s.index}
              style={{
                transformOrigin: `${CENTER}px ${CENTER}px`,
                animation: `orbit ${s.duration}s linear infinite`,
                animationPlayState: playing ? 'running' : 'paused',
                animationDirection: s.index % 2 === 0 ? 'normal' : 'reverse',
              }}
            >
              {s.electrons.map((angle, e) => {
                const rad = (angle * Math.PI) / 180;
                const x = CENTER + s.radius * Math.cos(rad);
                const y = CENTER + s.radius * Math.sin(rad);
                return (
                  <circle
                    key={e}
                    cx={x}
                    cy={y}
                    r={4}
                    fill="#22d3ee"
                    style={{ filter: 'drop-shadow(0 0 4px #22d3ee)' }}
                  />
                );
              })}
            </g>
          ))}

          {showLabels &&
            shellData.map((s) => (
              <text
                key={s.index}
                x={CENTER + s.radius + 4}
                y={CENTER - 2}
                fontSize="8"
                fontFamily="JetBrains Mono, monospace"
                fill="#8b93a7"
              >
                {shellLabel(s.index)}·{s.count}
              </text>
            ))}
        </svg>
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
        <button
          onClick={() => setPlaying((p) => !p)}
          className="flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.03] px-3 py-1.5 text-xs text-ink-300 hover:text-ink-100"
        >
          {playing ? <Pause size={13} /> : <Play size={13} />}
          {playing ? 'Pause' : 'Resume'}
        </button>
        <button
          onClick={() => setZoom((z) => Math.min(z + 0.2, 2))}
          className="flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-xs text-ink-300 hover:text-ink-100"
          aria-label="Zoom in"
        >
          <ZoomIn size={13} />
        </button>
        <button
          onClick={() => setZoom((z) => Math.max(z - 0.2, 0.6))}
          className="flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-xs text-ink-300 hover:text-ink-100"
          aria-label="Zoom out"
        >
          <ZoomOut size={13} />
        </button>
        <button
          onClick={() => setShowLabels((l) => !l)}
          className={`flex items-center gap-1.5 rounded-lg border px-2.5 py-1.5 text-xs ${
            showLabels ? 'border-signal-cyan/40 text-signal-cyan' : 'border-white/8 text-ink-300'
          }`}
          aria-label="Toggle shell labels"
        >
          <Tag size={13} />
        </button>
        <button
          onClick={reset}
          className="flex items-center gap-1.5 rounded-lg border border-white/8 bg-white/[0.03] px-2.5 py-1.5 text-xs text-ink-300 hover:text-ink-100"
          aria-label="Reset view"
        >
          <RotateCcw size={13} />
        </button>
      </div>

      <div className="mt-4 grid grid-cols-3 gap-2 text-center">
        <div className="glass rounded-lg px-3 py-2">
          <p className="font-mono text-sm font-semibold text-ink-100">{element.protons}</p>
          <p className="text-[10px] text-ink-500">protons</p>
        </div>
        <div className="glass rounded-lg px-3 py-2">
          <p className="font-mono text-sm font-semibold text-ink-100">{element.neutrons ?? '—'}</p>
          <p className="text-[10px] text-ink-500">neutrons</p>
        </div>
        <div className="glass rounded-lg px-3 py-2">
          <p className="font-mono text-sm font-semibold text-ink-100">{element.electrons}</p>
          <p className="text-[10px] text-ink-500">electrons</p>
        </div>
      </div>
      <p className="mt-3 max-w-xs text-center text-[11px] leading-relaxed text-ink-700">
        Neutron count is derived from the standard atomic weight and can vary slightly between
        isotopes.
      </p>
    </div>
  );
}
