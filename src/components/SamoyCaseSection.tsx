import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function SamoyCaseSection() {
  const { samoyCase } = portfolioContent;

  return (
    <section id="caso-samoy" className="scroll-mt-24">
      <div className="mb-10 md:mb-12 max-w-3xl">
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
          {samoyCase.eyebrow}
        </span>
        <h2 className="font-headline font-black text-3xl sm:text-5xl md:text-6xl tracking-tight text-primary leading-[1.02] mb-6">
          {samoyCase.title}
        </h2>
        <p className="font-sans text-base sm:text-lg md:text-xl text-on-surface-variant leading-relaxed">
          {samoyCase.intro}
        </p>
      </div>

      {/* Qué hago allí + Resultados */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 mb-10">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="lg:col-span-6 bg-surface-container-lowest rounded-3xl p-7 sm:p-8 border border-outline-variant/25"
        >
          <h3 className="font-headline font-bold text-xl sm:text-2xl text-primary mb-5">
            {samoyCase.tasksHeading}
          </h3>
          <ul className="space-y-3.5">
            {samoyCase.tasks.map((task) => (
              <li key={task} className="flex items-start gap-3 text-base text-on-surface-variant leading-relaxed">
                <span className="material-symbols-outlined text-accent-text text-xl shrink-0 mt-0.5" aria-hidden="true">
                  check_circle
                </span>
                <span>{task}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="lg:col-span-6 bg-primary text-on-primary rounded-3xl p-7 sm:p-8 shadow-lg"
        >
          <h3 className="font-headline font-bold text-xl sm:text-2xl text-white mb-5">
            {samoyCase.resultsHeading}
          </h3>
          <ul className="divide-y divide-white/15">
            {samoyCase.results.map((result) => (
              <li key={result.detail} className="py-3.5 first:pt-0 last:pb-0">
                <p className="font-sans text-xs font-bold uppercase tracking-wider text-white/70 mb-1">
                  {result.detail}
                </p>
                <p className="font-headline font-bold text-lg sm:text-xl text-secondary tabular-nums">
                  {result.highlight}
                </p>
              </li>
            ))}
          </ul>
        </motion.div>
      </div>

      {/* 3 tarjetas editoriales de escaparate con métricas reales y enlace directo */}
      <div>
        <h3 className="font-headline font-bold text-lg sm:text-xl text-primary mb-5">
          {samoyCase.showcasesHeading}
        </h3>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {samoyCase.showcases.map((card, idx) => (
            <motion.a
              key={card.id}
              href={card.url}
              target="_blank"
              rel="noopener"
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className={`group rounded-3xl p-6 sm:p-7 border transition-all duration-300 flex flex-col justify-between gap-6 hover:-translate-y-0.5 ${
                card.featured
                  ? 'bg-primary text-on-primary border-primary shadow-lg hover:shadow-xl'
                  : 'bg-surface-container-lowest text-primary border-outline-variant/30 hover:border-primary hover:shadow-md'
              }`}
            >
              <div className="space-y-4">
                <div className="flex items-center justify-between gap-3">
                  <span
                    className={`inline-flex items-center gap-1.5 px-3 py-1 rounded-full font-sans text-xs font-bold uppercase tracking-wider ${
                      card.featured
                        ? 'bg-secondary text-primary'
                        : 'bg-secondary/25 text-primary border border-secondary/40'
                    }`}
                  >
                    <span className="material-symbols-outlined text-sm" aria-hidden="true">
                      {card.icon}
                    </span>
                    {card.badge}
                  </span>
                  <span
                    className={`material-symbols-outlined text-xl transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 ${
                      card.featured ? 'text-white/75 group-hover:text-secondary' : 'text-on-surface-variant group-hover:text-primary'
                    }`}
                    aria-hidden="true"
                  >
                    north_east
                  </span>
                </div>

                <div>
                  <h4
                    className={`font-headline font-black text-xl sm:text-2xl tracking-tight mb-2 ${
                      card.featured ? 'text-white' : 'text-primary'
                    }`}
                  >
                    {card.title}
                  </h4>
                  <p
                    className={`font-sans text-sm sm:text-base font-bold leading-snug tabular-nums ${
                      card.featured ? 'text-secondary' : 'text-primary'
                    }`}
                  >
                    {card.metrics}
                  </p>
                </div>

                <div
                  className={`pt-4 border-t ${
                    card.featured ? 'border-white/15' : 'border-outline-variant/20'
                  }`}
                >
                  <p
                    className={`font-sans text-[11px] font-bold uppercase tracking-wider mb-1 ${
                      card.featured ? 'text-white/65' : 'text-on-surface-variant'
                    }`}
                  >
                    {card.focusLabel}
                  </p>
                  <p
                    className={`font-sans text-sm leading-relaxed ${
                      card.featured ? 'text-white/85' : 'text-on-surface-variant'
                    }`}
                  >
                    {card.focusDetail}
                  </p>
                </div>
              </div>

              <div className="pt-2">
                <span
                  className={`inline-flex items-center gap-2 font-sans text-sm font-bold ${
                    card.featured
                      ? 'text-white group-hover:text-secondary'
                      : 'text-primary'
                  } transition-colors`}
                >
                  {card.ctaLabel}
                  <span className="material-symbols-outlined text-base" aria-hidden="true">
                    arrow_forward
                  </span>
                </span>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
