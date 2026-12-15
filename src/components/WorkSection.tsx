import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function WorkSection() {
  return (
    <section id="work" className="scroll-mt-24">
      <div className="mb-14 md:mb-20">
        <div className="inline-flex items-center gap-2 px-3.5 py-1.5 bg-secondary/25 text-primary rounded-full font-sans text-[11px] font-bold uppercase tracking-wider mb-6 border border-secondary/40">
          <span className="w-2 h-2 rounded-full bg-accent-text animate-pulse"></span>
          Caso de Éxito
        </div>
        <h2 className="font-headline font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight text-primary leading-[0.92] mb-6 md:mb-8">
          Samoy <br /> <span className="text-on-surface-variant/65">Nostrum</span>
        </h2>
        <p className="max-w-2xl text-lg md:text-xl text-on-surface-variant leading-relaxed mb-8">
          Liderando la transformación digital para el mayorista líder. Gestión integral de ecosistemas digitales y despliegue de soluciones de comercio electrónico.
        </p>
        <div className="flex flex-col sm:flex-row gap-3 sm:gap-4">
          <Link
            to="/samoy-nostrum"
            className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary font-bold text-xs uppercase tracking-widest py-4 px-7 rounded-xl hover:bg-primary/90 hover:-translate-y-0.5 transition-all active:scale-95 shadow-sm"
          >
            Ver Caso Samoy Nostrum
            <span className="material-symbols-outlined text-base">arrow_outward</span>
          </Link>
          <Link
            to="/impacto-medible"
            className="inline-flex items-center justify-center gap-2 bg-surface-container-lowest text-primary font-bold text-xs uppercase tracking-widest py-4 px-7 rounded-xl hover:bg-surface-container-high hover:border-primary/40 transition-all active:scale-95 border border-outline-variant/40"
          >
            Ver Dashboard Impacto
            <span className="material-symbols-outlined text-base">monitoring</span>
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
        <div className="lg:col-span-6 space-y-12 md:space-y-14">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-5">
              <span className="w-12 h-[1px] bg-outline-variant"></span>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant">El Reto</h3>
            </div>
            <h4 className="font-headline text-2xl sm:text-3xl font-bold mb-5 tracking-tight text-primary">Digitalizar el catálogo mayorista.</h4>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              Transformar una operación tradicional de suministro de productos frescos en una plataforma B2B escalable. El desafío radicaba en mantener la agilidad de los pedidos masivos conservando la frescura visual de la marca.
            </p>
            <div className="bg-surface-container-low p-6 sm:p-7 rounded-2xl border-l-4 border-secondary border-y border-r border-outline-variant/15">
              <p className="font-medium italic text-primary leading-relaxed">"Pasar de llamadas telefónicas a una interfaz No-code que centralice el inventario en tiempo real."</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-outline-variant"></span>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-on-surface-variant">Desarrollo</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-5">
              {[
                { icon: 'shopping_cart', title: 'Shopify No-code', desc: 'Arquitectura robusta sin complicaciones técnicas para el cliente final.' },
                { icon: 'brush', title: 'Assets Canva', desc: 'Diseño visual editorial optimizado para carga rápida y alta conversión.' },
                { icon: 'devices', title: 'UX Responsiva', desc: 'Experiencia impecable desde dispositivos móviles de campo hasta oficinas.' },
                { icon: 'auto_awesome', title: 'UI Limpia', desc: 'Minimalismo funcional que prioriza la legibilidad de productos y precios.' }
              ].map((item, i) => (
                <div
                  key={i}
                  className="bg-surface-container-lowest p-5 sm:p-6 rounded-2xl border border-outline-variant/20 hover:border-primary/30 hover:shadow-md transition-all duration-300"
                >
                  <span className="w-10 h-10 rounded-xl bg-surface-container flex items-center justify-center mb-4">
                    <span className="material-symbols-outlined text-primary text-xl">{item.icon}</span>
                  </span>
                  <h5 className="font-headline font-bold text-lg mb-2 text-primary">{item.title}</h5>
                  <p className="text-sm text-on-surface-variant leading-relaxed">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-6 lg:sticky lg:top-28"
        >
          <div className="relative group pb-6 sm:pb-8">
            <div className="pointer-events-none absolute -inset-2 sm:-inset-4 bg-surface-container-highest rounded-3xl blur-2xl group-hover:bg-secondary/20 transition-colors"></div>
            <div className="relative bg-white rounded-2xl shadow-2xl overflow-hidden border border-outline-variant/25 aspect-[4/3] w-full">
              <div className="bg-surface-container-high h-8 flex items-center px-4 gap-1.5 border-b border-outline-variant/20">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/60"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/60"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/60"></div>
              </div>
              <div className="p-0 overflow-hidden h-[calc(100%-2rem)] relative">
                <img loading="lazy" className="w-full h-full object-cover grayscale-[40%] group-hover:grayscale-0 transition-all duration-700" src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop" alt="Shopify Desktop" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent pointer-events-none"></div>
                <div className="absolute bottom-6 left-5 sm:bottom-8 sm:left-7 text-white max-w-[65%]">
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 backdrop-blur-md px-2.5 py-1 rounded">Samoy Nostrum</span>
                  <p className="text-xl sm:text-2xl font-headline font-bold mt-2">Plataforma Mayorista</p>
                </div>
              </div>
            </div>

            <div className="absolute bottom-0 right-2 sm:-right-2 md:-right-6 w-[40%] sm:w-[36%] md:w-2/5 aspect-[9/19.5] bg-slate-900 rounded-[1.75rem] sm:rounded-[2.25rem] p-1.5 sm:p-2 shadow-2xl border-2 sm:border-4 border-slate-800">
              <div className="relative h-full w-full rounded-[1.4rem] sm:rounded-[1.8rem] overflow-hidden bg-white">
                <div className="absolute top-0 inset-x-0 h-4 sm:h-5 bg-white z-10 flex justify-center">
                  <div className="w-12 sm:w-16 h-3 bg-slate-900 rounded-b-lg"></div>
                </div>
                <img loading="lazy" className="w-full h-full object-cover grayscale-[15%]" src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop" alt="Mobile App" />
                <div className="absolute bottom-2.5 sm:bottom-4 inset-x-2 sm:inset-x-3 py-2 sm:py-2.5 bg-white/95 backdrop-blur rounded-full shadow-lg flex items-center justify-center px-2">
                  <span className="font-bold text-[8px] sm:text-[10px] tracking-wider uppercase text-primary text-center leading-tight">Añadir al Carrito</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-12 sm:mt-16 flex flex-wrap gap-2.5">
            {['Shopify Core', 'B2B Engine', 'Liquid Custom', 'Canva Assets'].map(tag => (
              <span key={tag} className="px-4 py-2 bg-surface-container-lowest rounded-full text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30 text-primary">{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
