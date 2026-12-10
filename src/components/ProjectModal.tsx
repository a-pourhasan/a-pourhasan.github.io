import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import {
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  Code2,
  Monitor,
  Smartphone,
  X,
} from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';

interface ProjectModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
}

type ViewMode = 'both' | 'desktop' | 'mobile';

export function ProjectModal({ project, onClose, onPrev, onNext }: ProjectModalProps) {
  const dialog = useRef<HTMLDivElement>(null);
  const open = Boolean(project);
  const [viewMode, setViewMode] = useState<ViewMode>('both');

  useLayoutEffect(() => {
    setViewMode(project?.mobileImage && matchMedia('(width < 640px)').matches ? 'mobile' : 'both');
  }, [project?.id, project?.mobileImage]);

  useEffect(() => {
    if (!project) return;
    function onKeyDown(e: KeyboardEvent) {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    }
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [project, onClose, onPrev, onNext]);

  useEffect(() => {
    const panel = dialog.current;
    if (!open || !panel) return;
    const previous = document.activeElement;
    panel.querySelector<HTMLButtonElement>('[data-close]')?.focus({ preventScroll: true });
    function containFocus(event: KeyboardEvent) {
      if (event.key !== 'Tab' || !panel) return;
      const controls = panel.querySelectorAll<HTMLElement>('a[href], button:not([disabled])');
      const first = controls[0];
      const last = controls[controls.length - 1];
      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    }
    panel.addEventListener('keydown', containFocus);
    return () => {
      panel.removeEventListener('keydown', containFocus);
      if (previous instanceof HTMLElement) previous.focus({ preventScroll: true });
    };
  }, [open]);

  if (!project || !project.image) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/85 p-3 backdrop-blur-md sm:p-5"
      onClick={onClose}
      ref={dialog}
      role="dialog"
      aria-modal="true"
      aria-label={project.title}
    >
      <div
        className="motion-panel relative max-h-[94dvh] overflow-auto w-full max-w-5xl border border-[var(--border-strong)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Top bar */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border-subtle)] px-4 py-3 sm:px-5">
          <div className="flex items-center gap-3">
            <span className="bg-[#B8FF00] px-2 py-0.5 font-mono text-[10px] font-bold text-black">
              {project.index}
            </span>
            <h3 className="font-display text-xl tracking-wide text-[var(--text-primary)] uppercase sm:text-2xl">
              {project.title}
            </h3>
            <span className="hidden font-mono text-[11px] text-[var(--text-muted)] md:inline">
              // {project.category}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Viewport Switcher */}
            {project.mobileImage && (
              <div className="flex items-center border border-[var(--border-subtle)] bg-[var(--bg-card-inner)] p-0.5">
                <button
                  type="button"
                  aria-pressed={viewMode === 'both'}
                  onClick={() => setViewMode('both')}
                  className={`px-2.5 py-1 font-mono text-[10px] tracking-wider uppercase transition-colors ${
                    viewMode === 'both'
                      ? 'bg-[#B8FF00] font-semibold text-black'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  BOTH
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'desktop'}
                  onClick={() => setViewMode('desktop')}
                  aria-label="Desktop view only"
                  className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] uppercase transition-colors ${
                    viewMode === 'desktop'
                      ? 'bg-[#B8FF00] font-semibold text-black'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Monitor className="h-3 w-3" />
                  <span className="hidden sm:inline">DESKTOP</span>
                </button>
                <button
                  type="button"
                  aria-pressed={viewMode === 'mobile'}
                  onClick={() => setViewMode('mobile')}
                  aria-label="Mobile view only"
                  className={`inline-flex items-center gap-1 px-2 py-1 font-mono text-[10px] uppercase transition-colors ${
                    viewMode === 'mobile'
                      ? 'bg-[#B8FF00] font-semibold text-black'
                      : 'text-[var(--text-secondary)] hover:text-[var(--text-primary)]'
                  }`}
                >
                  <Smartphone className="h-3 w-3" />
                  <span className="hidden sm:inline">MOBILE</span>
                </button>
              </div>
            )}

            <button
              type="button"
              onClick={onClose}
              data-close
              aria-label="Close project preview"
              className="flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-secondary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Responsive Preview Stage */}
        <div className="hud-grid-bg max-h-[68vh] overflow-auto bg-[var(--bg-card-inner)] p-4 sm:p-6">
          <div className="flex flex-col items-center justify-center gap-6 md:flex-row md:items-end">
            {(viewMode === 'both' || viewMode === 'desktop') && (
              <div className={viewMode === 'both' ? 'w-full md:w-[74%]' : 'w-full max-w-4xl'}>
                <div className="overflow-hidden rounded-t-lg border border-white/20 bg-[#121212] shadow-2xl">
                  <div className="flex items-center justify-between border-b border-white/10 bg-[#161616] px-3 py-1.5">
                    <div className="flex items-center gap-1.5">
                      <span className="h-2 w-2 rounded-full bg-zinc-600" />
                      <span className="h-2 w-2 rounded-full bg-zinc-600" />
                      <span className="h-2 w-2 rounded-full bg-zinc-600" />
                    </div>
                    <span className="font-mono text-[10px] tracking-widest text-zinc-400">
                      DESKTOP VIEWPORT
                    </span>
                  </div>
                  <img
                    src={project.image}
                    alt={`${project.title} desktop screenshot`}
                    className="w-full object-contain"
                  />
                </div>
                <div className="mx-auto h-2 w-[102%] -translate-x-[1%] rounded-b-lg bg-gradient-to-b from-zinc-600 to-zinc-800" />
              </div>
            )}

            {project.mobileImage && (viewMode === 'both' || viewMode === 'mobile') && (
              <div className={viewMode === 'both' ? 'w-[210px] shrink-0 sm:w-[230px]' : 'w-fit max-w-[min(280px,100%)]'}>
                <div className="overflow-hidden rounded-[22px] border-[3px] border-zinc-600 bg-black p-1 shadow-2xl">
                  <div className="mx-auto my-1.5 h-1.5 w-12 rounded-full bg-zinc-800" />
                  <img
                    src={project.mobileImage}
                    alt={`${project.title} mobile screenshot`}
                    className={viewMode === 'mobile'
                      ? 'mx-auto max-h-[min(56dvh,540px)] max-w-full rounded-[15px] object-contain'
                      : 'w-full rounded-[15px] object-contain'}
                  />
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Bottom controls & links */}
        <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[var(--border-subtle)] px-4 py-3.5 sm:px-5">
          <p className="font-mono text-xs text-[var(--text-secondary)]">{project.subtitle}</p>

          <div className="flex items-center gap-2.5">
            {project.githubUrl && (
              <a
                href={project.githubUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 border border-[var(--border-subtle)] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[var(--text-primary)] uppercase transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
              >
                <Code2 className="h-3.5 w-3.5" />
                <span>GITHUB</span>
              </a>
            )}

            {project.liveUrl && (
              <a
                href={project.liveUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-full bg-[#B8FF00] px-4 py-1.5 font-mono text-[11px] font-semibold tracking-[0.12em] text-black uppercase transition-colors hover:bg-[#ccff33]"
              >
                <span>LIVE DEMO</span>
                <ArrowUpRight className="h-3.5 w-3.5" />
              </a>
            )}

            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous project"
              className="flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next project"
              className="flex h-8 w-8 items-center justify-center border border-[var(--border-subtle)] text-[var(--text-primary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
