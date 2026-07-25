import { formatTemp, formatDensity } from '../../utils/elementHelpers';

function Row({ label, value, unit }) {
  return (
    <div className="flex items-center justify-between border-b border-white/5 py-2.5 text-sm last:border-0">
      <span className="text-ink-500">{label}</span>
      <span className="font-mono text-ink-100">
        {value == null || value === '' ? '—' : value}
        {value != null && unit ? ` ${unit}` : ''}
      </span>
    </div>
  );
}

export default function PropertiesTab({ element }) {
  return (
    <div className="grid gap-6 sm:grid-cols-2">
      <div>
        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-700">
          Physical properties
        </h4>
        <Row label="Density" value={element.density != null ? formatDensity(element.density) : null} />
        <Row label="Melting point" value={element.melt != null ? formatTemp(element.melt) : 'Unknown'} />
        <Row label="Boiling point" value={element.boil != null ? formatTemp(element.boil) : 'Unknown'} />
        <Row label="Molar heat" value={element.molar_heat} unit="J/(mol·K)" />
        <Row label="Standard phase" value={element.phase} />

        <h4 className="mb-1 mt-6 text-xs font-semibold uppercase tracking-wide text-ink-700">
          Structure
        </h4>
        <Row label="Protons" value={element.protons} />
        <Row label="Neutrons (typical)" value={element.neutrons} />
        <Row label="Electrons" value={element.electrons} />
        <Row label="Valence electrons" value={element.valence_electrons} />
      </div>

      <div>
        <h4 className="mb-1 text-xs font-semibold uppercase tracking-wide text-ink-700">
          Atomic behavior
        </h4>
        <Row label="Electronegativity" value={element.electronegativity_pauling} unit="(Pauling)" />
        <Row label="Electron affinity" value={element.electron_affinity != null ? Math.round(element.electron_affinity) : null} unit="kJ/mol" />
        <Row
          label="1st ionization energy"
          value={element.ionization_energies?.[0] != null ? Math.round(element.ionization_energies[0]) : null}
          unit="kJ/mol"
        />

        <h4 className="mb-1 mt-6 text-xs font-semibold uppercase tracking-wide text-ink-700">
          Electron configuration
        </h4>
        <div className="glass rounded-xl p-3">
          <p className="break-words font-mono text-sm text-signal-cyan">
            {element.electron_configuration_semantic || element.electron_configuration || 'Unknown'}
          </p>
        </div>

        {element.ionization_energies?.length > 1 && (
          <>
            <h4 className="mb-1 mt-6 text-xs font-semibold uppercase tracking-wide text-ink-700">
              Successive ionization energies (kJ/mol)
            </h4>
            <div className="flex flex-wrap gap-1.5">
              {element.ionization_energies.slice(0, 8).map((v, i) => (
                <span
                  key={i}
                  className="rounded-md border border-white/8 bg-white/[0.03] px-2 py-1 font-mono text-[10px] text-ink-300"
                  title={`Ionization energy ${i + 1}`}
                >
                  {Math.round(v)}
                </span>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}
