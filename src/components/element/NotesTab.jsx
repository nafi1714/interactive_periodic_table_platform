import { useState, useEffect, useRef } from 'react';
import { Check } from 'lucide-react';

export default function NotesTab({ element, note, setNote }) {
  const [draft, setDraft] = useState(note || '');
  const [saved, setSaved] = useState(true);
  const timeoutRef = useRef(null);

  useEffect(() => {
    setDraft(note || '');
    setSaved(true);
  }, [element.number]); // eslint-disable-line react-hooks/exhaustive-deps

  const handleChange = (value) => {
    setDraft(value);
    setSaved(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = setTimeout(() => {
      setNote(element.number, value);
      setSaved(true);
    }, 500);
  };

  return (
    <div className="space-y-3">
      <div className="flex items-center justify-between">
        <label htmlFor="element-notes" className="text-xs font-semibold uppercase tracking-wide text-ink-700">
          Your notes on {element.name}
        </label>
        <span className="flex items-center gap-1 text-[11px] text-ink-700">
          {saved ? (
            <>
              <Check size={12} className="text-signal-cyan" /> Saved
            </>
          ) : (
            'Saving…'
          )}
        </span>
      </div>
      <textarea
        id="element-notes"
        value={draft}
        onChange={(e) => handleChange(e.target.value)}
        placeholder={`Jot down what you want to remember about ${element.name} — a mnemonic, an exam point, a question to revisit…`}
        rows={8}
        className="glass w-full resize-none rounded-xl p-3 text-sm text-ink-100 placeholder:text-ink-700"
      />
      <p className="text-[11px] leading-relaxed text-ink-700">
        Notes are yours — stored only on this device, never sent anywhere. They autosave as you
        type.
      </p>
    </div>
  );
}
