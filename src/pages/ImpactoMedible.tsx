import { motion } from 'motion/react';
import { Link } from 'react-router-dom';

export default function ImpactoMedible() {
  return (
    <main className="pt-24 pb-32 px-4 sm:px-6 max-w-4xl mx-auto space-y-12 bg-surface">
      <div className="flex flex-wrap justify-between items-center gap-4 mb-4">
        <Link
          to="/"
          className="inline-flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-on-surface-variant hover:text-primary transition-colors"
        >
          <span className="material-symbols-outlined text-base">arrow_back</span>
          Volver al Portfolio
        </Link>
        <Link
          to="/samoy-nostrum"
          className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-widest text-primary hover:opacity-75 transition-opacity"
        >
          Ver Caso Samoy Nostrum
          <span className="material-symbols-outlined text-base">arrow_forward</span>
        </Link>
      </div>

      <div>
        <div className="flex items-center gap-3 mb-6">
          <span className="w-10 h-[2px] bg-accent-text"></span>
          <span className="inline-block px-3 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 text-[10px] font-bold uppercase tracking-[0.2em] font-sans">
            Dashboard de Rendimiento
          </span>
        </div>
        <h1 className="text-5xl md:text-7xl font-black text-primary leading-[0.92] tracking-tight mb-6 font-headline">
          Impacto <br/> Medible<span className="text-secondary">.</span>
        </h1>
        <p className="text-lg sm:text-xl text-on-surface-variant leading-relaxed mb-10">
          En el último año he conseguido 4,7 millones de visualizaciones de vídeo en TikTok para contenido de supermercado mayorista, 23.000 visitas de perfil y más de 80.000 ‘me gusta’, 2.800 comentarios y 7.500 compartidos, generando tráfico constante desde la pestaña ‘Para ti’.
        </p>
      </div>

      <div className="space-y-6">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-[#0A0F1C] text-white p-7 sm:p-8 md:p-12 rounded-3xl shadow-xl"
        >
          <div className="flex justify-between items-start mb-8">
            <div className="w-14 h-14 sm:w-16 sm:h-16 rounded-2xl bg-white/10 text-white flex items-center justify-center shadow-sm backdrop-blur-md">
              <span className="material-symbols-outlined text-3xl">play_circle</span>
            </div>
            <span className="px-3 py-1 bg-[#A7F3D0] text-[#065F46] rounded-full text-[10px] font-bold uppercase tracking-widest">TikTok</span>
          </div>
          <h3 className="text-6xl sm:text-7xl md:text-8xl font-black font-headline mb-4 tabular-nums">4.7M</h3>
          <p className="text-sm md:text-base font-bold uppercase tracking-[0.1em] text-white/75">Visualizaciones de vídeos totales en 12 meses</p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-5 sm:gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-lowest p-7 sm:p-8 rounded-3xl shadow-xs border border-outline-variant/20"
          >
            <div className="mb-6">
              <span className="material-symbols-outlined text-4xl text-primary">account_circle</span>
            </div>
            <h3 className="text-5xl md:text-6xl font-black font-headline mb-2 text-primary tabular-nums">23K</h3>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">Visualizaciones de perfil</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-lowest p-7 sm:p-8 rounded-3xl shadow-xs border border-outline-variant/20"
          >
            <div className="mb-6">
              <span className="material-symbols-outlined text-4xl text-primary">favorite</span>
            </div>
            <h3 className="text-5xl md:text-6xl font-black font-headline mb-2 text-primary tabular-nums">80K</h3>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">"Me gusta"</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-lowest p-7 sm:p-8 rounded-3xl shadow-xs border border-outline-variant/20"
          >
            <div className="mb-6">
              <span className="material-symbols-outlined text-4xl text-primary">chat_bubble</span>
            </div>
            <h3 className="text-5xl md:text-6xl font-black font-headline mb-2 text-primary tabular-nums">2.8K</h3>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">Comentarios</p>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="bg-surface-container-lowest p-7 sm:p-8 rounded-3xl shadow-xs border border-outline-variant/20"
          >
            <div className="mb-6">
              <span className="material-symbols-outlined text-4xl text-primary">share</span>
            </div>
            <h3 className="text-5xl md:text-6xl font-black font-headline mb-2 text-primary tabular-nums">7.5K</h3>
            <p className="text-xs font-bold uppercase tracking-[0.1em] text-on-surface-variant">Veces compartido</p>
          </motion.div>
        </div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="relative mt-10 mb-8 md:mb-24"
        >
          <div className="bg-[#0A0F1C] rounded-3xl h-52 sm:h-64 w-full shadow-xl overflow-hidden relative">
            <div className="absolute inset-0 opacity-20 bg-[url('https://images.unsplash.com/photo-1611162617474-5b21e879e113?q=80&w=1000&auto=format&fit=crop')] bg-cover bg-center mix-blend-overlay"></div>
          </div>
          <div className="mt-4 md:mt-0 md:absolute md:-bottom-12 md:right-10 md:w-2/3 bg-[#856B1A] text-white p-7 sm:p-8 rounded-2xl shadow-2xl">
            <span className="material-symbols-outlined text-3xl mb-3">trending_up</span>
            <h3 className="text-xl sm:text-2xl font-bold font-headline leading-tight">Tráfico constante desde la pestaña 'Para ti'.</h3>
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center pt-6 md:pt-10"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-black font-headline tracking-tight mb-6 text-primary">Más que números, es influencia real.</h2>
          <p className="text-base sm:text-lg text-on-surface-variant leading-relaxed mb-10 max-w-2xl mx-auto">
            Nuestro enfoque no se limita a métricas de vanidad. Analizamos el comportamiento de cada segmento para asegurar que el contenido cumpla un objetivo de negocio tangible.
          </p>
        </motion.div>
      </div>
    </main>
  );
}
