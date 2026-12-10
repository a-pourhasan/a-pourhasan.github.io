import { useEffect, useRef, type CSSProperties } from 'react';
import { motionSettings } from '../motion/config';
import './CodingBackdrop.css';

const defaults = {
  opacity: 0.34,
  typingSpeed: 19, // Characters per second
  movementSpeed: 1, // Multiplier for the drift
  blur: 2.2, // Pixels on the distant layer
  parallax: motionSettings.pointer.backdrop, // Maximum displacement in pixels
  density: 1, // Fraction of rows to render
};

const component = [
  "import { useId } from 'react';",
  '',
  'type NoteProps = {',
  '  title: string;',
  '  detail: string;',
  '};',
  '',
  'export function Note({ title, detail }: NoteProps) {',
  '  const heading = useId();',
  '  return (',
  '    <article aria-labelledby={heading}>',
  '      <h2 id={heading}>{title}</h2>',
  '      <p>{detail}</p>',
  '    </article>',
  '  );',
  '}',
];

const collection = [
  "type Entry = { id: string; visible: boolean };",
  '',
  'export function indexEntries(entries: readonly Entry[]) {',
  '  const index = new Map<string, Entry>();',
  '  for (const entry of entries) {',
  '    if (entry.visible) index.set(entry.id, entry);',
  '  }',
  '  return index;',
  '}',
];

const tokens = /('[^']*'|\b(?:import|from|type|export|function|const|return|readonly|for|if|new)\b|\b[A-Z]\w*\b)/g;

function CodeRows({ lines, animated, speed }: { lines: string[]; animated?: boolean; speed: number }) {
  let delay = 0;
  return lines.map((line, index) => {
    const characters = Math.max(1, line.length);
    const seconds = characters / Math.max(1, speed);
    const style = {
      '--row-delay': delay,
      '--row-steps': characters,
      '--row-duration': seconds,
    } as CSSProperties;
    if (animated) delay += seconds + (line ? 0.16 + (index % 3) * 0.07 : 0.08);
    return (
      <span className="coding-backdrop__row" key={index}>
        <span className={animated && line ? 'coding-backdrop__typing' : undefined} style={style}>
          {line.split(tokens).map((text, part) =>
            part % 2 ? <span className="coding-backdrop__token" key={part}>{text}</span> : text
          )}
        </span>
      </span>
    );
  });
}

export function CodingBackdrop({ parallax = defaults.parallax, ...options }: Partial<typeof defaults> = {}) {
  const settings = { ...defaults, ...options };
  const backdrop = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const layer = backdrop.current;
    const hero = layer?.parentElement;
    if (!layer || !hero || !window.IntersectionObserver) return;

    const reduced = matchMedia('(prefers-reduced-motion: reduce)');
    const mouse = matchMedia('(hover: hover) and (pointer: fine)');
    let visible = false;
    let scrollTimer: number | undefined;
    let frame = 0;
    let x = 0;
    let y = 0;
    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      layer.style.removeProperty('--coding-offset');
    };
    const move = (event: PointerEvent) => {
      if (event.pointerType !== 'mouse' || event.buttons) return;
      x = event.clientX;
      y = event.clientY;
      if (frame) return;
      frame = requestAnimationFrame(() => {
        frame = 0;
        const bounds = hero.getBoundingClientRect();
        const offset = (point: number, start: number, size: number) =>
          Math.max(-1, Math.min(1, (point - start) * 2 / Math.max(1, size) - 1)) * parallax;
        layer.style.setProperty('--coding-offset', `${offset(x, bounds.left, bounds.width)}px ${offset(y, bounds.top, bounds.height)}px`);
      });
    };
    const sync = () => {
      const running = visible && scrollTimer === undefined && !document.hidden && !reduced.matches;
      layer.toggleAttribute('data-playing', running);
      if (visible && !reduced.matches) layer.setAttribute('data-initialized', '');
      if (running && mouse.matches && parallax) hero.addEventListener('pointermove', move, { passive: true });
      else {
        hero.removeEventListener('pointermove', move);
        reset();
      }
    };
    // Hold the current code frame during a scroll gesture so the page can paint first.
    const onScroll = () => {
      if (!visible || reduced.matches || document.hidden) return;
      const wasIdle = scrollTimer === undefined;
      window.clearTimeout(scrollTimer);
      scrollTimer = window.setTimeout(() => {
        scrollTimer = undefined;
        sync();
      }, 150);
      if (wasIdle) sync();
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      sync();
    });
    observer.observe(hero);
    reduced.addEventListener('change', sync);
    mouse.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    hero.addEventListener('pointerleave', reset);
    return () => {
      observer.disconnect();
      window.removeEventListener('scroll', onScroll);
      window.clearTimeout(scrollTimer);
      reduced.removeEventListener('change', sync);
      mouse.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      hero.removeEventListener('pointermove', move);
      hero.removeEventListener('pointerleave', reset);
      layer.removeAttribute('data-playing');
      layer.removeAttribute('data-initialized');
      reset();
    };
  }, [parallax]);

  const rows = (lines: string[]) => lines.slice(0, Math.ceil(lines.length * Math.max(0, Math.min(1, settings.density))));
  const active = rows(collection).slice(4);
  const typingSeconds = active.reduce((total, line, index) =>
    total + Math.max(1, line.length) / Math.max(1, settings.typingSpeed) +
    (line ? 0.16 + (index % 3) * 0.07 : 0.08), 0);
  const style = {
    '--coding-opacity': settings.opacity,
    '--coding-blur': `${settings.blur}px`,
    '--coding-drift': `${42 / Math.max(0.01, settings.movementSpeed)}s`,
    '--coding-cycle': `${typingSeconds * 1.7 + 3}s`,
    '--coding-clock-end': typingSeconds + 0.3,
    '--coding-ticks': Math.max(1, Math.ceil((typingSeconds + 0.3) * settings.typingSpeed)),
  } as CSSProperties;

  return (
    <div ref={backdrop} className="coding-backdrop" aria-hidden="true" style={style}>
      <pre className="coding-backdrop__distant"><CodeRows lines={rows(component)} speed={settings.typingSpeed} /></pre>
      <div className="coding-backdrop__near">
        <pre className="coding-backdrop__sheet">
          <CodeRows lines={rows(collection).slice(0, 4)} speed={settings.typingSpeed} />
          <CodeRows lines={active} animated speed={settings.typingSpeed} />
        </pre>
      </div>
    </div>
  );
}
