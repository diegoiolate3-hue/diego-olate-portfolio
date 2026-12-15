import { motion } from 'motion/react';

export default function ToolsSection() {
  return (
    <section id="tools" className="scroll-mt-24">
      <div className="mb-12 md:mb-16">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.18em] text-[11px] uppercase mb-5">
              Estrategia &amp; Operaciones
            </span>
            <h2 className="font-headline text-5xl sm:text-6xl md:text-7xl font-black tracking-tighter text-primary mb-6 leading-[0.92]">
              Mi Ecosistema <span className="text-on-surface-variant/65">Digital.</span>
            </h2>
            <p className="text-on-surface-variant text-base sm:text-lg max-w-lg leading-relaxed">
              Una selección curada de herramientas de alto rendimiento integradas para potenciar la presencia de marca, el comercio y la eficiencia creativa.
            </p>
          </div>
          <div className="flex gap-2" aria-hidden="true">
            <div className="w-12 h-1 bg-primary rounded-full"></div>
            <div className="w-4 h-1 bg-secondary rounded-full"></div>
            <div className="w-4 h-1 bg-outline-variant rounded-full"></div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
        {/* Canva */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="md:col-span-8 group relative overflow-hidden bg-surface-container-lowest rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg border border-outline-variant/25"
        >
          <div className="p-7 sm:p-8 md:p-12 h-full flex flex-col justify-between gap-8 min-h-[280px] md:min-h-[360px]">
            <div className="flex justify-between items-start">
              <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-secondary/25 border border-secondary/35 flex items-center justify-center">
                <span className="material-symbols-outlined text-primary text-3xl">polyline</span>
              </div>
              <span className="font-sans text-[10px] font-bold tracking-widest text-primary uppercase bg-surface-container-high px-3 py-1 rounded-full border border-outline-variant/20">Diseño Gráfico</span>
            </div>
            <div>
              <h3 className="font-headline text-3xl sm:text-4xl font-bold tracking-tight text-primary mb-3">Canva Pro</h3>
              <p className="text-on-surface-variant max-w-md mb-7 leading-relaxed">Estandarización visual y creación de activos de marca con flujos de trabajo colaborativos.</p>
              <a
                href="#work"
                onClick={(e) => {
                  e.preventDefault();
                  document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' });
                }}
                className="inline-flex items-center gap-2 bg-primary text-on-primary px-6 py-3 rounded-xl font-bold text-sm hover:bg-primary/90 transition-all active:scale-95"
              >
                Abrir Herramienta
                <span className="material-symbols-outlined text-sm">arrow_outward</span>
              </a>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-20 -bottom-20 w-80 h-80 bg-secondary/10 rounded-full blur-3xl group-hover:bg-secondary/20 transition-colors"></div>
        </motion.div>

        {/* CapCut */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.1 }}
          className="md:col-span-4 group bg-surface-container-low rounded-3xl transition-all duration-300 hover:bg-surface-container hover:-translate-y-0.5 border border-outline-variant/20"
        >
          <div className="p-7 sm:p-8 h-full flex flex-col justify-between gap-8">
            <div>
              <div className="w-12 h-12 rounded-xl bg-primary flex items-center justify-center mb-6">
                <span className="material-symbols-outlined text-on-primary">movie_edit</span>
              </div>
              <h3 className="font-headline text-2xl font-bold tracking-tight text-primary mb-2">CapCut</h3>
              <p className="text-sm text-on-surface-variant leading-relaxed">Edición de video de alto impacto para formatos verticales y storytelling dinámico.</p>
            </div>
            <div>
              <div className="flex -space-x-2">
                <div className="w-9 h-9 rounded-full bg-surface-container-highest border-2 border-surface flex items-center justify-center text-[10px] font-bold text-primary">4K</div>
                <div className="w-9 h-9 rounded-full bg-surface-container-highest border-2 border-surface flex items-center justify-center text-[10px] font-bold text-primary">HDR</div>
              </div>
            </div>
          </div>
        </motion.div>

        {/* IA */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="md:col-span-4 group relative overflow-hidden bg-primary rounded-3xl transition-all duration-300 hover:-translate-y-0.5 shadow-xl"
        >
          <div className="p-7 sm:p-8 h-full flex flex-col justify-between gap-8 text-on-primary">
            <div>
              <div className="flex justify-between items-center mb-6">
                <div className="w-12 h-12 rounded-xl bg-white/10 backdrop-blur-md flex items-center justify-center">
                  <span className="material-symbols-outlined text-secondary" style={{ fontVariationSettings: "'FILL' 1" }}>auto_awesome</span>
                </div>
                <span className="text-[10px] font-bold tracking-widest text-white/75 uppercase bg-white/10 px-2.5 py-1 rounded-full">IA</span>
              </div>
              <h3 className="font-headline text-2xl font-bold tracking-tight mb-2">Gemini</h3>
              <p className="text-sm text-white/80 leading-relaxed">Automatización de copywriting, análisis de datos y generación de insights estratégicos en tiempo real.</p>
            </div>
            <div className="p-4 bg-white/5 rounded-xl border border-white/15">
              <div className="flex items-center gap-3">
                <div className="w-2 h-2 rounded-full bg-secondary animate-pulse"></div>
                <span className="text-xs font-mono text-white/85">Status: Optimized</span>
              </div>
            </div>
          </div>
        </motion.div>

        {/* Meta Business */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.3 }}
          className="md:col-span-4 group bg-surface-container-lowest rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg border border-outline-variant/25"
        >
          <div className="p-7 sm:p-8 h-full flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-primary text-4xl">tactic</span>
            </div>
            <h3 className="font-headline text-xl font-bold text-primary mb-2">Meta Business</h3>
            <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold mb-4">Gestión Centralizada</p>
            <p className="text-sm text-on-surface-variant leading-relaxed">Administración multi-plataforma de campañas y engagement orgánico en FB e IG.</p>
          </div>
        </motion.div>

        {/* TikTok */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.4 }}
          className="md:col-span-4 group bg-surface-container-lowest rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg border border-outline-variant/25"
        >
          <div className="p-7 sm:p-8 h-full flex flex-col items-center text-center">
            <div className="w-20 h-20 rounded-full bg-surface-container flex items-center justify-center mb-6 group-hover:scale-105 transition-transform">
              <span className="material-symbols-outlined text-primary text-4xl">bolt</span>
            </div>
            <h3 className="font-headline text-xl font-bold text-primary mb-2">TikTok Creator</h3>
            <p className="text-xs text-on-surface-variant uppercase tracking-widest font-bold mb-4">Viralidad &amp; Tendencia</p>
            <p className="text-sm text-on-surface-variant leading-relaxed">Análisis de algoritmos y optimización de contenido para alcance masivo.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
