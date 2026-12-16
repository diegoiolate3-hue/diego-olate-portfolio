import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function MetricsSection() {
  const { metrics, metricsNote } = portfolioContent;

  return (
    <section id="cifras" aria-label="Cifras comprobables" className="scroll-mt-24">
      <div className="bg-surface-container-lowest border border-outline-variant/25 rounded-3xl p-6 sm:p-8 md:p-10 shadow-xs">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-8 pb-4 border-b border-outline-variant/20">
          <h2 className="font-headline font-bold text-lg sm:text-xl text-primary tracking-tight">
            Cifras comprobables
          </h2>
          <span className="font-sans text-xs font-semibold text-on-surface-variant">
            {metricsNote}
          </span>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 md:gap-8">
          {metrics.map((item, idx) => (
            <motion.div
              key={item.label}
              initial={{ opacity: 0, y: 12 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.05 }}
              className="p-4 sm:p-5 rounded-2xl bg-surface-container-low/70 border border-outline-variant/15"
            >
              <p className="font-headline font-black text-4xl sm:text-5xl text-primary tracking-tight tabular-nums mb-2">
                {item.value}
              </p>
              <p className="font-sans text-sm text-on-surface-variant leading-snug font-medium">
                {item.label}
              </p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
