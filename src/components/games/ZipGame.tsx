import { useCallback, useEffect, useMemo, useState } from 'react';
import { Undo2 } from 'lucide-react';
import {
  generateRandomZipBoard,
  isZipAdjacent,
  type ZipBoard,
} from '../../utils/puzzles';
import { GameCardShell } from './GameCardShell';
import { useGameTimer } from './useGameTimer';

function getNextExpectedCheckpoint(
  path: number[],
  checkpoints: Record<number, number>
): number {
  let highest = 0;
  for (const cell of path) {
    const cp = checkpoints[cell];
    if (cp && cp > highest) highest = cp;
  }
  return highest + 1;
}

export function ZipGame() {
  const [board, setBoard] = useState<ZipBoard>(() => generateRandomZipBoard(5));
  const [path, setPath] = useState<number[]>([]);
  const [isDragging, setIsDragging] = useState(false);
  const [solved, setSolved] = useState(false);
  const [undoCount, setUndoCount] = useState(0);
  const [notice, setNotice] = useState<string | null>(null);

  const { elapsedMs, isRunning, startTimer, stopTimer, resetTimer } = useGameTimer();
  const totalCells = board.size * board.size;

  useEffect(() => {
    const stop = () => setIsDragging(false);
    window.addEventListener('pointerup', stop);
    window.addEventListener('pointercancel', stop);
    return () => {
      window.removeEventListener('pointerup', stop);
      window.removeEventListener('pointercancel', stop);
    };
  }, []);

  const showNotice = useCallback((msg: string) => {
    setNotice(msg);
    window.setTimeout(() => {
      setNotice((prev) => (prev === msg ? null : prev));
    }, 1800);
  }, []);

  const handleReset = useCallback(() => {
    setBoard(generateRandomZipBoard(5));
    setPath([]);
    setIsDragging(false);
    setSolved(false);
    setUndoCount(0);
    setNotice(null);
    resetTimer();
  }, [resetTimer]);

  const tryStepToCell = useCallback(
    (cellIdx: number, fromDrag = false) => {
      if (solved) return;

      setPath((prev) => {
        if (prev.length === 0) {
          if (board.checkpoints[cellIdx] === 1) {
            startTimer();
            return [cellIdx];
          }
          if (!fromDrag) showNotice('Start at node 1');
          return prev;
        }

        const head = prev[prev.length - 1];
        if (cellIdx === head) return prev;

        const existingIdx = prev.indexOf(cellIdx);
        if (existingIdx !== -1) {
          if (fromDrag && existingIdx !== prev.length - 2) return prev;
          setUndoCount((u) => u + 1);
          return prev.slice(0, existingIdx + 1);
        }

        if (!isZipAdjacent(head, cellIdx, board.size)) return prev;

        const cp = board.checkpoints[cellIdx];
        const expected = getNextExpectedCheckpoint(prev, board.checkpoints);
        if (cp !== undefined && cp !== expected) {
          showNotice(`Visit node ${expected} next`);
          return prev;
        }

        if (cp === board.maxCheckpoint && prev.length < totalCells - 1) {
          showNotice('Fill all cells before final node');
          return prev;
        }

        const nextPath = [...prev, cellIdx];
        if (nextPath.length === totalCells && cp === board.maxCheckpoint) {
          stopTimer();
          setSolved(true);
          setIsDragging(false);
        }

        return nextPath;
      });
    },
    [board, showNotice, solved, startTimer, stopTimer, totalCells]
  );

  function handlePointerDownCell(cellIdx: number, e: React.PointerEvent) {
    e.preventDefault();
    setIsDragging(true);
    tryStepToCell(cellIdx, false);
  }

  function handlePointerMoveGrid(e: React.PointerEvent) {
    if (!isDragging || solved) return;
    const el = document.elementFromPoint(e.clientX, e.clientY);
    const cellEl = el?.closest<HTMLElement>('[data-zip-cell]');
    if (!cellEl) return;
    const idx = Number(cellEl.dataset.zipCell);
    if (!Number.isNaN(idx)) tryStepToCell(idx, true);
  }

  const polylinePoints = useMemo(() => {
    const step = 100 / board.size;
    return path
      .map((cell) => {
        const r = Math.floor(cell / board.size);
        const c = cell % board.size;
        return `${(c + 0.5) * step},${(r + 0.5) * step}`;
      })
      .join(' ');
  }, [board.size, path]);

  return (
    <GameCardShell
      badge="01"
      title="ZIP"
      subtitle={
        notice
          ? notice
          : `Connect 1 → ${board.maxCheckpoint} in order, filling all ${totalCells} cells.`
      }
      elapsedMs={elapsedMs}
      isRunning={isRunning}
      progressText={`${path.length}/${totalCells} CELLS`}
      solved={solved}
      parSeconds={28}
      mistakes={Math.floor(undoCount / 3)}
      onReset={handleReset}
      extraControl={
        <button
          type="button"
          onClick={() => {
            if (!solved && path.length > 0) {
              setUndoCount((u) => u + 1);
              setPath((p) => p.slice(0, -1));
            }
          }}
          disabled={path.length === 0 || solved}
          title="Undo step"
          aria-label="Undo step"
          className="flex h-6 w-6 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[#B8FF00] hover:text-[var(--text-primary)] disabled:opacity-35"
        >
          <Undo2 className="h-3 w-3" />
        </button>
      }
      footer={
        <p className="font-mono text-[10px] text-[var(--text-muted)]">
          TIP: Drag or click adjacent cells. Click any earlier cell to rewind.
        </p>
      }
    >
      <div
        onPointerMove={handlePointerMoveGrid}
        className="relative aspect-square w-full touch-none select-none border border-[var(--border-strong)] bg-[var(--bg-card-inner)]"
      >
        {path.length > 1 && (
          <svg
            viewBox="0 0 100 100"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            preserveAspectRatio="none"
          >
            <polyline
              points={polylinePoints}
              fill="none"
              stroke="#B8FF00"
              strokeWidth="6.5"
              strokeLinecap="round"
              strokeLinejoin="round"
              opacity="0.92"
            />
          </svg>
        )}

        <div className="relative z-20 grid h-full w-full grid-cols-5 grid-rows-5">
          {Array.from({ length: totalCells }, (_, idx) => {
            const cp = board.checkpoints[idx];
            const pathIdx = path.indexOf(idx);
            const isVisited = pathIdx !== -1;
            const isHead = pathIdx === path.length - 1 && path.length > 0;

            return (
              <button
                key={idx}
                type="button"
                data-zip-cell={idx}
                onPointerDown={(e) => handlePointerDownCell(idx, e)}
                className={`relative flex items-center justify-center border border-[var(--border-subtle)] transition-colors focus:outline-none ${
                  isVisited ? 'bg-[#B8FF00]/15' : 'hover:bg-[var(--bg-pill)]'
                }`}
              >
                {cp !== undefined ? (
                  <span
                    className={`flex h-7 w-7 items-center justify-center rounded-full font-mono text-xs font-bold transition-transform sm:h-8 sm:w-8 ${
                      isVisited
                        ? 'scale-105 bg-[#B8FF00] text-black ring-2 ring-black/40'
                        : cp === 1
                        ? 'border-2 border-[#B8FF00] bg-black text-[#B8FF00]'
                        : 'border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)]'
                    } ${isHead ? 'shadow-[0_0_12px_#B8FF00]' : ''}`}
                  >
                    {cp}
                  </span>
                ) : isHead ? (
                  <span className="h-3.5 w-3.5 rounded-full bg-[#B8FF00] shadow-[0_0_10px_#B8FF00] ring-2 ring-black/40" />
                ) : null}
              </button>
            );
          })}
        </div>
      </div>
    </GameCardShell>
  );
}
