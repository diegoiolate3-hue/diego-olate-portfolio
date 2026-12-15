import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function SamoyNostrum() {
  return (
    <main className="pt-24 pb-32 px-6 max-w-3xl mx-auto space-y-12">
      <div className="flex justify-between items-center mb-8">
        <Link to="/" className="flex items-center gap-2 cursor-pointer">
          <span className="material-symbols-outlined text-primary">grid_view</span>
          <span className="text-xl font-black text-primary tracking-tighter font-headline">CURADOR</span>
        </Link>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="rounded-3xl overflow-hidden mb-8 shadow-lg"
      >
        <img 
          src="/samoy-nostrum-hero.png" 
          alt="Samoy Nostrum Hero" 
          className="w-full h-64 object-cover"
        />
      </motion.div>

      <div>
        <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/20 text-on-surface text-[10px] font-bold tracking-widest uppercase mb-6 font-sans">Experiencia Destacada</span>
        <h1 className="text-5xl md:text-7xl font-black text-primary leading-[0.9] tracking-tight mb-6 font-headline">
          Samoy <br/> Nostrum<span className="text-secondary">.</span>
        </h1>
        <p className="text-lg text-on-surface-variant leading-relaxed mb-8">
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

      <div className="space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-full bg-white flex items-center justify-center shadow-sm">
              <span className="material-symbols-outlined text-primary">campaign</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline">Estrategia 360°</span>
          </div>
          <h3 className="text-3xl font-bold font-headline mb-4">Gestión Omnicanal</h3>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            Dirección estratégica y operativa de Instagram, TikTok y optimización de visibilidad local en Google Maps para maximizar el tráfico físico y digital.
          </p>
          <div className="flex flex-wrap gap-2">
            {['Instagram', 'TikTok', 'G-Maps'].map(tag => (
              <span key={tag} className="px-4 py-1.5 bg-white rounded-full text-[10px] font-bold uppercase tracking-widest shadow-sm">{tag}</span>
            ))}
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0A0F1C] text-white p-8 rounded-3xl shadow-xl"
        >
          <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center mb-6">
            <span className="material-symbols-outlined">movie_creation</span>
          </div>
          <h3 className="text-3xl font-bold font-headline mb-4">Producción Visual</h3>
          <p className="text-white/70 leading-relaxed mb-8">
            Captura de contenido in-situ, edición profesional con CapCut y diseño editorial en Canva bajo identidad de marca corporativa.
          </p>
          <div className="h-1.5 w-full bg-white/10 rounded-full overflow-hidden">
            <div className="h-full bg-secondary w-[70%] rounded-full"></div>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface-container-lowest p-8 rounded-3xl shadow-sm border border-outline-variant/10"
        >
          <div className="w-12 h-12 rounded-xl bg-surface-container flex items-center justify-center mb-6">
            <span className="material-symbols-outlined text-primary">show_chart</span>
          </div>
          <h3 className="text-3xl font-bold font-headline mb-4">Data Driven</h3>
          <p className="text-on-surface-variant leading-relaxed mb-8">
            Análisis riguroso de métricas mensuales y optimización iterativa del engagement para mejorar el ROI digital.
          </p>
          <div className="flex items-baseline gap-2">
            <span className="text-4xl font-black font-headline">+24%</span>
            <span className="text-sm text-outline italic">Eng. Rate</span>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0A0F1C] text-white p-8 rounded-3xl shadow-xl"
        >
          <div className="flex justify-between items-start mb-6">
            <div className="w-12 h-12 rounded-full bg-white/10 flex items-center justify-center">
              <span className="material-symbols-outlined">local_mall</span>
            </div>
            <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-white/50">E-commerce Engine</span>
          </div>
          <h3 className="text-4xl font-bold font-headline mb-6">Shopify Ecosystem</h3>
          <p className="text-[#4ADE80] leading-relaxed mb-8">
            Desarrollo e implementación técnica de la plataforma mayorista. Integración de pagos, gestión de inventario y optimización de conversión UX.
          </p>
          <button className="bg-white text-primary font-bold text-xs uppercase tracking-widest py-4 px-8 rounded-xl hover:bg-surface-container transition-colors">
            Ver Plataforma
          </button>
        </motion.div>
      </div>

      <motion.div 
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-lowest p-10 rounded-3xl text-center shadow-sm border border-outline-variant/10 mt-12"
      >
        <span className="material-symbols-outlined text-secondary text-5xl mb-6">format_quote</span>
        <p className="text-xl md:text-2xl font-bold font-headline leading-relaxed mb-10">
          "Nuestra visión para Samoy es simplificar la compra mayorista a través de una experiencia digital de clase mundial, combinando la cercanía del retail con la eficiencia tecnológica."
        </p>
        <div className="flex justify-center mb-4">
          <div className="flex -space-x-4">
            <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?q=80&w=100&auto=format&fit=crop" alt="Avatar" />
            <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1599566150163-29194dcaad36?q=80&w=100&auto=format&fit=crop" alt="Avatar" />
            <img className="w-12 h-12 rounded-full border-2 border-white object-cover" src="https://images.unsplash.com/photo-1527980965255-d3b416303d12?q=80&w=100&auto=format&fit=crop" alt="Avatar" />
          </div>
        </div>
        <p className="font-bold text-sm">Equipo Estratégico</p>
        <p className="text-[10px] font-bold uppercase tracking-[0.2em] text-outline mt-1">Colaboración Samoy x Curador</p>
      </motion.div>
    </main>
  );
}
