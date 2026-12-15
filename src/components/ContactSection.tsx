import { motion } from 'motion/react';

export default function ContactSection() {
  return (
    <section id="contact" className="scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-12 md:mb-16">
          <span className="inline-block px-4 py-1.5 rounded-full bg-secondary/25 text-primary border border-secondary/40 text-xs font-bold tracking-widest uppercase mb-6 font-sans">Hablemos</span>
          <h2 className="text-4xl sm:text-5xl lg:text-7xl font-black text-primary leading-[1.08] tracking-tight mb-6 md:mb-8 font-headline">
            Hablemos de tu proyecto!
          </h2>
          <p className="text-lg sm:text-xl text-on-surface-variant font-sans leading-relaxed max-w-2xl mx-auto">
            Disponible para proyectos en remoto y presenciales en Málaga. Busco colaborar en ideas que desafíen lo convencional.
          </p>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 sm:gap-5">
          <a href="mailto:diegoiolate3@gmail.com" className="group bg-surface-container-lowest p-7 sm:p-8 rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/30 shadow-xs border border-outline-variant/25 flex flex-col justify-between min-h-[168px]">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-primary text-3xl">mail</span>
              <span className="material-symbols-outlined text-outline group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">north_east</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">Correo</p>
              <p className="text-base sm:text-lg font-bold text-primary break-all sm:break-normal">diegoiolate3@gmail.com</p>
            </div>
          </a>
          
          <a href="https://wa.me/34674250674" target="_blank" rel="noopener noreferrer" className="group bg-surface-container-low p-7 sm:p-8 rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/30 border border-outline-variant/20 flex flex-col justify-between min-h-[168px]">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-primary text-3xl">chat</span>
              <span className="material-symbols-outlined text-outline group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">north_east</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">WhatsApp</p>
              <p className="text-lg sm:text-xl font-bold text-primary">674 250 674</p>
            </div>
          </a>
          
          <a href="https://linkedin.com/in/diego-olate" target="_blank" rel="noopener noreferrer" className="group bg-primary text-on-primary p-7 sm:p-8 rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-xl flex flex-col justify-between min-h-[168px]">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-secondary text-3xl">link</span>
              <span className="material-symbols-outlined text-on-primary/60 group-hover:text-on-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">north_east</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-on-primary/75 mb-1">Conecta en LinkedIn</p>
              <p className="text-xl sm:text-2xl font-bold">diego-olate</p>
            </div>
          </a>

          <a href="https://threads.net/@diegoiolate3" target="_blank" rel="noopener noreferrer" className="group bg-surface-container-high p-7 sm:p-8 rounded-3xl transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:border-primary/30 border border-outline-variant/25 flex flex-col justify-between min-h-[168px]">
            <div className="flex justify-between items-start">
              <span className="material-symbols-outlined text-primary text-3xl">alternate_email</span>
              <span className="material-symbols-outlined text-outline group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all">north_east</span>
            </div>
            <div>
              <p className="text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">Sígueme en Threads</p>
              <p className="text-xl sm:text-2xl font-bold text-primary">@diegoiolate3</p>
            </div>
          </a>
        </div>
      </div>
    </section>
  );
}
