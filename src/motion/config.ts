export const motionSettings = {
  duration: { word: 680, rise: 480, image: 720 },
  easing: 'cubic-bezier(0.2, 0.85, 0.24, 1)',
  distance: { rise: 12, wordPercent: 96 },
  hero: { firstWord: 35, wordStagger: 105, portrait: 35, summary: 135, actions: 180 },
  stagger: { card: 65, strip: 35 },
  pointer: { label: 4, media: 5, counterweight: -0.45, backdrop: 10 },
} as const;
