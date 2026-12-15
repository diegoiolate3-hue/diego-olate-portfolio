import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function WorkSection() {
  return (
    <section id="work" className="scroll-mt-24">
      <div className="mb-16 md:mb-24">
        <div className="inline-flex items-center gap-2 px-3 py-1 bg-secondary/20 text-on-surface rounded-full font-sans text-[10px] font-bold uppercase tracking-tighter mb-6">
          <span className="w-2 h-2 rounded-full bg-secondary animate-pulse"></span>
          Caso de Éxito
        </div>
        <h2 className="font-headline font-black text-5xl md:text-7xl lg:text-8xl tracking-tight text-primary leading-[0.9] mb-8">
          Samoy <br/> <span className="text-outline-variant">Nostrum</span>
        </h2>
        <p className="max-w-2xl text-lg md:text-xl text-on-surface-variant leading-relaxed mb-8">
          Liderando la transformación digital para el mayorista líder. Gestión integral de ecosistemas digitales y despliegue de soluciones de comercio electrónico.
        </p>
        <div className="flex flex-col sm:flex-row gap-4">
          <Link to="/samoy-nostrum" className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-xl hover:bg-primary/90 transition-colors text-center">
            Ver Caso Samoy Nostrum
          </Link>
          <Link to="/impacto-medible" className="bg-surface-container-highest text-primary font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-xl hover:bg-surface-container-high transition-colors text-center border border-outline-variant/20">
            Ver Dashboard Impacto
          </Link>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-24 items-start">
        <div className="lg:col-span-6 space-y-16">
          <motion.div 
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-outline-variant"></span>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-outline">El Reto</h3>
            </div>
            <h4 className="font-headline text-3xl font-bold mb-6 tracking-tight">Digitalizar el catálogo mayorista.</h4>
            <p className="text-on-surface-variant leading-relaxed mb-6">
              Transformar una operación tradicional de suministro de productos frescos en una plataforma B2B escalable. El desafío radicaba en mantener la agilidad de los pedidos masivos conservando la frescura visual de la marca.
            </p>
            <div className="bg-surface-container-low p-8 rounded-xl border-l-4 border-secondary">
              <p className="font-medium italic text-primary">"Pasar de llamadas telefónicas a una interfaz No-code que centralice el inventario en tiempo real."</p>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <div className="flex items-center gap-4 mb-6">
              <span className="w-12 h-[1px] bg-outline-variant"></span>
              <h3 className="font-sans text-xs font-bold uppercase tracking-[0.2em] text-outline">Desarrollo</h3>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
              {[
                { icon: 'shopping_cart', title: 'Shopify No-code', desc: 'Arquitectura robusta sin complicaciones técnicas para el cliente final.' },
                { icon: 'brush', title: 'Assets Canva', desc: 'Diseño visual editorial optimizado para carga rápida y alta conversión.' },
                { icon: 'devices', title: 'UX Responsiva', desc: 'Experiencia impecable desde dispositivos móviles de campo hasta oficinas.' },
                { icon: 'auto_awesome', title: 'UI Limpia', desc: 'Minimalismo funcional que prioriza la legibilidad de productos y precios.' }
              ].map((item, i) => (
                <div key={i}>
                  <span className="material-symbols-outlined text-primary mb-4 text-3xl">{item.icon}</span>
                  <h5 className="font-headline font-bold text-lg mb-2">{item.title}</h5>
                  <p className="text-sm text-on-surface-variant">{item.desc}</p>
                </div>
              ))}
            </div>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-6 sticky top-32"
        >
          <div className="relative group">
            <div className="absolute -inset-4 bg-surface-container-highest rounded-[2rem] blur-2xl group-hover:bg-secondary/20 transition-colors"></div>
            <div className="relative bg-white rounded-xl shadow-2xl overflow-hidden border border-outline-variant/20 aspect-[4/3] w-full">
              <div className="bg-surface-container-high h-8 flex items-center px-4 gap-1.5">
                <div className="w-2.5 h-2.5 rounded-full bg-red-400/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-yellow-400/50"></div>
                <div className="w-2.5 h-2.5 rounded-full bg-green-400/50"></div>
              </div>
              <div className="p-0 overflow-hidden h-full relative">
                <img className="w-full h-full object-cover grayscale-[50%] group-hover:grayscale-0 transition-all duration-700" src="https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?q=80&w=1000&auto=format&fit=crop" alt="Shopify Desktop" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent pointer-events-none"></div>
                <div className="absolute bottom-12 left-8 text-white">
                  <span className="text-[10px] uppercase font-bold tracking-widest bg-white/20 backdrop-blur-md px-2 py-1 rounded">Samoy Nostrum</span>
                  <p className="text-2xl font-headline font-bold mt-2">Plataforma Mayorista</p>
                </div>
              </div>
            </div>
            
            <div className="absolute -bottom-12 -right-6 md:-right-12 w-1/2 md:w-2/5 aspect-[9/19.5] bg-slate-900 rounded-[2.5rem] p-2.5 shadow-2xl border-4 border-slate-800">
              <div className="relative h-full w-full rounded-[2rem] overflow-hidden bg-white">
                <div className="absolute top-0 inset-x-0 h-6 bg-white z-10 flex justify-center">
                  <div className="w-20 h-4 bg-slate-900 rounded-b-xl"></div>
                </div>
                <img className="w-full h-full object-cover grayscale-[20%]" src="https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=600&auto=format&fit=crop" alt="Mobile App" />
                <div className="absolute bottom-4 inset-x-4 h-12 bg-white/90 backdrop-blur rounded-full shadow-lg flex items-center justify-center">
                  <span className="font-bold text-[10px] tracking-widest uppercase text-primary">Añadir al Carrito</span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-20 flex flex-wrap gap-3">
            {['Shopify Core', 'B2B Engine', 'Liquid Custom', 'Canva Assets'].map(tag => (
              <span key={tag} className="px-4 py-2 bg-surface-container rounded-full text-[10px] font-bold uppercase tracking-widest border border-outline-variant/30">{tag}</span>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
