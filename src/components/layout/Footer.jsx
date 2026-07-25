export default function Footer() {
  return (
    <footer className="border-t border-white/5 py-10">
      <div className="mx-auto flex max-w-[1400px] flex-col items-center gap-3 px-4 text-center sm:px-6">
        <p className="font-display text-sm font-semibold text-ink-300">Nucleus</p>
        <p className="max-w-md text-xs leading-relaxed text-ink-700">
          Element data sourced from public domain references, cross-checked against Wikipedia.
          Built as a phase-one release — quiz mode, flashcards, and the chemistry reaction lab are
          on the roadmap next.
        </p>
      </div>
    </footer>
  );
}
