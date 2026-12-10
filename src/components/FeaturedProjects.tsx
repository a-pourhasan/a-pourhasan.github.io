import { InventoryDemo } from './InventoryDemo';
import { motionSettings } from '../motion/config';
import { useState } from 'react';
import { ArrowUpRight, Code2, Eye, Hammer } from 'lucide-react';
import { PROJECTS, type ProjectItem } from '../data/portfolio';

interface FeaturedProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

export function FeaturedProjects({ onSelectProject }: FeaturedProjectsProps) {
  const [highlightedId, setHighlightedId] = useState<string>(PROJECTS[0].id);

  return (
    <section id="projects" className="border-b border-[var(--border-subtle)] bg-[var(--bg-page)] py-16 transition-colors duration-300 sm:py-20">
      <div className="mx-auto grid max-w-[1380px] grid-cols-1 gap-10 px-4 sm:px-6 lg:grid-cols-12 lg:gap-8 lg:px-10">
        {/* Left Sticky Info Column */}
        <div className="flex flex-col justify-between lg:col-span-4">
          <div>
            <span className="font-mono text-[11px] tracking-[0.2em] text-[var(--accent-text)] uppercase">
              // SELECTED WORKS
            </span>
            <h2 className="mt-3 font-display text-5xl leading-[0.92] text-[var(--text-primary)] uppercase sm:text-6xl">
              <span data-reveal="word">FEATURED</span>
              <br />
              <span data-reveal="word" data-delay="65">PROJECTS</span>
            </h2>
            <p className="mt-4 max-w-xs text-sm leading-relaxed text-[var(--text-secondary)]">
              Responsive web platforms and dashboards built across desktop and
              mobile viewports. Inspect live deployments or compare desktop &amp;
              mobile previews side by side.
            </p>

            <button
              type="button"
              onClick={() => onSelectProject(PROJECTS[0])}
              className="mt-7 inline-flex items-center gap-2 font-mono text-xs tracking-[0.16em] text-[var(--text-primary)] uppercase transition-colors hover:text-[var(--accent-text)]"
            >
              <span>INSPECT GALLERY</span>
              <ArrowUpRight className="h-4 w-4 text-[var(--accent-text)]" />
            </button>
          </div>

          {/* 01 02 03 04 interactive index */}
          <div className="mt-10 flex items-center gap-4 border-t border-[var(--border-subtle)] pt-5">
            {PROJECTS.map((project) => {
              const active = project.id === highlightedId;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => setHighlightedId(project.id)}
                  onDoubleClick={() => {
                    if (project.image) onSelectProject(project);
                  }}
                  className={`font-mono text-xs tracking-widest transition-colors ${
                    active
                      ? 'font-bold text-[var(--accent-text)]'
                      : 'text-[var(--text-muted)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  {project.index}
                </button>
              );
            })}
          </div>
        </div>

        {/* Right 2x2 Project Visual Grid */}
        <div className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:col-span-8">
          {PROJECTS.map((project, idx) => {
            const isHighlighted = project.id === highlightedId;
            const isClickablePreview = Boolean(project.image);

            return (
              <article
                key={project.id}
                onMouseEnter={() => setHighlightedId(project.id)}
                onClick={() => {
                  if (isClickablePreview) onSelectProject(project);
                }}
                className={`group relative overflow-hidden border bg-[var(--bg-card)] transition-all duration-300 ${
                  isClickablePreview ? 'cursor-pointer' : 'cursor-default'
                } ${
                  isHighlighted
                    ? 'border-[#B8FF00] shadow-[0_8px_30px_rgba(184,255,0,0.12)]'
                    : 'border-[var(--border-subtle)] hover:border-[#B8FF00]'
                }`}
              >
                {/* Visual Stage (kept deep charcoal for sharp device frame contrast) */}
                <div data-pointer={isClickablePreview ? 'preview' : undefined} className="relative aspect-[16/10] overflow-hidden bg-[#09090b]">
                  {project.image ? (
                    <div className="hud-grid-bg relative flex h-full w-full items-center justify-start px-3.5 pt-10 pb-3 sm:px-5">
                      <div
                        className="pointer-events-none absolute -right-6 -bottom-6 h-40 w-40 rounded-full bg-[#B8FF00]/14 blur-2xl transition-opacity duration-500 group-hover:bg-[#B8FF00]/24"
                        aria-hidden="true"
                      />

                      {/* Laptop Frame */}
                      <div data-depth="back" className="relative z-10 w-[83%] transition-transform duration-500 group-hover:scale-[1.015]">
                        <div className="overflow-hidden rounded-t-md border border-white/20 bg-[#121212] shadow-[0_14px_30px_rgba(0,0,0,0.85)]">
                          <div className="flex items-center justify-between border-b border-white/10 bg-[#161616] px-2.5 py-1">
                            <div className="flex items-center gap-1">
                              <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                              <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                              <span className="h-1.5 w-1.5 rounded-full bg-zinc-600" />
                            </div>
                            <span className="h-1 w-1 rounded-full bg-zinc-500" />
                            <span className="font-mono text-[7px] tracking-widest text-zinc-400 uppercase">
                              DESKTOP
                            </span>
                          </div>
                          <div className="relative aspect-[16/9.5] overflow-hidden bg-black">
                            <img
                              src={project.image}
                              alt={`${project.title} desktop view`}
                              loading="lazy"
                              className="h-full w-full object-cover object-top"
                            />
                            {project.id === 'orbinex' && <InventoryDemo poster={project.image} />}
                          </div>
                        </div>
                        <div className="mx-auto h-1.5 w-[104%] -translate-x-[2%] rounded-b-md bg-gradient-to-b from-zinc-600 to-zinc-800 shadow-md">
                          <div className="mx-auto h-0.5 w-10 rounded-b-sm bg-zinc-900/80" />
                        </div>
                      </div>

                      {/* Overlapping Mobile Phone Frame */}
                      {project.mobileImage && (
                        <div data-depth="front" className="absolute right-3 bottom-2.5 z-20 w-[23%] min-w-[68px] max-w-[96px] transition-transform duration-500 group-hover:-translate-y-1.5 group-hover:scale-[1.04] sm:right-4">
                          <div className="overflow-hidden rounded-[12px] border-[2px] border-zinc-600 bg-black p-[2px] shadow-[0_14px_30px_rgba(0,0,0,0.95)] ring-1 ring-white/10">
                            <div className="mx-auto my-1 h-1 w-6 rounded-full bg-zinc-800" />
                            <div className="aspect-[9/18.5] overflow-hidden rounded-[8px] bg-[#080808]">
                              <img
                                src={project.mobileImage}
                                alt={`${project.title} mobile view`}
                                loading="lazy"
                                className="h-full w-full object-cover object-top"
                              />
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="hud-grid-bg relative flex h-full w-full flex-col items-center justify-center bg-[#09090b] p-6 text-center">
                      <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#B8FF00]/40 bg-[#B8FF00]/10 text-[#B8FF00]">
                        <Hammer className="h-5 w-5" />
                      </div>
                      <p className="mt-3 font-display text-3xl tracking-wider text-white uppercase">
                        {project.title}
                      </p>
                      <div className="mt-2 inline-flex items-center gap-2 border border-[#B8FF00]/30 bg-black/80 px-3 py-1">
                        <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-[#B8FF00]" />
                        <span className="font-mono text-[10px] tracking-[0.18em] text-[#B8FF00] uppercase">
                          IN DEVELOPMENT
                        </span>
                      </div>
                    </div>
                  )}

                  {isClickablePreview && (
                    <button
                      type="button"
                      aria-label={'Inspect ' + project.title}
                      className="project-inspect absolute inset-0 z-30 focus-visible:outline-2 focus-visible:-outline-offset-4 focus-visible:outline-[#B8FF00]"
                    />
                  )}

                  {/* Top badges */}
                  <div className="pointer-events-none absolute top-2.5 left-3 right-3 z-30 flex items-center justify-between gap-2">
                    <span className="border border-white/15 bg-black/85 px-2.5 py-0.5 font-mono text-[9px] tracking-[0.14em] text-zinc-200 backdrop-blur-sm sm:text-[10px]">
                      {project.index} // {project.category}
                    </span>

                    {project.image && (
                      <span className="inline-flex items-center gap-1 border border-white/15 bg-black/85 px-2 py-0.5 font-mono text-[9px] tracking-[0.14em] text-zinc-200 opacity-100 transition-opacity [@media(hover:hover)_and_(pointer:fine)]:opacity-0 group-hover:opacity-100 group-focus-within:opacity-100">
                        <Eye className="h-3 w-3 text-[#B8FF00]" />
                        INSPECT
                      </span>
                    )}
                  </div>
                </div>

                {/* Card Footer */}
                <div className="flex items-end justify-between gap-3 border-t border-[var(--border-subtle)] px-5 py-4">
                  <div data-reveal="rise" data-delay={(idx % 2) * motionSettings.stagger.card} className="min-w-0">
                    <h3 className="font-display text-2xl tracking-wide text-[var(--text-primary)] uppercase">
                      {project.title}
                    </h3>
                    <p className="mt-0.5 truncate font-mono text-[11px] text-[var(--text-secondary)]">
                      {project.subtitle}
                    </p>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    {project.githubUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`${project.title} GitHub repository`}
                        title="View GitHub Repo"
                        className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-page)] text-[var(--text-secondary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
                      >
                        <Code2 className="h-4 w-4" />
                      </a>
                    )}

                    {project.liveUrl ? (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        onClick={(e) => e.stopPropagation()}
                        aria-label={`Open ${project.title} live site`}
                        title="Open Live Site"
                        className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B8FF00] text-black transition-transform duration-300 hover:scale-110 hover:rotate-12"
                      >
                        <ArrowUpRight className="h-4 w-4 stroke-[2.2]" />
                      </a>
                    ) : (
                      <span className="border border-[var(--border-subtle)] px-2.5 py-1 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                        WIP
                      </span>
                    )}
                  </div>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
