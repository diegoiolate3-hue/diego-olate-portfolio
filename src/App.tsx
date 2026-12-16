import { Routes, Route } from 'react-router-dom';
import Navigation from './components/Navigation';
import HeroSection from './components/HeroSection';
import MetricsSection from './components/MetricsSection';
import WhatIDoSection from './components/WhatIDoSection';
import SamoyCaseSection from './components/SamoyCaseSection';
import SectorsSection from './components/SectorsSection';
import SystemsSection from './components/SystemsSection';
import CollaborationSection from './components/CollaborationSection';
import ExperienceSection from './components/ExperienceSection';
import SkillsSection from './components/SkillsSection';
import ContactSection from './components/ContactSection';

function PortfolioPage() {
  return (
    <main className="pt-20 md:pt-24 pb-16 px-4 sm:px-6 max-w-7xl mx-auto space-y-20 md:space-y-28">
      <HeroSection />
      <MetricsSection />
      <WhatIDoSection />
      <SamoyCaseSection />
      <SectorsSection />
      <SystemsSection />
      <CollaborationSection />
      <ExperienceSection />
      <SkillsSection />
      <ContactSection />

      <footer className="border-t border-outline-variant/30 pt-8 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div className="flex flex-wrap items-center gap-2">
          <span className="font-headline font-black text-base tracking-tighter text-primary">
            DIEGO OLATE<span className="text-secondary">.</span>
          </span>
          <span className="text-outline-variant" aria-hidden="true">·</span>
          <span className="font-sans text-sm text-on-surface-variant">Málaga, España</span>
        </div>
        <p className="font-sans text-xs text-on-surface-variant">
          Community Manager, contenido y automatización con IA
        </p>
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-secondary selection:text-primary">
      <Navigation />
      <Routes>
        <Route path="/" element={<PortfolioPage />} />
        <Route path="*" element={<PortfolioPage />} />
      </Routes>
    </div>
  );
}
