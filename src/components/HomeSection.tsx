import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function HomeSection() {
  const navigate = useNavigate();
  return (
    <section id="home" className="relative pt-10 sm:pt-14 md:pt-20 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-end">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 z-10"
        >
          <h1 className="font-headline font-black text-5xl sm:text-6xl md:text-8xl leading-[0.95] tracking-tighter text-primary mb-6 md:mb-8">
            DIEGO OLATE<span className="text-secondary">.</span>
          </h1>
          <p className="font-sans text-lg sm:text-xl md:text-2xl leading-relaxed text-on-surface-variant max-w-2xl">
            Estratega digital con experiencia en retail. Combino creatividad visual y análisis de datos para generar contenido que conecta y convierte. De la idea al feed, y del clic a la venta.
          </p>
          <div className="mt-8 sm:mt-10 flex flex-wrap items-center gap-3 sm:gap-4">
            <button
              type="button"
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer bg-primary text-on-primary px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base flex items-center gap-2 hover:bg-primary/90 hover:-translate-y-0.5 transition-all active:scale-95 shadow-sm"
            >
              Ver Proyectos
              <span className="material-symbols-outlined text-lg">arrow_outward</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/portfolio-pdf')}
              className="cursor-pointer bg-secondary text-primary px-6 sm:px-7 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base flex items-center gap-2 hover:brightness-95 hover:-translate-y-0.5 transition-all active:scale-95 shadow-md shadow-secondary/25"
            >
              Descargar Portfolio (.PDF)
              <span className="material-symbols-outlined text-lg">picture_as_pdf</span>
            </button>
            <button
              type="button"
              onClick={() => navigate('/cv')}
              className="cursor-pointer bg-surface-container-lowest text-primary px-5 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base flex items-center gap-2 hover:bg-surface-container-low hover:border-primary/40 transition-all active:scale-95 border border-outline-variant/40"
            >
              CV .PDF
              <span className="material-symbols-outlined text-lg">badge</span>
            </button>
            <button
              type="button"
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="cursor-pointer bg-surface-container-lowest text-primary px-5 py-3.5 sm:py-4 rounded-xl font-bold text-sm sm:text-base border border-outline-variant/40 hover:bg-surface-container-low hover:border-primary/40 transition-all active:scale-95"
            >
              Contactar
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.94 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5 relative"
        >
          <div className="group aspect-[4/5] rounded-3xl overflow-hidden shadow-2xl relative border border-outline-variant/20 bg-surface-container">
            <img 
              alt="Diego Olate" 
              className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700" 
              src="/profile.png" 
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-6 sm:left-6 sm:right-6 glass-card p-4 sm:p-5 rounded-2xl shadow-lg">
              <p className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-on-surface-variant mb-1">Ubicación Actual</p>
              <p className="font-headline font-bold text-base sm:text-lg text-primary">Málaga, España</p>
            </div>
          </div>
          <div className="pointer-events-none absolute -top-4 right-0 w-28 h-28 bg-secondary/20 rounded-full blur-3xl"></div>
        </motion.div>
      </div>

      {/* Services Bento */}
      <div className="mt-24 md:mt-32">
        <div className="mb-12 md:mb-16">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.3em] text-on-surface-variant mb-4">Servicios Especializados</h2>
          <div className="h-1 w-24 bg-secondary rounded-full"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-surface-container-low border border-outline-variant/20 p-7 sm:p-8 md:p-12 hover:bg-surface-container hover:border-primary/25 transition-all duration-500"
          >
            <div className="flex flex-col h-full justify-between gap-10">
              <div className="flex justify-between items-start">
                <span className="w-12 h-12 rounded-2xl bg-white border border-outline-variant/20 flex items-center justify-center shadow-xs">
                  <span className="material-symbols-outlined text-3xl text-primary">hub</span>
                </span>
                <span className="font-sans text-xs font-bold bg-white px-3 py-1 rounded-full border border-outline-variant/30 text-primary">01</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-2xl sm:text-3xl mb-4 text-primary">Gestión Estratégica de Redes</h3>
                <p className="text-on-surface-variant text-base sm:text-lg max-w-md leading-relaxed">Instagram, TikTok, Meta Business. No solo publicamos contenido; construimos comunidades activas y optimizamos campañas de alto impacto.</p>
              </div>
              <div className="flex flex-wrap gap-2">
                <span className="px-3 py-1.5 bg-white border border-outline-variant/20 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-xs text-primary">Content Strategy</span>
                <span className="px-3 py-1.5 bg-white border border-outline-variant/20 rounded-full text-[10px] font-bold uppercase tracking-wider shadow-xs text-primary">Paid Media</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="bg-surface-container-lowest border border-outline-variant/20 p-7 sm:p-8 md:p-10 rounded-3xl hover:-translate-y-1 hover:shadow-lg transition-all duration-500 flex flex-col justify-between gap-8"
          >
            <div className="flex justify-between items-start">
              <span className="w-12 h-12 rounded-2xl bg-primary text-secondary flex items-center justify-center shadow-sm">
                <span className="material-symbols-outlined text-2xl">video_camera_front</span>
              </span>
              <span className="font-sans text-xs font-bold text-on-surface-variant bg-surface-container px-3 py-1 rounded-full">02</span>
            </div>
            <div>
              <h3 className="font-headline font-bold text-2xl mb-3 text-primary">Producción y Edición Audiovisual</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Grabación in situ con equipo profesional, edición dinámica en CapCut y diseño visual premium en Canva.</p>
            </div>
            <div className="w-full h-[1px] bg-outline-variant/25"></div>
            <ul className="space-y-2.5 text-sm font-semibold text-primary">
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-base text-accent-text">check_circle</span> Reels &amp; TikToks</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-base text-accent-text">check_circle</span> Storytelling Visual</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 bg-primary p-1 rounded-3xl shadow-sm"
          >
            <div className="bg-surface rounded-[calc(1.5rem-4px)] p-7 sm:p-10 md:p-14 flex flex-col md:flex-row items-center gap-10 md:gap-12">
              <div className="md:w-1/2">
                <span className="w-14 h-14 rounded-2xl bg-secondary/25 flex items-center justify-center mb-6">
                  <span className="material-symbols-outlined text-3xl text-primary">shopping_cart_checkout</span>
                </span>
                <h3 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight mb-5 text-primary">Desarrollo Web E-commerce</h3>
                <p className="text-on-surface-variant text-base sm:text-lg mb-8 leading-relaxed">
                  Shopify, Landing Pages, UI/UX. Diseñamos experiencias de compra sin fricciones. Convertimos tu presencia digital en una máquina de ventas automatizada y elegante.
                </p>
                <a className="inline-flex items-center gap-2 bg-secondary text-primary px-5 py-3 rounded-xl font-bold text-sm hover:gap-3.5 hover:brightness-95 transition-all shadow-sm" href="#work">
                  Ver casos de éxito
                  <span className="material-symbols-outlined text-lg">east</span>
                </a>
              </div>
              <div className="w-full md:w-1/2 grid grid-cols-2 gap-4">
                <div className="aspect-square bg-surface-container-high rounded-2xl sm:rounded-3xl overflow-hidden shadow-inner border border-outline-variant/20">
                  <img loading="lazy" alt="UI Design" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop"/>
                </div>
                <div className="aspect-square bg-surface-container-high rounded-2xl sm:rounded-3xl overflow-hidden shadow-inner border border-outline-variant/20 sm:mt-8">
                  <img loading="lazy" alt="Data Analytics" className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"/>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-20 md:mt-24 grid grid-cols-2 md:grid-cols-4 gap-6 md:gap-8 py-12 md:py-16 border-y border-outline-variant/25 md:divide-x md:divide-outline-variant/20">
        {[
          { value: '50+', label: 'Marcas Retail' },
          { value: '1M+', label: 'Alcance Orgánico' },
          { value: '150%', label: 'Avg. ROI Cliente' },
          { value: '24/7', label: 'Soporte Estratégico' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.94 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.08 }}
            className="text-center px-2"
          >
            <p className="font-headline font-black text-3xl sm:text-4xl text-primary mb-2 tabular-nums">{stat.value}</p>
            <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
