import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { FeatureStrip } from './components/FeatureStrip';
import { FeaturedProjects } from './components/FeaturedProjects';
import { AboutBanner } from './components/AboutBanner';
import { ExperienceSection } from './components/ExperienceSection';
import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { ProjectModal } from './components/ProjectModal';
import { PROJECTS, type ProjectItem } from './data/portfolio';

export function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);

  function stepProject(delta: number) {
    if (!selectedProject) return;
    const previewable = PROJECTS.filter((p) => Boolean(p.image));
    const currentIndex = previewable.findIndex((p) => p.id === selectedProject.id);
    if (currentIndex === -1 || previewable.length === 0) return;
    const nextIndex = (currentIndex + delta + previewable.length) % previewable.length;
    setSelectedProject(previewable[nextIndex]);
  }

  return (
    <div className="min-h-screen bg-black text-white">
      <Navbar />
      <main>
        <Hero />
        <FeatureStrip />
        <FeaturedProjects onSelectProject={setSelectedProject} />
        <AboutBanner />
        <ExperienceSection />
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
