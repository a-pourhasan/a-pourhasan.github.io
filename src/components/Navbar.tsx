import { useState } from 'react';
import { Menu, X } from 'lucide-react';
import { PROFILE_INFO } from '../data/portfolio';

const NAV_ITEMS = [
  { label: 'HOME', href: '#home' },
  { label: 'PROJECTS', href: '#projects' },
  { label: 'ABOUT', href: '#about' },
  { label: 'EXPERIENCE', href: '#experience' },
  { label: 'CONTACT', href: '#contact' },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-white/10 bg-black/85 backdrop-blur-md">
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
            className="h-8 w-auto object-contain sm:h-9"
          />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden items-center gap-8 md:flex" aria-label="Primary Navigation">
          {NAV_ITEMS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="font-mono text-[11px] tracking-[0.18em] text-zinc-400 transition-colors hover:text-[#B8FF00]"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right Controls */}
        <div className="flex items-center gap-3">
          <a
            href="#contact"
            className="hidden items-center gap-2 font-mono text-[11px] tracking-[0.15em] text-zinc-300 transition-colors hover:text-white sm:inline-flex"
          >
            <span>AVAILABLE</span>
            <span className="h-2 w-2 rounded-full bg-[#B8FF00] shadow-[0_0_8px_#B8FF00]" />
          </a>

          <a
            href={PROFILE_INFO.cvUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden rounded-full border border-white/15 px-3.5 py-1.5 font-mono text-[11px] tracking-[0.12em] text-white transition-colors hover:border-[#B8FF00] hover:text-[#B8FF00] lg:inline-flex"
          >
            RESUME.PDF
          </a>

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
        <div className="border-t border-white/10 bg-[#070707] px-4 py-5 md:hidden">
          <nav className="flex flex-col gap-3" aria-label="Mobile Navigation">
            {NAV_ITEMS.map((item, idx) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-center justify-between border-b border-white/5 py-2.5 font-mono text-xs tracking-[0.18em] text-zinc-300 transition-colors hover:text-[#B8FF00]"
              >
                <span>{item.label}</span>
                <span className="text-zinc-600">0{idx + 1}</span>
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
