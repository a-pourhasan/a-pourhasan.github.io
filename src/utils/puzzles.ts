export interface ZipBoard {
  size: number;
  checkpoints: Record<number, number>;
  maxCheckpoint: number;
}

export type TangoSymbol = 0 | 1; // 0 = Sun, 1 = Moon
export type TangoCell = TangoSymbol | null;
export type TangoClueType = '=' | 'x';

export interface TangoClue {
  a: number;
  b: number;
  type: TangoClueType;
}

export interface TangoBoard {
  size: number;
  fixed: Record<number, TangoSymbol>;
  clues: TangoClue[];
}

export interface SudokuBoard {
  size: number;
  fixed: Record<number, number>;
}

export function formatGameTime(ms: number): string {
  const totalTenths = Math.floor(ms / 100);
  const tenths = totalTenths % 10;
  const totalSeconds = Math.floor(totalTenths / 10);
  const mins = Math.floor(totalSeconds / 60);
  const secs = totalSeconds % 60;
  return `${String(mins).padStart(2, '0')}:${String(secs).padStart(2, '0')}.${tenths}`;
}

export function calculateGameIQ(
  elapsedMs: number,
  difficultyParSeconds: number,
  mistakes = 0
): { iq: number; rank: string } {
  const seconds = elapsedMs / 1000;
  const delta = seconds - difficultyParSeconds;
  const raw = Math.round(138 - delta * 0.45 - mistakes * 1.5);
  const iq = Math.max(102, Math.min(149, raw));
  const rank =
    iq >= 135 ? 'NEURAL ARCHITECT' : iq >= 122 ? 'SYSTEM STRATEGIST' : 'LOGIC SOLVER';
  return { iq, rank };
}

function shuffle<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/* ===========================
   1. RANDOM ZIP GENERATOR (5x5)
   =========================== */

function getNeighbors(idx: number, size: number): number[] {
  const r = Math.floor(idx / size);
  const c = idx % size;
  const res: number[] = [];
  if (r > 0) res.push((r - 1) * size + c);
  if (r < size - 1) res.push((r + 1) * size + c);
  if (c > 0) res.push(r * size + (c - 1));
  if (c < size - 1) res.push(r * size + (c + 1));
  return res;
}

function buildRandomHamiltonianPath(size: number): number[] | null {
  const total = size * size;
  const start = Math.floor(Math.random() * total);
  const visited = new Uint8Array(total);
  const path: number[] = [start];
  visited[start] = 1;
  let steps = 0;

  function dfs(curr: number): boolean {
    if (path.length === total) return true;
    if (++steps > 8000) return false;

    const unvisited = getNeighbors(curr, size).filter((n) => !visited[n]);
    if (unvisited.length === 0) return false;

    // Warnsdorff's rule with randomized tie-breaking
    const scored = shuffle(unvisited).map((n) => ({
      n,
      deg: getNeighbors(n, size).filter((nn) => !visited[nn]).length,
    }));
    scored.sort((a, b) => a.deg - b.deg);

    for (const { n } of scored) {
      visited[n] = 1;
      path.push(n);
      if (dfs(n)) return true;
      path.pop();
      visited[n] = 0;
    }
    return false;
  }

  return dfs(start) ? path : null;
}

export function generateRandomZipBoard(size = 5): ZipBoard {
  let path: number[] | null = null;
  for (let attempt = 0; attempt < 30; attempt++) {
    path = buildRandomHamiltonianPath(size);
    if (path) break;
  }

  // Deterministic fallback guaranteed valid
  if (!path) {
    path = [0, 1, 2, 7, 6, 5, 10, 15, 20, 21, 16, 11, 12, 13, 8, 3, 4, 9, 14, 19, 24, 23, 22, 17, 18];
  }

  const total = size * size;
  const numIntermediate = 4 + Math.floor(Math.random() * 2); // 6 or 7 total nodes
  const checkpoints: Record<number, number> = { [path[0]]: 1 };

  let cp = 2;
  const step = Math.floor((total - 2) / (numIntermediate + 1));
  for (let k = 1; k <= numIntermediate; k++) {
    const baseIdx = k * step;
    const jitter = Math.floor(Math.random() * 3) - 1;
    const clamped = Math.max(2, Math.min(total - 2, baseIdx + jitter));
    if (checkpoints[path[clamped]] === undefined) {
      checkpoints[path[clamped]] = cp++;
    }
  }
  checkpoints[path[total - 1]] = cp;

  return {
    size,
    checkpoints,
    maxCheckpoint: cp,
  };
}

export function isZipAdjacent(a: number, b: number, size: number): boolean {
  const r1 = Math.floor(a / size);
  const c1 = a % size;
  const r2 = Math.floor(b / size);
  const c2 = b % size;
  return Math.abs(r1 - r2) + Math.abs(c1 - c2) === 1;
}

/* ===========================
   2. RANDOM TANGO GENERATOR (6x6)
   =========================== */

const VALID_TANGO_ROWS: TangoSymbol[][] = (() => {
  const rows: TangoSymbol[][] = [];
  for (let mask = 0; mask < 64; mask++) {
    const row: TangoSymbol[] = [];
    let ones = 0;
    let valid = true;
    for (let c = 0; c < 6; c++) {
      const bit = ((mask >> c) & 1) as TangoSymbol;
      row.push(bit);
      ones += bit;
      if (c >= 2 && row[c] === row[c - 1] && row[c - 1] === row[c - 2]) {
        valid = false;
      }
    }
    if (valid && ones === 3) rows.push(row);
  }
  return rows;
})();

function generateTangoSolution(): TangoSymbol[] {
  const grid: TangoSymbol[][] = [];

  function canPlaceRow(rowIdx: number, candidate: TangoSymbol[]): boolean {
    for (let c = 0; c < 6; c++) {
      let ones = candidate[c];
      let zeros = 1 - candidate[c];
      for (let r = 0; r < rowIdx; r++) {
        if (grid[r][c] === 1) ones++;
        else zeros++;
      }
      if (ones > 3 || zeros > 3) return false;
      if (rowIdx >= 2 && grid[rowIdx - 1][c] === candidate[c] && grid[rowIdx - 2][c] === candidate[c]) {
        return false;
      }
    }
    return true;
  }

  function backtrack(rowIdx: number): boolean {
    if (rowIdx === 6) return true;
    for (const candidate of shuffle(VALID_TANGO_ROWS)) {
      if (canPlaceRow(rowIdx, candidate)) {
        grid.push(candidate);
        if (backtrack(rowIdx + 1)) return true;
        grid.pop();
      }
    }
    return false;
  }

  backtrack(0);
  return grid.flat();
}

export function generateRandomTangoBoard(): TangoBoard {
  const solution = generateTangoSolution();
  const size = 6;
  const fixed: Record<number, TangoSymbol> = {};

  // Pick 9-10 evenly distributed fixed cells
  const indices = shuffle(Array.from({ length: 36 }, (_, i) => i));
  for (let i = 0; i < 10; i++) {
    fixed[indices[i]] = solution[indices[i]];
  }

  // Pick 8-9 adjacent edge clues (= or x) avoiding pairs where both are already fixed
  const allEdges: { a: number; b: number }[] = [];
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      const idx = r * size + c;
      if (c < size - 1) allEdges.push({ a: idx, b: idx + 1 });
      if (r < size - 1) allEdges.push({ a: idx, b: idx + size });
    }
  }

  const clues: TangoClue[] = [];
  for (const edge of shuffle(allEdges)) {
    if (clues.length >= 9) break;
    if (fixed[edge.a] !== undefined && fixed[edge.b] !== undefined) continue;
    clues.push({
      a: edge.a,
      b: edge.b,
      type: solution[edge.a] === solution[edge.b] ? '=' : 'x',
    });
  }

  return { size, fixed, clues };
}

export function validateTangoBoard(
  cells: TangoCell[],
  board: TangoBoard
): { solved: boolean; errors: Set<number> } {
  const errors = new Set<number>();
  const size = board.size;

  // Check 3-in-a-row & count <= 3 in rows and cols
  for (let r = 0; r < size; r++) {
    let sun = 0;
    let moon = 0;
    for (let c = 0; c < size; c++) {
      const idx = r * size + c;
      const v = cells[idx];
      if (v === 0) sun++;
      if (v === 1) moon++;
      if (
        c >= 2 &&
        v !== null &&
        v === cells[idx - 1] &&
        v === cells[idx - 2]
      ) {
        errors.add(idx);
        errors.add(idx - 1);
        errors.add(idx - 2);
      }
    }
    if (sun > 3 || moon > 3) {
      for (let c = 0; c < size; c++) errors.add(r * size + c);
    }
  }

  for (let c = 0; c < size; c++) {
    let sun = 0;
    let moon = 0;
    for (let r = 0; r < size; r++) {
      const idx = r * size + c;
      const v = cells[idx];
      if (v === 0) sun++;
      if (v === 1) moon++;
      if (
        r >= 2 &&
        v !== null &&
        v === cells[(r - 1) * size + c] &&
        v === cells[(r - 2) * size + c]
      ) {
        errors.add(idx);
        errors.add((r - 1) * size + c);
        errors.add((r - 2) * size + c);
      }
    }
    if (sun > 3 || moon > 3) {
      for (let r = 0; r < size; r++) errors.add(r * size + c);
    }
  }

  // Check = and x clues
  for (const clue of board.clues) {
    const va = cells[clue.a];
    const vb = cells[clue.b];
    if (va !== null && vb !== null) {
      const match = clue.type === '=' ? va === vb : va !== vb;
      if (!match) {
        errors.add(clue.a);
        errors.add(clue.b);
      }
    }
  }

  const allFilled = cells.every((c) => c !== null);
  return { solved: allFilled && errors.size === 0, errors };
}

/* ===========================
   3. RANDOM MINI SUDOKU (6x6, 2x3 boxes)
   =========================== */

const BASE_SUDOKU_6X6 = [
  [1, 2, 3, 4, 5, 6],
  [4, 5, 6, 1, 2, 3],
  [2, 3, 1, 5, 6, 4],
  [5, 6, 4, 2, 3, 1],
  [3, 1, 2, 6, 4, 5],
  [6, 4, 5, 3, 1, 2],
];

export function generateRandomSudokuBoard(): SudokuBoard {
  const digits = shuffle([1, 2, 3, 4, 5, 6]);
  const digitMap = (n: number) => digits[n - 1];

  // Permute 3 row bands of 2 rows each, and swap rows within each band
  const bands = shuffle([0, 1, 2]);
  const rowOrder: number[] = [];
  for (const b of bands) {
    const pair = shuffle([b * 2, b * 2 + 1]);
    rowOrder.push(...pair);
  }

  // Permute 2 col stacks of 3 cols each, and permute cols within each stack
  const stacks = shuffle([0, 1]);
  const colOrder: number[] = [];
  for (const s of stacks) {
    const trio = shuffle([s * 3, s * 3 + 1, s * 3 + 2]);
    colOrder.push(...trio);
  }

  const solution: number[] = [];
  for (const r of rowOrder) {
    for (const c of colOrder) {
      solution.push(digitMap(BASE_SUDOKU_6X6[r][c]));
    }
  }

  // Reveal 15 balanced clues across the 36 cells
  const fixed: Record<number, number> = {};
  const indices = shuffle(Array.from({ length: 36 }, (_, i) => i));
  for (let i = 0; i < 15; i++) {
    fixed[indices[i]] = solution[indices[i]];
  }

  return { size: 6, fixed };
}

export function validateSudokuBoard(
  cells: (number | null)[],
  size = 6
): { solved: boolean; errors: Set<number> } {
  const errors = new Set<number>();

  // Rows
  for (let r = 0; r < size; r++) {
    const seen = new Map<number, number[]>();
    for (let c = 0; c < size; c++) {
      const idx = r * size + c;
      const v = cells[idx];
      if (!v) continue;
      seen.set(v, [...(seen.get(v) ?? []), idx]);
    }
    for (const list of seen.values()) {
      if (list.length > 1) list.forEach((i) => errors.add(i));
    }
  }

  // Cols
  for (let c = 0; c < size; c++) {
    const seen = new Map<number, number[]>();
    for (let r = 0; r < size; r++) {
      const idx = r * size + c;
      const v = cells[idx];
      if (!v) continue;
      seen.set(v, [...(seen.get(v) ?? []), idx]);
    }
    for (const list of seen.values()) {
      if (list.length > 1) list.forEach((i) => errors.add(i));
    }
  }

  // 2x3 boxes (box rows 2, box cols 3)
  for (let br = 0; br < 3; br++) {
    for (let bc = 0; bc < 2; bc++) {
      const seen = new Map<number, number[]>();
      for (let dr = 0; dr < 2; dr++) {
        for (let dc = 0; dc < 3; dc++) {
          const idx = (br * 2 + dr) * size + (bc * 3 + dc);
          const v = cells[idx];
          if (!v) continue;
          seen.set(v, [...(seen.get(v) ?? []), idx]);
        }
      }
      for (const list of seen.values()) {
        if (list.length > 1) list.forEach((i) => errors.add(i));
      }
    }
  }

  const allFilled = cells.every((c) => c !== null && c >= 1 && c <= size);
  return { solved: allFilled && errors.size === 0, errors };
}
