import { useState, useEffect } from 'react';
import { portfolioContent } from '../data/portfolioContent';

export default function Navigation() {
  const [activeSection, setActiveSection] = useState<string>('');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems = portfolioContent.navigation;

  useEffect(() => {
    const handleScroll = () => {
      let current = '';
      for (const item of navItems) {
        const el = document.getElementById(item.id);
        if (el) {
          const rect = el.getBoundingClientRect();
          if (rect.top <= 140) {
            current = item.id;
          }
        }
      }
      setActiveSection(current);
    };

    window.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener('scroll', handleScroll);
  }, [navItems]);

  const handleAnchorClick = (id: string) => {
    setMobileMenuOpen(false);
    const el = document.getElementById(id);
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="fixed top-0 inset-x-0 z-50 bg-white/90 backdrop-blur-xl border-b border-outline-variant/25">
      <nav
        aria-label="Navegación principal"
        className="max-w-7xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4"
      >
        <a
          href="#inicio"
          onClick={(e) => {
            e.preventDefault();
            handleAnchorClick('inicio');
          }}
          className="inline-flex items-center gap-2 rounded-lg py-1 pr-2 hover:opacity-80 transition-opacity shrink-0"
          aria-label="Ir al inicio"
        >
          <span className="w-2.5 h-2.5 rounded-xs bg-secondary border border-primary/20" aria-hidden="true" />
          <span className="text-lg sm:text-xl font-black text-primary tracking-tighter font-headline">
            DIEGO OLATE<span className="text-secondary">.</span>
          </span>
        </a>

        {/* Desktop links */}
        <div className="hidden md:flex items-center gap-6 lg:gap-7">
          {navItems.map((item) => {
            const isActive = activeSection === item.id;
            const isContact = item.id === 'contacto';
            if (isContact) {
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className="bg-primary text-on-primary px-4 py-2 rounded-xl font-sans text-xs font-bold tracking-wide hover:bg-primary/90 transition-colors"
                >
                  {item.label}
                </a>
              );
            }
            return (
              <a
                key={item.id}
                href={`#${item.id}`}
                onClick={(e) => {
                  e.preventDefault();
                  handleAnchorClick(item.id);
                }}
                aria-current={isActive ? 'location' : undefined}
                className={`relative py-1 font-sans text-xs font-bold tracking-wide transition-colors ${
                  isActive ? 'text-primary' : 'text-on-surface-variant hover:text-primary'
                }`}
              >
                {item.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-1 h-0.5 rounded-full bg-secondary" />
                )}
              </a>
            );
          })}
        </div>

        {/* Mobile controls */}
        <div className="md:hidden flex items-center gap-2">
          <a
            href="#contacto"
            onClick={(e) => {
              e.preventDefault();
              handleAnchorClick('contacto');
            }}
            className="bg-primary text-on-primary px-3 py-2 rounded-lg font-sans text-xs font-bold whitespace-nowrap"
          >
            Contacto
          </a>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-controls="mobile-nav-panel"
            aria-label={mobileMenuOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
            className="cursor-pointer inline-flex items-center justify-center w-10 h-10 rounded-lg border border-outline-variant/40 bg-surface-container-lowest text-primary hover:bg-surface-container transition-colors"
          >
            <span className="material-symbols-outlined text-xl">
              {mobileMenuOpen ? 'close' : 'menu'}
            </span>
          </button>
        </div>
      </nav>

      {/* Mobile collapsible menu */}
      {mobileMenuOpen && (
        <div
          id="mobile-nav-panel"
          className="md:hidden border-t border-outline-variant/25 bg-white px-4 py-3 shadow-lg"
        >
          <div className="flex flex-col gap-1">
            {navItems.map((item) => {
              const isActive = activeSection === item.id;
              return (
                <a
                  key={item.id}
                  href={`#${item.id}`}
                  onClick={(e) => {
                    e.preventDefault();
                    handleAnchorClick(item.id);
                  }}
                  aria-current={isActive ? 'location' : undefined}
                  className={`flex items-center justify-between px-4 py-3 rounded-xl text-sm font-bold transition-colors ${
                    isActive
                      ? 'bg-secondary/25 text-primary'
                      : 'text-on-surface hover:bg-surface-container-low'
                  }`}
                >
                  <span>{item.label}</span>
                  <span className="material-symbols-outlined text-base text-on-surface-variant">
                    arrow_forward
                  </span>
                </a>
              );
            })}
          </div>
        </div>
      )}
    </header>
  );
}
