import { useCallback, useEffect, useMemo, useState } from 'react';
import { Eraser } from 'lucide-react';
import {
  generateRandomSudokuBoard,
  validateSudokuBoard,
  type SudokuBoard,
} from '../../utils/puzzles';
import { GameCardShell } from './GameCardShell';
import { useGameTimer } from './useGameTimer';

function buildInitialSudoku(board: SudokuBoard): (number | null)[] {
  return Array.from({ length: board.size * board.size }, (_, idx) =>
    board.fixed[idx] !== undefined ? board.fixed[idx] : null
  );
}

export function SudokuGame() {
  const [board, setBoard] = useState<SudokuBoard>(() => generateRandomSudokuBoard());
  const [cells, setCells] = useState<(number | null)[]>(() => buildInitialSudoku(board));
  const [selectedCell, setSelectedCell] = useState<number | null>(null);
  const [solved, setSolved] = useState(false);
  const [mistakes, setMistakes] = useState(0);

  const { elapsedMs, isRunning, startTimer, stopTimer, resetTimer } = useGameTimer();

  const { errors } = useMemo(
    () => validateSudokuBoard(cells, board.size),
    [cells, board.size]
  );
  const filledCount = useMemo(() => cells.filter((c) => c !== null).length, [cells]);

  const handleReset = useCallback(() => {
    const nextBoard = generateRandomSudokuBoard();
    setBoard(nextBoard);
    setCells(buildInitialSudoku(nextBoard));
    setSelectedCell(null);
    setSolved(false);
    setMistakes(0);
    resetTimer();
  }, [resetTimer]);

  const setCellValue = useCallback(
    (value: number | null) => {
      if (solved || selectedCell === null || board.fixed[selectedCell] !== undefined) return;
      startTimer();

      setCells((prev) => {
        const next = [...prev];
        next[selectedCell] = value;
        const result = validateSudokuBoard(next, board.size);
        if (result.errors.size > errors.size) {
          setMistakes((m) => m + 1);
        }
        if (result.solved) {
          stopTimer();
          setSolved(true);
        }
        return next;
      });
    },
    [board.fixed, board.size, errors.size, selectedCell, solved, startTimer, stopTimer]
  );

  // Keyboard support (1-6 and Backspace/Delete) when a cell is selected
  useEffect(() => {
    if (selectedCell === null || solved) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key >= '1' && e.key <= '6') {
        setCellValue(Number(e.key));
      } else if (e.key === 'Backspace' || e.key === 'Delete') {
        setCellValue(null);
      }
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedCell, setCellValue, solved]);

  return (
    <GameCardShell
      badge="03"
      title="MINI SUDOKU"
      subtitle="Fill 1–6 in every row, column, and 2×3 box without duplicates."
      elapsedMs={elapsedMs}
      isRunning={isRunning}
      progressText={`${filledCount}/36 CELLS`}
      solved={solved}
      parSeconds={65}
      mistakes={mistakes}
      onReset={handleReset}
      extraControl={
        errors.size > 0 ? (
          <span className="font-mono text-[10px] font-bold text-red-500">CONFLICT</span>
        ) : (
          <span className="font-mono text-[10px] text-[var(--text-muted)]">6×6</span>
        )
      }
      footer={
        /* Number Pad 1-6 + Erase */
        <div className="grid grid-cols-7 gap-1.5">
          {[1, 2, 3, 4, 5, 6].map((num) => (
            <button
              key={num}
              type="button"
              onClick={() => setCellValue(num)}
              disabled={selectedCell === null || solved}
              className="flex h-8 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] font-mono text-xs font-bold text-[var(--text-primary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black disabled:opacity-40"
            >
              {num}
            </button>
          ))}
          <button
            type="button"
            onClick={() => setCellValue(null)}
            disabled={selectedCell === null || solved}
            aria-label="Clear selected cell"
            title="Clear cell"
            className="flex h-8 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-secondary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black disabled:opacity-40"
          >
            <Eraser className="h-3.5 w-3.5" />
          </button>
        </div>
      }
    >
      <div className="relative aspect-square w-full select-none border-2 border-[var(--border-strong)] bg-[var(--bg-card-inner)]">
        <div className="grid h-full w-full grid-cols-6 grid-rows-6">
          {cells.map((val, idx) => {
            const r = Math.floor(idx / board.size);
            const c = idx % board.size;
            const isFixed = board.fixed[idx] !== undefined;
            const isSelected = selectedCell === idx;
            const hasError = errors.has(idx);

            // Highlight 2x3 box boundaries
            const thickRight = c === 2;
            const thickBottom = r === 1 || r === 3;

            return (
              <button
                key={idx}
                type="button"
                onClick={() => {
                  if (!isFixed && !solved) setSelectedCell(idx);
                }}
                className={`flex items-center justify-center border border-[var(--border-subtle)] font-mono text-sm font-bold transition-colors focus:outline-none sm:text-base ${
                  thickRight ? 'border-r-2 border-r-[var(--border-strong)]' : ''
                } ${thickBottom ? 'border-b-2 border-b-[var(--border-strong)]' : ''} ${
                  hasError
                    ? 'bg-red-500/20 text-red-500'
                    : isSelected
                    ? 'bg-[#B8FF00] text-black'
                    : isFixed
                    ? 'bg-[var(--bg-pill)] text-[var(--text-primary)]'
                    : 'text-[var(--accent-text)] hover:bg-[#B8FF00]/15'
                }`}
              >
                {val ?? ''}
              </button>
            );
          })}
        </div>
      </div>
    </GameCardShell>
  );
}
