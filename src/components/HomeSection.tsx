import { motion } from 'motion/react';
import { useNavigate } from 'react-router-dom';

export default function HomeSection() {
  const navigate = useNavigate();
  return (
    <section id="home" className="relative overflow-hidden pt-16 md:pt-24 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-7 z-10"
        >
          <h1 className="font-headline font-black text-6xl md:text-8xl tracking-tighter text-primary mb-8">
            DIEGO OLATE<span className="text-secondary">.</span>
          </h1>
          <p className="font-sans text-xl md:text-2xl leading-relaxed text-on-surface-variant max-w-2xl">
            Estratega digital con experiencia en retail. Combino creatividad visual y análisis de datos para generar contenido que conecta y convierte. De la idea al feed, y del clic a la venta.
          </p>
          <div className="mt-12 flex flex-wrap gap-4">
            <button 
              onClick={() => document.getElementById('work')?.scrollIntoView({ behavior: 'smooth' })}
              className="bg-primary text-on-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95">
              Ver Proyectos
              <span className="material-symbols-outlined">arrow_outward</span>
            </button>
            <button 
              onClick={() => navigate('/portfolio-pdf')}
              className="bg-secondary text-primary px-8 py-4 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 shadow-lg shadow-secondary/20">
              Descargar Portfolio (.PDF)
              <span className="material-symbols-outlined">picture_as_pdf</span>
            </button>
            <button 
              onClick={() => navigate('/cv')}
              className="bg-surface-container-high text-primary px-6 py-4 rounded-xl font-bold flex items-center gap-2 hover:opacity-90 transition-all active:scale-95 border border-outline-variant/20">
              CV .PDF
              <span className="material-symbols-outlined">badge</span>
            </button>
            <button 
              onClick={() => document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' })}
              className="px-6 py-4 rounded-xl font-bold border border-outline-variant hover:bg-surface-container-low transition-all">
              Contactar
            </button>
          </div>
        </motion.div>
        
        <motion.div 
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          className="lg:col-span-5 relative"
        >
          <div className="aspect-[4/5] rounded-[2rem] overflow-hidden shadow-2xl relative">
            <img 
              alt="Diego Olate" 
              className="w-full h-full object-cover transition-all duration-700" 
              src="/profile.png" 
            />
            <div className="absolute bottom-6 left-6 right-6 glass-card p-6 rounded-2xl">
              <p className="text-[10px] font-sans font-bold uppercase tracking-[0.2em] text-on-surface mb-2">Ubicación Actual</p>
              <p className="font-headline font-bold text-lg">Málaga, España</p>
            </div>
          </div>
          <div className="absolute -top-6 -right-6 w-32 h-32 bg-secondary/20 rounded-full blur-3xl"></div>
        </motion.div>
      </div>

      {/* Services Bento */}
      <div className="mt-32">
        <div className="mb-16">
          <h2 className="font-sans text-sm font-bold uppercase tracking-[0.3em] text-on-surface-variant mb-4">Servicios Especializados</h2>
          <div className="h-1 w-24 bg-secondary"></div>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-2 group relative overflow-hidden rounded-[2rem] bg-surface-container-low p-8 md:p-12 hover:bg-surface-container-high transition-all duration-500"
          >
            <div className="flex flex-col h-full justify-between gap-12">
              <div className="flex justify-between items-start">
                <span className="material-symbols-outlined text-4xl text-primary">hub</span>
                <span className="font-sans text-xs font-bold bg-white/50 px-3 py-1 rounded-full border border-outline-variant/30">01</span>
              </div>
              <div>
                <h3 className="font-headline font-bold text-3xl mb-4 group-hover:text-primary transition-colors">Gestión Estratégica de Redes</h3>
                <p className="text-on-surface-variant text-lg max-w-md">Instagram, TikTok, Meta Business. No solo publicamos contenido; construimos comunidades activas y optimizamos campañas de alto impacto.</p>
              </div>
              <div className="flex gap-2">
                <span className="px-3 py-1 bg-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">Content Strategy</span>
                <span className="px-3 py-1 bg-white rounded-full text-[10px] font-bold uppercase tracking-wider shadow-sm">Paid Media</span>
              </div>
            </div>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="glass-card border border-outline-variant/10 p-8 md:p-12 rounded-[2rem] hover:scale-[1.02] transition-transform duration-500 flex flex-col justify-between gap-8"
          >
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-4xl text-secondary">video_camera_front</span>
              <span className="font-sans text-xs font-bold opacity-40">02</span>
            </div>
            <div>
              <h3 className="font-headline font-bold text-2xl mb-4">Producción y Edición Audiovisual</h3>
              <p className="text-on-surface-variant text-sm leading-relaxed">Grabación in situ con equipo profesional, edición dinámica en CapCut y diseño visual premium en Canva.</p>
            </div>
            <div className="w-full h-[1px] bg-outline-variant/20"></div>
            <ul className="space-y-2 text-sm font-medium">
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">check_circle</span> Reels & TikToks</li>
              <li className="flex items-center gap-2"><span className="material-symbols-outlined text-sm">check_circle</span> Storytelling Visual</li>
            </ul>
          </motion.div>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="md:col-span-3 bg-primary p-1 rounded-[2rem]"
          >
            <div className="bg-surface rounded-[1.9rem] p-8 md:p-16 flex flex-col md:flex-row items-center gap-12">
              <div className="md:w-1/2">
                <span className="material-symbols-outlined text-5xl text-primary mb-6">shopping_cart_checkout</span>
                <h3 className="font-headline font-black text-4xl md:text-5xl tracking-tight mb-6 text-black">Desarrollo Web E-commerce</h3>
                <p className="text-black text-lg mb-8 leading-relaxed">
                  Shopify, Landing Pages, UI/UX. Diseñamos experiencias de compra sin fricciones. Convertimos tu presencia digital en una máquina de ventas automatizada y elegante.
                </p>
                <a className="inline-flex items-center gap-2 text-secondary font-bold hover:gap-4 transition-all" href="#work">
                  Ver casos de éxito
                  <span className="material-symbols-outlined">east</span>
                </a>
              </div>
              <div className="md:w-1/2 grid grid-cols-2 gap-4">
                <div className="aspect-square bg-surface-container-high rounded-3xl overflow-hidden shadow-inner">
                  <img alt="UI Design" className="w-full h-full object-cover grayscale" src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop"/>
                </div>
                <div className="aspect-square bg-surface-container-high rounded-3xl overflow-hidden shadow-inner mt-8">
                  <img alt="Data Analytics" className="w-full h-full object-cover grayscale" src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?q=80&w=800&auto=format&fit=crop"/>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Stats */}
      <div className="mt-24 grid grid-cols-2 md:grid-cols-4 gap-8 py-16 border-y border-outline-variant/20">
        {[
          { value: '50+', label: 'Marcas Retail' },
          { value: '1M+', label: 'Alcance Orgánico' },
          { value: '150%', label: 'Avg. ROI Cliente' },
          { value: '24/7', label: 'Soporte Estratégico' }
        ].map((stat, i) => (
          <motion.div 
            key={i}
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            transition={{ delay: i * 0.1 }}
            className="text-center"
          >
            <p className="font-headline font-black text-4xl text-primary mb-2">{stat.value}</p>
            <p className="font-sans text-[10px] font-bold uppercase tracking-widest text-on-surface-variant">{stat.label}</p>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
