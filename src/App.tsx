import { Routes, Route, useLocation } from 'react-router-dom';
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
    <main className="pt-24 pb-32 px-6 max-w-7xl mx-auto space-y-32">
      <HomeSection />
      <WorkSection />
      <ToolsSection />
      <ContactSection />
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
      </Routes>
    </div>
  );
}
