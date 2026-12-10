import { useEffect, useRef } from 'react';

/** The existing screenshot remains underneath until Chrome/Safari presents a frame. */
export function InventoryDemo({ poster }: { poster: string }) {
  const ref = useRef<HTMLVideoElement>(null);
  useEffect(() => {
    const video = ref.current;
    const card = video?.closest('article');
    if (!video || !card || !window.IntersectionObserver) return;
    const allowed = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
    let inside = false;
    let visible = false;
    const sync = () => {
      if (!inside || !visible || !allowed.matches || document.hidden) {
        video.pause();
        video.style.opacity = '0';
        return;
      }
      if (!video.hasAttribute('src')) video.src = '/media/orbinex-inventory.mp4';
      void video.play().catch(() => { video.style.opacity = '0'; });
    };
    const enter = (event: PointerEvent) => { inside = event.pointerType === 'mouse'; sync(); };
    const leave = () => { inside = false; sync(); };
    const show = () => { if (!video.paused && inside) video.style.opacity = '1'; };
    const observer = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; sync(); });
    observer.observe(card);
    card.addEventListener('pointerenter', enter);
    card.addEventListener('pointerleave', leave);
    video.addEventListener('playing', show);
    allowed.addEventListener('change', sync);
    document.addEventListener('visibilitychange', sync);
    return () => {
      observer.disconnect();
      card.removeEventListener('pointerenter', enter);
      card.removeEventListener('pointerleave', leave);
      allowed.removeEventListener('change', sync);
      document.removeEventListener('visibilitychange', sync);
      video.removeEventListener('playing', show);
      video.pause();
    };
  }, []);
  return <video ref={ref} muted playsInline preload="none" poster={poster}
    aria-label="ORBINEX inventory filtered to out-of-stock furniture"
    className="pointer-events-none absolute inset-0 h-full w-full object-cover opacity-0 transition-opacity" />;
}
