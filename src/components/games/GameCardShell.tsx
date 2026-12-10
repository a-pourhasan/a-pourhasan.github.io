import type { ReactNode } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { Brain, RotateCcw, Sparkles, Timer, Trophy } from 'lucide-react';
import { calculateGameIQ, formatGameTime } from '../../utils/puzzles';

interface GameCardShellProps {
  badge: string;
  title: string;
  subtitle: string;
  elapsedMs: number;
  isRunning: boolean;
  progressText: string;
  solved: boolean;
  parSeconds: number;
  mistakes?: number;
  onReset: () => void;
  extraControl?: ReactNode;
  children: ReactNode;
  footer?: ReactNode;
}

export function GameCardShell({
  badge,
  title,
  subtitle,
  elapsedMs,
  isRunning,
  progressText,
  solved,
  parSeconds,
  mistakes = 0,
  onReset,
  extraControl,
  children,
  footer,
}: GameCardShellProps) {
  const reducedMotion = useReducedMotion();
  const { iq, rank } = calculateGameIQ(elapsedMs, parSeconds, mistakes);

  return (
    <div className="flex flex-col justify-between border border-[var(--border-strong)] bg-[var(--bg-surface)] transition-colors duration-300">
      <div>
        {/* Card Header */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-3">
          <div className="flex items-center gap-2.5">
            <span className="bg-[#B8FF00] px-2 py-0.5 font-mono text-[10px] font-bold tracking-wider text-black uppercase">
              {badge}
            </span>
            <h3 className="font-display text-xl tracking-wide text-[var(--text-primary)] uppercase">
              {title}
            </h3>
          </div>

          <button
            type="button"
            onClick={onReset}
            title="Generate new random puzzle"
            className="inline-flex items-center gap-1.5 border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1 font-mono text-[10px] tracking-wider text-[var(--text-secondary)] uppercase transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
          >
            <RotateCcw className="h-3 w-3" />
            <span>NEW / RESET</span>
          </button>
        </div>

        {/* Live Timer & Status Strip right above the board */}
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] px-4 py-2.5">
          <div className="flex items-center gap-2">
            <Timer
              className={`h-3.5 w-3.5 ${
                isRunning ? 'text-[#B8FF00]' : 'text-[var(--text-muted)]'
              }`}
            />
            <span className="font-mono text-xs font-bold tabular-nums text-[var(--text-primary)]">
              {formatGameTime(elapsedMs)}
            </span>
          </div>

          <span className="font-mono text-[10px] tracking-wider text-[var(--text-muted)] uppercase">
            {progressText}
          </span>

          {extraControl ? extraControl : <span className="w-4" />}
        </div>

        {/* Subtitle / Hint */}
        <div className="px-4 pt-3">
          <p className="font-mono text-[10px] leading-snug text-[var(--text-muted)]">
            {subtitle}
          </p>
        </div>

        {/* Interactive Board + Win Overlay */}
        <div className="relative p-4">
          {children}

          <AnimatePresence>
            {solved && (
              <motion.div
                initial={reducedMotion ? false : { opacity: 0, scale: 0.96 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: reducedMotion ? 1 : 0 }}
                className="absolute inset-4 z-30 flex flex-col items-center justify-center border border-[#B8FF00]/50 bg-black/92 p-5 text-center backdrop-blur-sm"
              >
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#B8FF00] text-black shadow-[0_0_24px_rgba(184,255,0,0.5)]">
                  <Trophy className="h-5 w-5" />
                </div>

                <div className="mt-2.5 inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.18em] text-[#B8FF00] uppercase">
                  <Sparkles className="h-3 w-3" />
                  <span>CONGRATULATIONS!</span>
                </div>

                <h4 className="mt-1 font-display text-3xl tracking-wide text-white uppercase">
                  PUZZLE SOLVED
                </h4>

                <div className="mt-3 flex w-full max-w-[260px] items-center justify-between border border-[#B8FF00]/40 bg-[#B8FF00]/10 px-4 py-2.5">
                  <div className="flex items-center gap-2 text-left">
                    <Brain className="h-5 w-5 text-[#B8FF00]" />
                    <div>
                      <p className="font-mono text-[9px] tracking-widest text-zinc-400 uppercase">
                        ESTIMATED IQ
                      </p>
                      <p className="font-mono text-[10px] font-semibold text-[#B8FF00]">
                        {rank}
                      </p>
                    </div>
                  </div>
                  <span className="font-display text-4xl text-[#B8FF00]">{iq}</span>
                </div>

                <p className="mt-2 font-mono text-[11px] text-zinc-400">
                  Solved in <span className="text-white">{formatGameTime(elapsedMs)}</span>
                </p>

                <button
                  type="button"
                  onClick={onReset}
                  className="mt-4 inline-flex items-center gap-2 rounded-full bg-[#B8FF00] px-6 py-2 font-mono text-[11px] font-bold tracking-wider text-black uppercase transition-colors hover:bg-[#ccff33]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>PLAY RANDOM BOARD</span>
                </button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {footer && (
        <div className="border-t border-[var(--border-subtle)] bg-[var(--bg-card-inner)] px-4 py-3">
          {footer}
        </div>
      )}
    </div>
  );
}
