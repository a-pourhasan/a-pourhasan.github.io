import { ArrowUpRight, Code2, Cpu, Layers, Zap } from 'lucide-react';
import { CORE_STACK_TILES, PROFILE_INFO } from '../data/portfolio';

const TILE_ICONS = [Layers, Code2, Zap, Cpu];

export function AboutBanner() {
  return (
    <section id="about" className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-14 transition-colors duration-300 sm:py-20">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div
          className="grid grid-cols-1 overflow-hidden border border-[var(--border-strong)] bg-[var(--bg-surface)] lg:grid-cols-12"
        >
          {/* Left Vivid Neon Lime Panel */}
          <div className="relative flex min-h-[300px] flex-col justify-between overflow-hidden bg-[#B8FF00] p-6 text-black sm:p-8 lg:col-span-5">
            <div className="flex items-start justify-between">
              <span className="font-mono text-2xl font-light leading-none">+</span>
              <svg
                viewBox="0 0 80 80"
                className="h-14 w-14 text-black/80"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.2"
                aria-hidden="true"
              >
                <circle cx="40" cy="40" r="30" />
                <ellipse cx="40" cy="40" rx="14" ry="30" />
                <line x1="10" y1="40" x2="70" y2="40" />
                <path d="M15 26C25 30 55 30 65 26" />
                <path d="M15 54C25 50 55 50 65 54" />
              </svg>
            </div>

            <div className="my-6 flex items-center justify-center">
              <div data-reveal="image" className="relative flex h-44 w-44 items-center justify-center rounded-full border-2 border-black/20 bg-black p-2 shadow-2xl sm:h-48 sm:w-48">
                <img
                  src={PROFILE_INFO.profileImage}
                  alt={PROFILE_INFO.name}
                  className="h-full w-full rounded-full object-cover object-top grayscale contrast-125"
                />
                <span className="absolute -right-2 -bottom-1 border border-black bg-[#B8FF00] px-2.5 py-0.5 font-mono text-[10px] font-bold tracking-[0.16em] text-black uppercase">
                  7+ YRS
                </span>
              </div>
            </div>

            <div className="flex items-end justify-between gap-4">
              <div>
                <p className="font-mono text-[9px] font-bold tracking-[0.18em] uppercase">
                  ENGINEERED FOR PERFORMANCE
                </p>
                <div className="barcode-lines mt-1.5 h-3.5 w-28 opacity-85" aria-hidden="true" />
              </div>
              <span className="font-mono text-[10px] font-semibold tracking-wider">
                {PROFILE_INFO.coordinates}
              </span>
            </div>
          </div>

          {/* Right Info + Spec Tiles */}
          <div className="relative flex flex-col justify-between bg-[var(--bg-surface)] p-6 sm:p-10 lg:col-span-7">
            <svg
              viewBox="0 0 120 120"
              className="pointer-events-none absolute top-6 right-6 hidden h-28 w-28 text-[var(--text-primary)] opacity-[0.06] sm:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="1"
              aria-hidden="true"
            >
              <circle cx="60" cy="60" r="46" />
              <ellipse cx="60" cy="60" rx="22" ry="46" />
              <ellipse cx="60" cy="60" rx="46" ry="18" />
            </svg>

            <div>
              <div className="flex items-center gap-3">
                <span className="bg-[#B8FF00] px-2.5 py-1 font-mono text-[10px] font-bold tracking-[0.16em] text-black uppercase">
                  ABOUT ME
                </span>
                <span className="font-mono text-[11px] tracking-[0.16em] text-[var(--text-muted)] uppercase">
                  {PROFILE_INFO.location}
                </span>
              </div>

              <h2 className="mt-4 font-display text-4xl leading-[0.92] text-[var(--text-primary)] uppercase sm:text-5xl lg:text-6xl">
                <span data-reveal="word">BUILT</span>{' '}<span data-reveal="word" data-delay="40">FOR</span>
                <br />
                <span data-reveal="word" data-delay="85" className="inline-block bg-[#B8FF00] px-2 text-black">
                  HIGH-SCALE
                </span>{' '}
                <span data-reveal="word" data-delay="125">SYSTEMS.</span>
              </h2>

              <p data-reveal="rise" data-delay="90" className="mt-4 max-w-xl text-sm leading-relaxed text-[var(--text-secondary)]">
                Senior Frontend Developer with 7+ years building enterprise banking
                applications and BI dashboards. Grounded in AngularJS and Angular,
                now focused on React.js, Next.js, TypeScript, Redux, and Zustand —
                combining solid frontend architecture with an AI-augmented workflow
                using Claude Code, Cursor, and Codex.
              </p>

              <div className="mt-6 flex flex-wrap items-center gap-4">
                <a
                  data-pointer="magnet"
                  href={PROFILE_INFO.cvUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="group inline-flex items-center gap-3 rounded-full bg-[#B8FF00] px-6 py-2.5 font-mono text-xs font-semibold tracking-[0.14em] text-black uppercase transition-all hover:bg-[#ccff33]"
                >
                  <span>DOWNLOAD CV</span>
                  <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>

                <a
                  href="#contact"
                  className="inline-flex items-center gap-2 rounded-full border border-[var(--border-subtle)] px-5 py-2.5 font-mono text-xs tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
                >
                  ORDER A PROJECT
                </a>
              </div>
            </div>

            {/* Bottom 4 Spec Tiles */}
            <div className="mt-8 grid grid-cols-2 gap-3 border-t border-[var(--border-subtle)] pt-6 sm:grid-cols-4">
              {CORE_STACK_TILES.map((tile, idx) => {
                const Icon = TILE_ICONS[idx % TILE_ICONS.length];
                return (
                  <div
                    key={tile.code}
                    className="group border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-3.5 transition-colors hover:border-[#B8FF00]"
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-[10px] text-[var(--text-muted)]">{tile.code}</span>
                      <span className="flex h-6 w-6 items-center justify-center rounded bg-[#B8FF00] text-black">
                        <Icon className="h-3.5 w-3.5" />
                      </span>
                    </div>
                    <p className="mt-3 font-mono text-[11px] font-semibold tracking-wider text-[var(--text-primary)]">
                      {tile.label}
                    </p>
                    <p className="mt-0.5 font-mono text-[10px] text-[var(--text-muted)]">
                      {tile.detail}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
