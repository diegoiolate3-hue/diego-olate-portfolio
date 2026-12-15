import { Routes, Route, useLocation, Link } from 'react-router-dom';
import { useEffect } from 'react';
import Navigation from './components/Navigation';
import HomeSection from './components/HomeSection';
import WorkSection from './components/WorkSection';
import ToolsSection from './components/ToolsSection';
import ContactSection from './components/ContactSection';
import SamoyNostrum from './pages/SamoyNostrum';
import ImpactoMedible from './pages/ImpactoMedible';
import CVPage from './pages/CVPage';
import PortfolioPDFPage from './pages/PortfolioPDFPage';

function ScrollToTop() {
  const { pathname } = useLocation();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);

  return null;
}

function HomePage() {
  return (
    <main className="pt-20 md:pt-24 pb-28 md:pb-20 px-4 sm:px-6 max-w-7xl mx-auto space-y-24 md:space-y-32">
      <HomeSection />
      <WorkSection />
      <ToolsSection />
      <ContactSection />

      <footer className="border-t border-outline-variant/30 pt-10 pb-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-6">
        <div className="space-y-1">
          <div className="flex items-center gap-2">
            <span className="font-headline font-black text-lg tracking-tighter text-primary">
              DIEGO OLATE<span className="text-secondary">.</span>
            </span>
            <span className="text-outline-variant">·</span>
            <span className="text-xs font-medium text-on-surface-variant">Málaga, España</span>
          </div>
          <p className="text-xs text-on-surface-variant">
            © 2026 Diego Olate. Todos los derechos reservados.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3">
          <Link
            to="/portfolio-pdf"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-secondary text-primary font-sans text-[11px] font-black uppercase tracking-widest hover:brightness-95 transition-all"
          >
            <span className="material-symbols-outlined text-sm">picture_as_pdf</span>
            Portfolio .PDF
          </Link>
          <Link
            to="/cv"
            className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-lg bg-surface-container-high text-primary font-sans text-[11px] font-bold uppercase tracking-widest border border-outline-variant/30 hover:bg-surface-container-highest transition-all"
          >
            <span className="material-symbols-outlined text-sm">badge</span>
            CV .PDF
          </Link>
        </div>
      </footer>
    </main>
  );
}

export default function App() {
  return (
    <div className="bg-surface text-on-surface min-h-screen selection:bg-secondary selection:text-primary">
      <ScrollToTop />
      <Navigation />
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/samoy-nostrum" element={<SamoyNostrum />} />
        <Route path="/impacto-medible" element={<ImpactoMedible />} />
        <Route path="/cv" element={<CVPage />} />
        <Route path="/portfolio-pdf" element={<PortfolioPDFPage />} />
        <Route path="*" element={<HomePage />} />
      </Routes>
    </div>
  );
}
