import { motionSettings } from '../motion/config';
import { useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { HERO_METRICS, PROFILE_INFO } from '../data/portfolio';
import { CodingBackdrop } from './CodingBackdrop';

export function Hero() {
  const [activeMetric, setActiveMetric] = useState(0);
  const timing = motionSettings.hero;
  const currentMetric = HERO_METRICS[activeMetric];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-[var(--border-subtle)] bg-[var(--bg-page)] pt-8 pb-10 transition-colors duration-300 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      {/* Subtle radial neon ambient glow */}
      <div
        className="pointer-events-none absolute top-0 right-[12%] h-[420px] w-[420px] rounded-full bg-[#B8FF00]/15 blur-[130px]"
        aria-hidden="true"
      />

      {new URLSearchParams(window.location.search).get('backdrop') !== 'off' && <CodingBackdrop />}

      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Typography & CTAs */}
        <div
          className="relative z-10 lg:col-span-6"
        >
          <div data-reveal="rise" className="mb-4 inline-flex items-center gap-2.5 border border-[var(--border-subtle)] bg-[var(--bg-pill)] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF00] ring-1 ring-black/20" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-[var(--text-secondary)] uppercase sm:text-[11px]">
              SENIOR FRONTEND DEVELOPER • {PROFILE_INFO.location}
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.6rem,11vw,7.5rem)] leading-[0.88] tracking-tight text-[var(--text-primary)] uppercase">
            <span data-reveal="word" data-delay={timing.firstWord}>FUTURE</span>
            <br />
            <span data-reveal="word" data-delay={timing.firstWord + timing.wordStagger}>IS</span>{' '}
            <span data-reveal="word" data-delay={timing.firstWord + 2 * timing.wordStagger} className="inline-block bg-[#B8FF00] px-2.5 text-black">
              CODED.
            </span>
          </h1>

          <p data-reveal="rise" data-delay={timing.summary} className="mt-5 max-w-md text-sm leading-relaxed text-[var(--text-secondary)] sm:text-[15px]">
            {PROFILE_INFO.tagline}
          </p>

          <div data-reveal="rise" data-delay={timing.actions} className="mt-7 flex flex-wrap items-center gap-4 sm:gap-5">
            <a
              data-pointer="magnet"
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[#B8FF00] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-black uppercase transition-all hover:bg-[#ccff33] hover:shadow-[0_0_24px_rgba(184,255,0,0.4)]"
            >
              <span>VIEW PROJECTS</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              data-pointer="magnet"
              href="#contact"
              className="inline-flex items-center gap-2 rounded-full border border-[var(--border-strong)] px-5 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
            >
              <span>ORDER A PROJECT</span>
            </a>

            <a
              href={PROFILE_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[var(--text-secondary)] uppercase transition-colors hover:text-[var(--accent-text)]"
            >
              <span>DOWNLOAD CV</span>
              <span className="h-2 w-2 rounded-full bg-[#B8FF00] ring-1 ring-black/20" />
            </a>
          </div>
        </div>

        {/* Right Portrait + Ghost Text + HUD Spec Box */}
        <div
          data-reveal="image" data-delay={timing.portrait}
          className="relative flex min-h-[380px] items-end justify-center sm:min-h-[460px] lg:col-span-6 lg:min-h-[520px]"
        >
          {/* Ghost watermark behind portrait */}
          <div
            className="pointer-events-none absolute top-4 right-2 select-none font-display text-[7.5rem] leading-none tracking-tight text-outline-ghost uppercase sm:text-[10rem] lg:right-8"
            aria-hidden="true"
          >
            AP
          </div>

          {/* Portrait container kept dark-editorial for neon contrast in both themes */}
          <div className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-sm border border-[var(--border-strong)] bg-[#080808] shadow-xl">
            <img
              src={PROFILE_INFO.profileImage}
              alt={PROFILE_INFO.name}
              className="portrait-neon-grade aspect-[4/4.3] w-full object-cover object-top"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/60"
              aria-hidden="true"
            />

            <div className="absolute bottom-4 left-4 z-20">
              <p className="font-mono text-[10px] tracking-[0.2em] text-[#B8FF00] uppercase">
                REACT • NEXT.JS • TS
              </p>
              <p className="font-display text-xl tracking-wide text-white uppercase">
                {PROFILE_INFO.name}
              </p>
            </div>
          </div>

          {/* Right floating HUD spec widget (01 -- 04) */}
          <div className="absolute right-0 bottom-5 z-20 hidden w-[215px] border border-[var(--border-strong)] bg-[var(--bg-surface)]/95 p-4 shadow-lg backdrop-blur-md sm:block">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg tracking-wide text-[var(--text-primary)]">
                {currentMetric.tag}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#B8FF00] ring-1 ring-black/20" />
            </div>
            <p className="mt-1 font-mono text-[11px] font-semibold text-[var(--accent-text)]">
              {currentMetric.title}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-[var(--text-secondary)]">
              {currentMetric.desc}
            </p>

            {/* 01 -- 04 interactive selector */}
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-[var(--border-subtle)] pt-3">
              <div className="flex items-center gap-1.5">
                {HERO_METRICS.map((m, idx) => (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => setActiveMetric(idx)}
                    className={`font-mono text-[10px] transition-colors ${
                      idx === activeMetric
                        ? 'font-bold text-[var(--accent-text)]'
                        : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                    }`}
                  >
                    {m.code}
                  </button>
                ))}
              </div>
              <div className="h-px flex-1 bg-[var(--border-subtle)]" />
              <span className="font-mono text-[10px] text-[var(--text-muted)]">04</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
