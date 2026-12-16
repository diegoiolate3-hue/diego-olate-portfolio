import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function SystemsSection() {
  const { systems } = portfolioContent;

  return (
    <section id="sistemas" className="scroll-mt-24">
      <div className="mb-10 md:mb-12 max-w-3xl">
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
          {systems.eyebrow}
        </span>
        <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-primary leading-[1.05]">
          {systems.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-8">
        {systems.cases.map((item, idx) => (
          <motion.article
            key={item.title}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="bg-surface-container-lowest rounded-3xl p-7 sm:p-8 border border-outline-variant/25 hover:border-primary/35 hover:shadow-md transition-all flex flex-col justify-between gap-6"
          >
            <div className="space-y-4">
              <div className="flex items-center justify-between gap-3">
                <span className="w-11 h-11 rounded-2xl bg-surface-container flex items-center justify-center text-primary shrink-0">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    {item.icon}
                  </span>
                </span>
                <span className="px-3 py-1 rounded-full bg-surface-container-low border border-outline-variant/30 font-sans text-xs font-bold text-on-surface-variant">
                  {item.badge}
                </span>
              </div>

              <h3 className="font-headline font-bold text-xl sm:text-2xl text-primary leading-snug">
                {item.title}
              </h3>

              <p className="font-sans text-base text-on-surface-variant leading-relaxed">
                {item.description}
              </p>
            </div>
          </motion.article>
        ))}
      </div>

      {/* Diagrama visual de 4 pasos del flujo de trabajo */}
      <motion.div
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-low border border-outline-variant/25 rounded-3xl p-6 sm:p-8"
      >
        <div className="flex items-center justify-between gap-4 mb-6">
          <h3 className="font-headline font-bold text-lg sm:text-xl text-primary">
            {systems.workflowHeading}
          </h3>
          <span className="hidden sm:inline-block font-sans text-xs font-bold uppercase tracking-wider text-on-surface-variant">
            4 fases conectadas
          </span>
        </div>

        <ol className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 relative">
          {systems.workflowSteps.map((phase, idx) => (
            <li
              key={phase.step}
              className="relative bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/30 flex flex-col justify-between gap-3"
            >
              <div className="flex items-center justify-between gap-2">
                <span className="inline-block px-2.5 py-1 rounded-lg bg-secondary/25 border border-secondary/40 font-sans text-xs font-extrabold text-primary tracking-wide">
                  {phase.step}
                </span>
                <span className="material-symbols-outlined text-xl text-primary" aria-hidden="true">
                  {phase.icon}
                </span>
              </div>

              <div>
                <h4 className="font-headline font-bold text-base text-primary mb-1.5 leading-snug">
                  {phase.title}
                </h4>
                <p className="font-sans text-sm text-on-surface-variant leading-relaxed">
                  {phase.description}
                </p>
              </div>

              {idx < systems.workflowSteps.length - 1 && (
                <span
                  aria-hidden="true"
                  className="hidden lg:flex absolute -right-3.5 top-1/2 -translate-y-1/2 z-10 w-6 h-6 rounded-full bg-primary text-secondary items-center justify-center shadow-xs"
                >
                  <span className="material-symbols-outlined text-sm">arrow_forward</span>
                </span>
              )}
            </li>
          ))}
        </ol>
      </motion.div>
    </section>
  );
}
