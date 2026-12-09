import { useState } from 'react';
import { Menu, Moon, Sun, X } from 'lucide-react';
import type { ThemeMode } from '../App';
import { PROFILE_INFO } from '../data/portfolio';

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'ARCADE', href: '#games' },
  { label: 'CONTACT', href: '#contact' },
];

interface NavbarProps {
  theme: ThemeMode;
  onToggleTheme: () => void;
}

export function Navbar({ theme, onToggleTheme }: NavbarProps) {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[var(--border-subtle)] bg-[var(--bg-nav)] backdrop-blur-md transition-colors duration-300">
      <div className="mx-auto flex max-w-[1380px] items-center justify-between px-4 py-3.5 sm:px-6 lg:px-10">
        {/* Brand Logo */}
        <a
          href="#home"
          className="flex items-center gap-3 focus:outline-none"
          aria-label={PROFILE_INFO.name}
        >
          <img
            src={PROFILE_INFO.logoImage}
            alt="AP | Amirhossein Pourhassan"
            className="logo-theme-adapt h-8 w-auto object-contain sm:h-9"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] tracking-[0.18em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-2.5 sm:gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-[var(--text-secondary)] transition-colors hover:text-[var(--text-primary)] lg:inline-flex"
          >
            <span>ORDER PROJECT</span>
            <span className="h-2 w-2 rounded-full bg-[#B8FF00] shadow-[0_0_8px_#B8FF00]" />
          </a>

          <a
            href={PROFILE_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-[var(--border-subtle)] px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-[var(--text-primary)] transition-colors hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black lg:inline-flex"
          >
            RESUME.PDF
          </a>

          {/* Day / Night Theme Toggle */}
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode'}
            title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] transition-all hover:border-[#B8FF00] hover:bg-[#B8FF00] hover:text-black"
          >
            {theme === 'dark' ? (
              <Sun className="h-4 w-4" />
            ) : (
              <Moon className="h-4 w-4" />
            )}
          </button>

          <button
            type="button"
            onClick={() => setMenuOpen((prev) => !prev)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-9 w-9 items-center justify-center rounded-full bg-[#B8FF00] text-black transition-transform hover:scale-105 active:scale-95 md:hidden"
          >
            {menuOpen ? <X className="h-4 w-4 stroke-[2.5]" /> : <Menu className="h-4 w-4 stroke-[2.5]" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div className="motion-panel border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-[var(--border-subtle)] py-2.5 font-mono text-xs tracking-[0.18em] text-[var(--text-secondary)] transition-colors hover:text-[var(--accent-text)]"
              >
                <span>{item.label}</span>
                <span className="text-[var(--text-muted)]">0{idx + 1}</span>
              </a>
            ))}
            <a
              href={PROFILE_INFO.cvUrl}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-flex items-center justify-center rounded-full bg-[#B8FF00] px-5 py-2.5 font-mono text-xs font-semibold tracking-[0.15em] text-black"
            >
              DOWNLOAD CV ↗
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
