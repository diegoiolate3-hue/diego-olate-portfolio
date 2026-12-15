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
    { id: 'home', icon: 'home' },
    { id: 'work', icon: 'tactic' },
    { id: 'tools', icon: 'construction' },
    { id: 'contact', icon: 'alternate_email' }
  ];

  if (location.pathname === '/cv' || location.pathname === '/portfolio-pdf') {
    return null;
  }

  return (
    <>
      <nav className="fixed top-0 w-full z-50 bg-white/80 backdrop-blur-xl shadow-sm flex justify-between items-center px-6 h-16 border-b border-outline-variant/10 print:hidden">
        <div className="flex items-center gap-2 cursor-pointer" onClick={() => scrollTo('home')}>
          <span className="material-symbols-outlined text-primary">grid_view</span>
          <span className="text-xl font-black text-primary tracking-tighter font-headline">DIEGO.</span>
        </div>
        <div className="hidden md:flex gap-6 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              onClick={() => scrollTo(item.id)}
              className={`font-sans text-[11px] font-bold uppercase tracking-widest transition-opacity hover:opacity-70 ${
                activeSection === item.id ? 'text-primary' : 'text-outline'
              }`}
            >
              {item.id}
            </button>
          ))}
          <div className="flex items-center gap-2 pl-2 border-l border-outline-variant/30">
            <button
              onClick={() => navigate('/portfolio-pdf')}
              className="bg-secondary text-primary px-3.5 py-2 rounded-lg font-sans text-[10px] font-black uppercase tracking-widest hover:opacity-90 transition-all flex items-center gap-1.5 shadow-sm shadow-secondary/20"
            >
              <span className="material-symbols-outlined text-xs">picture_as_pdf</span>
              PORTFOLIO .PDF
            </button>
            <button
              onClick={() => navigate('/cv')}
              className="bg-surface-container-high text-primary hover:bg-surface-container-highest px-3 py-2 rounded-lg font-sans text-[10px] font-bold uppercase tracking-widest transition-all flex items-center gap-1.5 border border-outline-variant/20"
            >
              <span className="material-symbols-outlined text-xs">badge</span>
              CV .PDF
            </button>
          </div>
        </div>
        <div className="md:hidden flex items-center gap-2">
          <button 
            onClick={() => navigate('/portfolio-pdf')}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-secondary text-primary rounded-lg text-[9px] font-black uppercase tracking-widest shadow-xs"
          >
            <span className="material-symbols-outlined text-xs">picture_as_pdf</span>
            PORTFOLIO PDF
          </button>
          <button 
            onClick={() => navigate('/cv')}
            className="flex items-center gap-1 px-2.5 py-1.5 bg-surface-container text-primary rounded-lg text-[9px] font-bold uppercase tracking-widest border border-outline-variant/20"
          >
            CV
          </button>
        </div>
      </nav>

      <nav className="md:hidden fixed bottom-0 w-full z-50 pb-safe bg-white/90 backdrop-blur-2xl flex justify-around items-center h-20 px-4 border-t border-surface-container-highest shadow-[0_-10px_30px_-15px_rgba(0,0,0,0.1)] print:hidden">
        {navItems.map((item) => (
          <div 
            key={item.id}
            onClick={() => scrollTo(item.id)}
            className={`flex flex-col items-center justify-center cursor-pointer transition-all active:scale-90 ${
              activeSection === item.id ? 'text-primary scale-110' : 'text-outline hover:text-on-surface-variant'
            }`}
          >
            <span className="material-symbols-outlined" style={{ fontVariationSettings: activeSection === item.id ? "'FILL' 1" : "'FILL' 0" }}>
              {item.icon}
            </span>
            <span className="font-sans text-[10px] font-semibold uppercase tracking-widest mt-1">{item.id}</span>
          </div>
        ))}
      </nav>
    </>
  );
}
