import { useLayoutEffect, type RefObject } from 'react';

import { motionSettings } from './config';

const entrances = {
  word: {
    duration: motionSettings.duration.word,
    from: { transform: `translateY(${motionSettings.distance.wordPercent}%)`, clipPath: 'inset(-25% -8% 84% -8%)' },
    to: { transform: 'none', clipPath: 'inset(-25% -8% -25% -8%)' },
  },
  rise: {
    duration: motionSettings.duration.rise,
    from: { transform: `translateY(${motionSettings.distance.rise}px)`, opacity: 0 },
    to: { transform: 'none', opacity: 1 },
  },
  image: {
    duration: motionSettings.duration.image,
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
    const destination = () => document.getElementById(location.hash.slice(1));
    function reveal(element: HTMLElement) {
      if (element.contains(document.activeElement) || destination()?.contains(element)) return;
      const effect = entrances[element.dataset.reveal as keyof typeof entrances];
      if (!effect) return;
      let animation: Animation;
      try {
        const from = element.dataset.reveal === 'rise' && !element.closest('#home')
          ? { ...effect.from, opacity: 0.7 }
          : effect.from;
        animation = element.animate([from, effect.to], {
          duration: effect.duration,
          delay: Number(element.dataset.delay || 0),
          easing: motionSettings.easing,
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
    }, { rootMargin: '80px 0px' });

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
    const settleDestination = () => {
      const section = destination();
      for (const [element, animation] of active) {
        if (section?.contains(element)) animation.cancel();
      }
    };
    window.addEventListener('hashchange', settleDestination);
    const stop = () => {
      observer.disconnect();
      for (const animation of active.values()) animation.cancel();
      active.clear();
    };
    preference.addEventListener('change', stop);
    page.addEventListener('focusin', settleFocused);
    return () => {
      stop();
      window.removeEventListener('hashchange', settleDestination);
      preference.removeEventListener('change', stop);
      page.removeEventListener('focusin', settleFocused);
    };
  }, [root]);
}
