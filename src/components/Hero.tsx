import { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { HERO_METRICS, PROFILE_INFO } from '../data/portfolio';

export function Hero() {
  const [activeMetric, setActiveMetric] = useState(0);
  const currentMetric = HERO_METRICS[activeMetric];

  return (
    <section
      id="home"
      className="relative overflow-hidden border-b border-white/10 bg-black pt-8 pb-10 sm:pt-12 sm:pb-14 lg:pt-14 lg:pb-16"
    >
      {/* Subtle radial neon ambient glow */}
      <div
        className="pointer-events-none absolute top-0 right-[12%] h-[420px] w-[420px] rounded-full bg-[#B8FF00]/12 blur-[130px]"
        aria-hidden="true"
      />

      <div className="mx-auto grid max-w-[1380px] grid-cols-1 items-center gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Typography & CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55 }}
          className="relative z-10 lg:col-span-6"
        >
          <div className="mb-4 inline-flex items-center gap-2.5 border border-white/15 bg-white/[0.03] px-3 py-1.5">
            <span className="h-1.5 w-1.5 rounded-full bg-[#B8FF00]" />
            <span className="font-mono text-[10px] tracking-[0.2em] text-zinc-300 uppercase sm:text-[11px]">
              SENIOR FRONTEND DEVELOPER • {PROFILE_INFO.location}
            </span>
          </div>

          <h1 className="font-display text-[clamp(3.6rem,11vw,7.5rem)] leading-[0.88] tracking-tight text-white uppercase">
            FUTURE
            <br />
            IS <span className="text-[#B8FF00]">CODED.</span>
          </h1>

          <p className="mt-5 max-w-md text-sm leading-relaxed text-zinc-400 sm:text-[15px]">
            {PROFILE_INFO.tagline}
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-5">
            <a
              href="#projects"
              className="group inline-flex items-center gap-3 rounded-full bg-[#B8FF00] px-6 py-3 font-mono text-xs font-semibold tracking-[0.14em] text-black uppercase transition-all hover:bg-[#ccff33] hover:shadow-[0_0_24px_rgba(184,255,0,0.4)]"
            >
              <span>VIEW PROJECTS</span>
              <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>

            <a
              href={PROFILE_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-zinc-300 uppercase transition-colors hover:text-[#B8FF00]"
            >
              <span>DOWNLOAD CV</span>
              <span className="h-2 w-2 rounded-full bg-[#B8FF00]" />
            </a>
          </div>
        </motion.div>

        {/* Right Portrait + Ghost Text + HUD Spec Box */}
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.65, delay: 0.1 }}
          className="relative flex min-h-[380px] items-end justify-center sm:min-h-[460px] lg:col-span-6 lg:min-h-[520px]"
        >
          {/* Ghost vertical watermark behind portrait */}
          <div
            className="pointer-events-none absolute top-4 right-2 select-none font-display text-[7.5rem] leading-none tracking-tight text-outline-ghost uppercase sm:text-[10rem] lg:right-8"
            aria-hidden="true"
          >
            AP
          </div>

          {/* Portrait container with neon-lime grading & dark vignette fade */}
          <div className="relative z-10 w-full max-w-[440px] overflow-hidden rounded-sm border border-white/10 bg-[#080808]">
            <img
              src={PROFILE_INFO.profileImage}
              alt={PROFILE_INFO.name}
              className="portrait-neon-grade aspect-[4/4.3] w-full object-cover object-top"
            />
            {/* Seamless black edge fades matching editorial reference */}
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black via-black/20 to-transparent"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/50 via-transparent to-black/60"
              aria-hidden="true"
            />

            {/* Bottom-left quick identity inside frame */}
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
          <div className="absolute right-0 bottom-5 z-20 hidden w-[210px] border border-white/15 bg-black/90 p-4 backdrop-blur-md sm:block">
            <div className="flex items-center justify-between">
              <span className="font-display text-lg tracking-wide text-white">
                {currentMetric.tag}
              </span>
              <span className="h-2 w-2 rounded-full bg-[#B8FF00]" />
            </div>
            <p className="mt-1 font-mono text-[11px] font-semibold text-[#B8FF00]">
              {currentMetric.title}
            </p>
            <p className="mt-1.5 text-[11px] leading-snug text-zinc-400">
              {currentMetric.desc}
            </p>

            {/* 01 -- 04 interactive selector */}
            <div className="mt-4 flex items-center justify-between gap-2 border-t border-white/10 pt-3">
              <div className="flex items-center gap-1.5">
                {HERO_METRICS.map((m, idx) => (
                  <button
                    key={m.code}
                    type="button"
                    onClick={() => setActiveMetric(idx)}
                    className={`font-mono text-[10px] transition-colors ${
                      idx === activeMetric
                        ? 'font-bold text-[#B8FF00]'
                        : 'text-zinc-600 hover:text-zinc-300'
                    }`}
                  >
                    {m.code}
                  </button>
                ))}
              </div>
              <div className="h-px flex-1 bg-white/15" />
              <span className="font-mono text-[10px] text-zinc-500">04</span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
