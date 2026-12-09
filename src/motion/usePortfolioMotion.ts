import { useLayoutEffect, type RefObject } from 'react';

const easeOut = 'cubic-bezier(0.22, 1, 0.36, 1)';
const entrances = {
  word: {
    duration: 680,
    from: { transform: 'translateY(85%)', clipPath: 'inset(-25% -8% 84% -8%)' },
    to: { transform: 'none', clipPath: 'inset(-25% -8% -25% -8%)' },
  },
  rise: {
    duration: 480,
    from: { transform: 'translateY(12px)', opacity: 0 },
    to: { transform: 'none', opacity: 1 },
  },
  image: {
    duration: 760,
    from: { clipPath: 'inset(8% 0 0)', opacity: 0.25 },
    to: { clipPath: 'inset(0)', opacity: 1 },
  },
};

/** Animate existing boxes once. Their ordinary styles always describe the settled page. */
export function usePortfolioMotion(root: RefObject<HTMLDivElement | null>) {
  useLayoutEffect(() => {
    const page = root.current;
    if (!page || !window.IntersectionObserver || !Element.prototype.animate) return;
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    if (preference.matches) return;

    const active = new Map<Element, Animation>();
    function reveal(element: HTMLElement) {
      if (element.contains(document.activeElement)) return;
      const effect = entrances[element.dataset.reveal as keyof typeof entrances];
      if (!effect) return;
      let animation: Animation;
      try {
        animation = element.animate([effect.from, effect.to], {
          duration: effect.duration,
          delay: Number(element.dataset.delay || 0),
          easing: easeOut,
          fill: 'backwards',
        });
      } catch {
        // A browser can expose animate() while rejecting a specific keyframe.
        return;
      }
      active.set(element, animation);
      animation.onfinish = animation.oncancel = () => active.delete(element);
    }

    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) {
        if (!entry.isIntersecting) continue;
        observer.unobserve(entry.target);
        reveal(entry.target as HTMLElement);
      }
    }, { rootMargin: '0px 0px 20px' });

    const elements = Array.from(page.querySelectorAll<HTMLElement>('[data-reveal]'));
    const visibleHero = new Set(location.hash ? [] : elements.filter(element =>
      element.closest('#home') && element.getBoundingClientRect().top < innerHeight
    ));
    for (const element of elements) {
      if (visibleHero.has(element)) reveal(element);
      else observer.observe(element);
    }

    const settleFocused = (event: FocusEvent) => {
      if (!(event.target instanceof Element)) return;
      for (const [element, animation] of active) {
        if (element.contains(event.target)) animation.cancel();
      }
    };
    const stop = () => {
      observer.disconnect();
      for (const animation of active.values()) animation.cancel();
      active.clear();
    };
    preference.addEventListener('change', stop);
    page.addEventListener('focusin', settleFocused);
    return () => {
      stop();
      preference.removeEventListener('change', stop);
      page.removeEventListener('focusin', settleFocused);
    };
  }, [root]);
}
