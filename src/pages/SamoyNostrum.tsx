import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function SamoyNostrum() {
  return (
    <main className="pt-24 pb-32 px-4 sm:px-6 max-w-5xl mx-auto space-y-12">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Volver al Portfolio
        </Link>
        <Link
          to="/impacto-medible"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary hover:opacity-75 transition-opacity"
        >
          Ver Impacto Medible
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl overflow-hidden mb-8 shadow-lg border border-outline-variant/20"
      >
        <img 
          src="/samoy-nostrum-hero.png" 
          alt="Samoy Nostrum Hero" 
          className="w-full h-56 sm:h-72 md:h-80 object-cover"
        />
      </motion.div>

      <div>
        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/25 text-primary border border-secondary/40 text-[10px] font-bold tracking-widest uppercase mb-6 font-sans">Experiencia Destacada</span>
        <h1 className="text-5xl md:text-7xl font-black text-primary leading-[0.92] tracking-tight mb-6 font-headline">
          Samoy <br/> Nostrum<span className="text-secondary">.</span>
        </h1>
        <p className="text-lg md:text-xl text-on-surface-variant leading-relaxed mb-8 max-w-3xl">
          Liderando la transformación digital para el mayorista líder. Gestión integral de ecosistemas digitales y despliegue de soluciones de comercio electrónico.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 mb-8">
          <a href="https://linktr.ee/samoynostrum" target="_blank" rel="noopener noreferrer" className="bg-primary text-on-primary font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-xl hover:bg-primary/90 transition-colors text-center">
            Visitar Samoy Nostrum
          </a>
          <Link to="/impacto-medible" className="bg-surface-container-highest text-primary font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-xl hover:bg-surface-container-high transition-colors text-center border border-outline-variant/20">
            Ver Dashboard Impacto
          </Link>
        </div>

        <div className="flex flex-wrap gap-6 text-sm text-on-surface-variant font-medium border-b border-outline-variant/20 pb-8">
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">calendar_today</span>
            <span>Abril 2025 - Actualidad</span>
          </div>
          <div className="w-px h-5 bg-outline-variant/30 hidden md:block"></div>
          <div className="flex items-center gap-2">
            <span className="material-symbols-outlined">location_on</span>
            <span>Supermercado Mayorista</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface-container-lowest p-7 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-full bg-surface-container flex items-center justify-center shadow-xs">
                <span className="material-symbols-outlined text-primary">campaign</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant">Estrategia 360°</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-headline mb-4 text-primary">Gestión Omnicanal</h3>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              Dirección estratégica y operativa de Instagram, TikTok y optimización de visibilidad local en Google Maps para maximizar el tráfico físico y digital.
            </p>
          </div>
          <div className="flex flex-wrap gap-2">
            {['Instagram', 'TikTok', 'G-Maps'].map(tag => (
              <span key={tag} className="px-4 py-1.5 bg-surface-container rounded-full text-[10px] font-bold uppercase tracking-widest text-primary">{tag}</span>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0A0F1C] text-white p-7 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6">
              <span className="material-symbols-outlined">movie_creation</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-headline mb-4">Producción Visual</h3>
            <p className="text-white/75 leading-relaxed mb-8">
              Captura de contenido in-situ, edición profesional con CapCut y diseño editorial en Canva bajo identidad de marca corporativa.
            </p>
          </div>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-secondary w-[70%] rounded-full"></div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface-container-lowest p-7 sm:p-8 rounded-3xl shadow-sm border border-outline-variant/20 flex flex-col justify-between"
        >
          <div>
            <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center mb-6">
              <span className="material-symbols-outlined text-primary">show_chart</span>
            </div>
            <h3 className="text-2xl sm:text-3xl font-bold font-headline mb-4 text-primary">Data Driven</h3>
            <p className="text-on-surface-variant leading-relaxed mb-8">
              Análisis riguroso de métricas mensuales y optimización iterativa del engagement para mejorar el ROI digital.
            </p>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-headline text-primary tabular-nums">+24%</span>
            <span className="text-sm text-on-surface-variant italic">Eng. Rate</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0A0F1C] text-white p-7 sm:p-8 rounded-3xl shadow-xl flex flex-col justify-between"
        >
          <div>
            <div className="flex justify-between items-start mb-6">
              <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
                <span className="material-symbols-outlined">local_mall</span>
              </div>
              <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/60">E-commerce Engine</span>
            </div>
            <h3 className="text-3xl sm:text-4xl font-bold font-headline mb-5">Shopify Ecosystem</h3>
            <p className="text-[#4ADE80] leading-relaxed mb-8">
              Desarrollo e implementación técnica de la plataforma mayorista. Integración de pagos, gestión de inventario y optimización de conversión UX.
            </p>
          </div>
          <a
            href="https://linktr.ee/samoynostrum"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center justify-center gap-2 self-start bg-white text-primary font-bold text-xs uppercase tracking-widest py-4 px-7 rounded-xl hover:bg-secondary transition-colors"
          >
            Ver Plataforma
            <span className="material-symbols-outlined text-sm">arrow_outward</span>
          </a>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-lowest p-8 sm:p-10 rounded-3xl text-center shadow-sm border border-outline-variant/20 mt-12"
      >
        <span className="material-symbols-outlined text-accent-text text-5xl mb-6">format_quote</span>
        <p className="text-xl md:text-2xl font-bold font-headline leading-relaxed mb-10 text-primary">
          "Nuestra visión para Samoy es simplificar la compra mayorista a través de una experiencia digital de clase mundial, combinando la cercanía del retail con la eficiencia tecnológica."
        </p>
        <div className="flex justify-center mb-4">
          <div className="flex -space-x-4">
            <img loading="lazy" className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="Avatar" />
            <img loading="lazy" className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop" alt="Avatar" />
            <img loading="lazy" className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=100&auto=format&fit=crop" alt="Avatar" />
          </div>
        </div>
        <p className="font-bold text-sm text-primary">Equipo Estratégico</p>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-on-surface-variant mt-1">Colaboración Samoy x Curador</p>
      </motion.div>
    </main>
  );
}
