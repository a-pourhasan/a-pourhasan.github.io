import { useEffect, type RefObject } from 'react';

import { motionSettings } from './config';

/** Batch pointer reads and limit travel to a few pixels. */
export function usePointerMotion(root: RefObject<HTMLDivElement | null>) {
  useEffect(() => {
    const page = root.current;
    if (!page) return;
    const enabled = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let target: HTMLElement | null = null;
    let frame = 0;
    let x = 0;
    let y = 0;

    const reset = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      target?.style.removeProperty('--pointer-travel');
      target?.style.removeProperty('--pointer-countertravel');
      target = null;
    };
    const render = () => {
      frame = 0;
      if (!target) return;
      const box = target.getBoundingClientRect();
      if (!box.width || !box.height) return;
      const strength = target.dataset.pointer === 'magnet'
        ? motionSettings.pointer.label : motionSettings.pointer.media;
      const offset = (position: number, start: number, size: number) =>
        Math.max(-1, Math.min(1, (position - start) * 2 / size - 1)) * strength;
      const dx = offset(x, box.left, box.width);
      const dy = offset(y, box.top, box.height);
      target.style.setProperty('--pointer-travel', `${dx}px ${dy}px`);
      target.style.setProperty('--pointer-countertravel', `${dx * motionSettings.pointer.counterweight}px ${dy * motionSettings.pointer.counterweight}px`);
    };
    const move = (event: PointerEvent) => {
      const next = event.pointerType === 'mouse' && !event.buttons && event.target instanceof Element
        ? event.target.closest<HTMLElement>('[data-pointer]') : null;
      if (next !== target) reset();
      if (!next) return;
      target = next;
      x = event.clientX;
      y = event.clientY;
      if (!frame) frame = requestAnimationFrame(render);
    };
    const bind = () => {
      reset();
      if (enabled.matches) page.addEventListener('pointermove', move, { passive: true });
      else page.removeEventListener('pointermove', move);
    };
    bind();
    enabled.addEventListener('change', bind);
    page.addEventListener('pointerleave', reset);
    page.addEventListener('pointerdown', reset);
    page.addEventListener('focusin', reset);
    window.addEventListener('scroll', reset, { passive: true });
    window.addEventListener('blur', reset);
    return () => {
      reset();
      enabled.removeEventListener('change', bind);
      page.removeEventListener('pointermove', move);
      page.removeEventListener('pointerleave', reset);
      page.removeEventListener('pointerdown', reset);
      page.removeEventListener('focusin', reset);
      window.removeEventListener('scroll', reset);
      window.removeEventListener('blur', reset);
    };
  }, [root]);
}
