import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function SectorsSection() {
  const { sectors } = portfolioContent;

  return (
    <section id="sectores" className="scroll-mt-24">
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-low border border-outline-variant/25 rounded-3xl p-7 sm:p-10 md:p-12"
      >
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
          {sectors.eyebrow}
        </span>

        <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-primary leading-[1.06] mb-5 max-w-3xl">
          {sectors.title}
        </h2>

        <p className="font-sans text-base sm:text-lg text-on-surface-variant leading-relaxed max-w-3xl mb-8">
          {sectors.body}
        </p>

        <div className="flex flex-wrap gap-2.5" aria-label="Sectores donde aplicar el sistema de contenido">
          {sectors.list.map((sector) => (
            <span
              key={sector}
              className="px-4 py-2.5 rounded-full bg-surface-container-lowest border border-outline-variant/35 font-sans text-sm font-bold text-primary shadow-xs"
            >
              {sector}
            </span>
          ))}
        </div>
      </motion.div>
    </section>
  );
}
