import { PROFILE_INFO, PROJECTS, SOCIAL_LINKS } from '../data/portfolio';

export function Footer() {
  return (
    <footer className="bg-[var(--bg-page)] pt-14 pb-8 transition-colors duration-300">
      <div className="mx-auto max-w-[1380px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 gap-10 border-b border-[var(--border-subtle)] pb-12 sm:grid-cols-2 lg:grid-cols-12">
          {/* Logo Column */}
          <div data-reveal="rise" className="lg:col-span-3">
            <img
              src={PROFILE_INFO.logoImage}
              alt={PROFILE_INFO.name}
              className="logo-theme-adapt h-9 w-auto object-contain"
            />
            <p className="mt-4 max-w-xs font-mono text-[11px] leading-relaxed text-[var(--text-muted)]">
              {PROFILE_INFO.title} based in {PROFILE_INFO.location}. Crafting fast,
              scalable React &amp; Next.js applications.
            </p>
          </div>

          {/* Column 1: Navigation */}
          <div data-reveal="rise" data-delay="20" className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              NAVIGATION
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)]">
              <li>
                <a href="#home" className="hover:text-[var(--accent-text)]">
                  HOME
                </a>
              </li>
              <li>
                <a href="#projects" className="hover:text-[var(--accent-text)]">
                  PROJECTS
                </a>
              </li>
              <li>
                <a href="#about" className="hover:text-[var(--accent-text)]">
                  ABOUT ME
                </a>
              </li>
              <li>
                <a href="#experience" className="hover:text-[var(--accent-text)]">
                  EXPERIENCE
                </a>
              </li>
              <li>
                <a href="#games" className="hover:text-[var(--accent-text)]">
                  LOGIC ARCADE
                </a>
              </li>
            </ul>
          </div>

          {/* Column 2: Projects */}
          <div data-reveal="rise" data-delay="40" className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              SELECTED WORK
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)]">
              {PROJECTS.map((p) => (
                <li key={p.id}>
                  <a href="#projects" className="hover:text-[var(--accent-text)]">
                    {p.title}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Connect */}
          <div data-reveal="rise" data-delay="60" className="lg:col-span-2">
            <p className="font-mono text-[10px] tracking-[0.18em] text-[var(--text-muted)] uppercase">
              CONNECT
            </p>
            <ul className="mt-4 space-y-2.5 font-mono text-[11px] tracking-[0.12em] text-[var(--text-secondary)]">
              {SOCIAL_LINKS.map((s) => (
                <li key={s.label}>
                  {s.available && s.href ? (
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="hover:text-[var(--accent-text)]"
                    >
                      {s.label}
                    </a>
                  ) : (
                    <span className="text-[var(--text-muted)]">{s.label} (SOON)</span>
                  )}
                </li>
              ))}
            </ul>
          </div>

          {/* Right Abstract Neon Architectural Block */}
          <div className="lg:col-span-3">
            <div className="relative flex h-28 items-end justify-between overflow-hidden border border-black/15 bg-gradient-to-br from-[#B8FF00] via-[#9be000] to-[#324d00] p-4">
              <div
                className="pointer-events-none absolute -top-8 -right-8 h-32 w-32 rotate-45 bg-black/35"
                aria-hidden="true"
              />
              <div className="relative z-10">
                <p className="font-mono text-[9px] font-bold tracking-[0.2em] text-black uppercase">
                  YEREVAN, ARMENIA
                </p>
                <p className="font-display text-xl text-black uppercase">
                  APDEV STUDIO
                </p>
              </div>
              <a
                href={PROFILE_INFO.cvUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="relative z-10 bg-black px-3 py-1 font-mono text-[10px] font-semibold tracking-widest text-[#B8FF00] uppercase hover:bg-zinc-900"
              >
                CV.PDF
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Copyright Bar */}
        <div className="flex flex-col items-start justify-between gap-3 pt-6 font-mono text-[10px] tracking-[0.15em] text-[var(--text-muted)] uppercase sm:flex-row sm:items-center">
          <p>© 2026 AMIRHOSSEIN POURHASSAN. ALL RIGHTS RESERVED.</p>
          <div className="flex gap-6">
            <span>{PROFILE_INFO.email}</span>
            <span>{PROFILE_INFO.phone}</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
