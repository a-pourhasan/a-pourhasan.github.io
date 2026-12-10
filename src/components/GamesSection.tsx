import { ZipGame } from './games/ZipGame';
import { TangoGame } from './games/TangoGame';
import { SudokuGame } from './games/SudokuGame';

export function GamesSection() {
  return (
    <section
      id="games"
      className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 transition-colors duration-300 sm:py-20"
    >
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="mb-10 flex flex-col justify-between gap-4 border-b border-[var(--border-subtle)] pb-8 md:flex-row md:items-end">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent-text)] uppercase">
              // INTERACTIVE PLAYGROUND
            </span>
            <h2 data-reveal="rise" className="mt-2 font-display text-4xl leading-none text-[var(--text-primary)] uppercase sm:text-5xl">
              LOGIC ARCADE
            </h2>
          </div>

          <p data-reveal="rise" data-delay="60" className="max-w-md text-sm leading-relaxed text-[var(--text-secondary)]">
            Take a quick break with three procedural puzzles —{' '}
            <span className="font-semibold text-[var(--text-primary)]">Zip</span>,{' '}
            <span className="font-semibold text-[var(--text-primary)]">Tango</span>, and{' '}
            <span className="font-semibold text-[var(--text-primary)]">Mini Sudoku</span>.
            Every reset generates a brand-new random board and scores your IQ on completion.
          </p>
        </div>

        {/* 3 Games Grid */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <ZipGame />
          <TangoGame />
          <SudokuGame />
        </div>
      </div>
    </section>
  );
}
