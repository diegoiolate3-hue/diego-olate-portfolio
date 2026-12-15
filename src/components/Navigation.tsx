import { useState, useEffect } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState('home');
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (location.pathname !== '/') {
      setActiveSection('');
      return;
    }

    const handleScroll = () => {
      const sections = ['home', 'work', 'tools', 'contact'];
      let current = 'home';
      
      for (const section of sections) {
        const el = document.getElementById(section);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 150) {
            current = section;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll);
    handleScroll(); // Initial check
    return () => window.removeEventListener('scroll', handleScroll);
  }, [location.pathname]);

  const scrollTo = (id: string) => {
    if (location.pathname !== '/') {
      navigate('/');
      // Wait for navigation to complete before scrolling
      setTimeout(() => {
        const element = document.getElementById(id);
        if (element) {
          element.scrollIntoView({ behavior: 'smooth' });
        }
      }, 100);
    } else {
      const element = document.getElementById(id);
      if (element) {
        element.scrollIntoView({ behavior: 'smooth' });
      }
    }
  };

  const navItems = [
    { id: 'home', label: 'Inicio', icon: 'home' },
    { id: 'work', label: 'Proyectos', icon: 'tactic' },
    { id: 'tools', label: 'Herramientas', icon: 'construction' },
    { id: 'contact', label: 'Contacto', icon: 'alternate_email' }
  ];

  if (location.pathname === '/cv' || location.pathname === '/portfolio-pdf') {
    return null;
  }

  return (
    <>
      <nav aria-label="Navegación principal" className="fixed top-0 w-full z-50 bg-white/85 backdrop-blur-xl shadow-sm flex justify-between items-center px-4 sm:px-6 h-16 border-b border-outline-variant/20 print:hidden">
        <button
          type="button"
          onClick={() => scrollTo('home')}
          className="flex items-center gap-2 cursor-pointer rounded-lg py-1 pr-2 hover:opacity-80 transition-opacity shrink-0"
          aria-label="Ir al inicio"
        >
          <span className="material-symbols-outlined text-primary">grid_view</span>
          <span className="text-xl font-black text-primary tracking-tighter font-headline">DIEGO.</span>
        </button>

        <div className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => scrollTo(item.id)}
                aria-current={isActive ? 'page' : undefined}
                className={`relative cursor-pointer font-sans text-[11px] font-bold uppercase tracking-widest py-1 transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-secondary" />
                )}
              </button>
            );
          })}
          <div className="flex items-center gap-2 pl-3 border-l border-outline-variant/30">
            <button
              type="button"
              onClick={() => navigate('/portfolio-pdf')}
              className="cursor-pointer bg-secondary text-primary px-3.5 py-2 rounded-lg font-sans text-[10px] font-black uppercase tracking-widest hover:brightness-95 transition-all active:scale-95 flex items-center gap-1.5 shadow-sm shadow-secondary/20"
            >
              <span className="material-symbols-outlined text-xs">picture_as_pdf</span>
              PORTFOLIO .PDF
            </button>
            <button
              type="button"
              onClick={() => navigate('/cv')}
              className="cursor-pointer bg-surface-container-high text-primary hover:bg-surface-container-highest px-3 py-2 rounded-lg font-sans text-[10px] font-bold uppercase tracking-widest transition-all active:scale-95 flex items-center gap-1.5 border border-outline-variant/30"
            >
              <span className="material-symbols-outlined text-xs">badge</span>
              CV .PDF
            </button>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-1.5 shrink-0">
          <button
            type="button"
            onClick={() => navigate('/portfolio-pdf')}
            className="cursor-pointer flex items-center gap-1 px-2.5 py-1.5 bg-secondary text-primary rounded-lg text-[10px] font-black uppercase tracking-wider shadow-xs whitespace-nowrap active:scale-95 transition-transform"
          >
            <span className="material-symbols-outlined text-xs">picture_as_pdf</span>
            PORTFOLIO
          </button>
          <button
            type="button"
            onClick={() => navigate('/cv')}
            className="cursor-pointer flex items-center gap-1 px-2.5 py-1.5 bg-surface-container-high text-primary rounded-lg text-[10px] font-bold uppercase tracking-wider border border-outline-variant/30 whitespace-nowrap active:scale-95 transition-transform"
          >
            CV
          </button>
        </div>
      </nav>

      <nav aria-label="Navegación móvil" className="md:hidden fixed bottom-0 w-full z-50 pb-safe bg-white/95 backdrop-blur-2xl flex justify-around items-center h-[4.5rem] px-2 border-t border-outline-variant/25 shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.12)] print:hidden">
        {navItems.map((item) => {
          const isActive = activeSection === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => scrollTo(item.id)}
              aria-current={isActive ? 'page' : undefined}
              className={`min-w-[68px] py-1.5 px-2 rounded-xl flex flex-col items-center justify-center cursor-pointer transition-all active:scale-95 ${
                isActive ? 'text-primary bg-secondary/20' : 'text-on-surface-variant hover:text-primary'
              }`}
            >
              <span className="material-symbols-outlined text-[20px]" style={{ fontVariationSettings: isActive ? "'FILL' 1" : "'FILL' 0" }}>
                {item.icon}
              </span>
              <span className="font-sans text-[10px] font-bold uppercase tracking-wider mt-0.5">{item.label}</span>
            </button>
          );
        })}
      </nav>
    </>
  );
}
