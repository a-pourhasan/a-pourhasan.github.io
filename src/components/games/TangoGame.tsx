import { useCallback, useMemo, useState } from 'react';
import { Lock, Moon, Sun } from 'lucide-react';
import {
  generateRandomTangoBoard,
  validateTangoBoard,
  type TangoBoard,
  type TangoCell,
} from '../../utils/puzzles';
import { GameCardShell } from './GameCardShell';
import { useGameTimer } from './useGameTimer';

function buildInitialCells(board: TangoBoard): TangoCell[] {
  return Array.from({ length: board.size * board.size }, (_, idx) =>
    board.fixed[idx] !== undefined ? board.fixed[idx] : null
  );
}

export function TangoGame() {
  const [board, setBoard] = useState<TangoBoard>(() => generateRandomTangoBoard());
  const [cells, setCells] = useState<TangoCell[]>(() => buildInitialCells(board));
  const [solved, setSolved] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const { elapsedMs, isRunning, startTimer, stopTimer, resetTimer } = useGameTimer();

  const { errors } = useMemo(() => validateTangoBoard(cells, board), [cells, board]);
  const filledCount = useMemo(() => cells.filter((c) => c !== null).length, [cells]);

  const handleReset = useCallback(() => {
    const nextBoard = generateRandomTangoBoard();
    setBoard(nextBoard);
    setCells(buildInitialCells(nextBoard));
    setSolved(false);
    setMistakes(0);
    resetTimer();
  }, [resetTimer]);

  function handleCellClick(idx: number) {
    if (solved || board.fixed[idx] !== undefined) return;
    startTimer();

    setCells((prev) => {
      const curr = prev[idx];
      const nextVal: TangoCell = curr === null ? 0 : curr === 0 ? 1 : null;
      const next = [...prev];
      next[idx] = nextVal;

      const result = validateTangoBoard(next, board);
      if (result.errors.size > errors.size) {
        setMistakes((m) => m + 1);
      }
      if (result.solved) {
        stopTimer();
        setSolved(true);
      }
      return next;
    });
  }

  return (
    <GameCardShell
      badge="02"
      title="TANGO"
      subtitle="3 Suns & 3 Moons per row/col. Max 2 identical adjacent. Obey = and × clues."
      elapsedMs={elapsedMs}
      isRunning={isRunning}
      progressText={`${filledCount}/36 CELLS`}
      solved={solved}
      parSeconds={55}
      mistakes={mistakes}
      onReset={handleReset}
      extraControl={
        errors.size > 0 ? (
          <span className="font-mono text-[10px] font-bold text-red-500">RULE ALERT</span>
        ) : (
          <span className="font-mono text-[10px] text-[var(--text-muted)]">6×6</span>
        )
      }
      footer={
        <div className="flex items-center justify-between font-mono text-[10px] text-[var(--text-muted)]">
          <span className="inline-flex items-center gap-1">
            <Sun className="h-3 w-3 text-[#B8FF00]" /> = SUN
          </span>
          <span className="inline-flex items-center gap-1">
            <Moon className="h-3 w-3 text-[var(--text-secondary)]" /> = MOON
          </span>
          <span>TAP TO CYCLE</span>
        </div>
      }
    >
      <div className="relative aspect-square w-full select-none border border-[var(--border-strong)] bg-[var(--bg-card-inner)]">
        <div className="grid h-full w-full grid-cols-6 grid-rows-6">
          {cells.map((val, idx) => {
            const isFixed = board.fixed[idx] !== undefined;
            const hasError = errors.has(idx);

            return (
              <button
                key={idx}
                type="button"
                onClick={() => handleCellClick(idx)}
                disabled={isFixed || solved}
                className={`relative flex items-center justify-center border border-[var(--border-subtle)] transition-colors focus:outline-none ${
                  hasError
                    ? 'bg-red-500/20'
                    : isFixed
                    ? 'bg-[var(--bg-pill)]'
                    : 'hover:bg-[#B8FF00]/10'
                }`}
              >
                {val === 0 && (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full bg-[#B8FF00] text-black shadow-sm sm:h-8 sm:w-8">
                    <Sun className="h-4 w-4 stroke-[2.3]" />
                  </span>
                )}
                {val === 1 && (
                  <span className="flex h-7 w-7 items-center justify-center rounded-full border border-[var(--border-strong)] bg-zinc-900 text-white shadow-sm sm:h-8 sm:w-8">
                    <Moon className="h-3.5 w-3.5 stroke-[2.2]" />
                  </span>
                )}
                {isFixed && (
                  <Lock
                    className="absolute right-0.5 bottom-0.5 h-2.5 w-2.5 text-[var(--text-muted)] opacity-60"
                    aria-hidden="true"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Edge Clue Badges (= and ×) positioned on borders between adjacent cells */}
        {board.clues.map((clue, i) => {
          const r1 = Math.floor(clue.a / board.size);
          const c1 = clue.a % board.size;
          const isHorizontal = clue.b === clue.a + 1;
          const leftPct = isHorizontal
            ? ((c1 + 1) / board.size) * 100
            : ((c1 + 0.5) / board.size) * 100;
          const topPct = isHorizontal
            ? ((r1 + 0.5) / board.size) * 100
            : ((r1 + 1) / board.size) * 100;

          return (
            <span
              key={`${clue.a}-${clue.b}-${i}`}
              style={{ left: `${leftPct}%`, top: `${topPct}%` }}
              className="pointer-events-none absolute z-20 flex h-4 w-4 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full border border-[var(--border-strong)] bg-[var(--bg-surface)] font-mono text-[10px] font-bold text-[var(--text-primary)] shadow"
            >
              {clue.type === '=' ? '=' : '×'}
            </span>
          );
        })}
      </div>
    </GameCardShell>
  );
}
