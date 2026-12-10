import { useEffect, useRef, useState } from 'react';
import { usePointerMotion } from './motion/usePointerMotion';
import { usePortfolioMotion } from './motion/usePortfolioMotion';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeatureStrip } from './components/FeatureStrip';
import { FeaturedProjects } from './components/FeaturedProjects';
import { AboutBanner } from './components/AboutBanner';
import { ExperienceSection } from './components/ExperienceSection';
import { GamesSection } from './components/GamesSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS, type ProjectItem } from './data/portfolio';

export type ThemeMode = 'dark' | 'light';

const THEME_STORAGE_KEY = 'ap-portfolio-theme';

function getInitialTheme(): ThemeMode {
  try {
    const saved = localStorage.getItem(THEME_STORAGE_KEY);
    if (saved === 'light' || saved === 'dark') return saved;
  } catch {
    // Ignore storage access errors and keep default dark mode
  }
  return 'dark';
}

export function App() {
  const page = useRef<HTMLDivElement>(null);
  usePortfolioMotion(page);
  usePointerMotion(page);
  const [theme, setTheme] = useState<ThemeMode>(getInitialTheme);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage access errors
    }
  }, [theme]);

  function toggleTheme() {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  }

  function stepProject(delta: number) {
    if (!selectedProject) return;
    const previewable = PROJECTS.filter((p) => Boolean(p.image));
    const currentIndex = previewable.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1 || previewable.length === 0) return;
    const nextIndex = (currentIndex + delta + previewable.length) % previewable.length;
    setSelectedProject(previewable[nextIndex]);
  }

  return (
    <div ref={page} className="min-h-screen bg-[var(--bg-page)] text-[var(--text-primary)] transition-colors duration-300">
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <FeatureStrip />
        <FeaturedProjects onSelectProject={setSelectedProject} />
        <AboutBanner />
        <ExperienceSection />
        <GamesSection />
        <ContactSection />
      </main>
      <Footer />

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onPrev={() => stepProject(-1)}
        onNext={() => stepProject(1)}
      />
    </div>
  );
}

export default App;
