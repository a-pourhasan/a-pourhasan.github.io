import { motionSettings } from '../motion/config';
import { Cpu, Globe, ShieldCheck, Sparkles } from 'lucide-react';
import { FEATURE_STRIP } from '../data/portfolio';

function StripIcon({ icon }: { icon: (typeof FEATURE_STRIP)[number]['icon'] }) {
  const cls = 'h-5 w-5 text-black stroke-[1.75]';
  switch (icon) {
    case 'globe':
      return <Globe className={cls} />;
    case 'spark':
      return <Sparkles className={cls} />;
    case 'cpu':
      return <Cpu className={cls} />;
    case 'shield':
      return <ShieldCheck className={cls} />;
  }
}

export function FeatureStrip() {
  return (
    <section className="border-b border-[var(--border-subtle)] bg-[var(--bg-surface-alt)] transition-colors duration-300">
      <div className="mx-auto grid max-w-[1380px] grid-cols-2 divide-x divide-y divide-[var(--border-subtle)] sm:divide-y-0 lg:grid-cols-4">
        {FEATURE_STRIP.map((item, idx) => (
          <div
            key={item.title}
            data-reveal="rise"
            data-delay={idx * motionSettings.stagger.strip}
            className="relative flex items-center gap-4 px-5 py-6 sm:px-7"
          >
            {idx < 3 && (
              <span
                className="pointer-events-none absolute -top-2.5 right-[-7px] hidden font-mono text-sm text-[var(--text-muted)] lg:block"
                aria-hidden="true"
              >
                +
              </span>
            )}
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#B8FF00]">
              <StripIcon icon={item.icon} />
            </div>
            <div>
              <p className="font-mono text-xs font-semibold tracking-[0.14em] text-[var(--text-primary)] uppercase">
                {item.title}
              </p>
              <p className="mt-0.5 font-mono text-[10px] tracking-[0.14em] text-[var(--text-muted)] uppercase">
                {item.subtitle}
              </p>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
