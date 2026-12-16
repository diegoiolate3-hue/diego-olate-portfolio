import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function ExperienceSection() {
  const { experience } = portfolioContent;

  return (
    <section id="experiencia" className="scroll-mt-24">
      <div className="mb-10 max-w-3xl">
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
          {experience.eyebrow}
        </span>
        <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-primary leading-[1.05]">
          {experience.title}
        </h2>
      </div>

      <motion.article
        initial={{ opacity: 0, y: 16 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="bg-surface-container-lowest rounded-3xl p-7 sm:p-9 md:p-10 border border-outline-variant/25 shadow-xs"
      >
        <div className="flex flex-col md:flex-row md:items-start justify-between gap-4 pb-6 mb-6 border-b border-outline-variant/25">
          <div>
            <h3 className="font-headline font-bold text-2xl text-primary leading-snug">
              {experience.role}
            </h3>
            <p className="font-sans text-base font-semibold text-on-surface-variant mt-1">
              {experience.company}
            </p>
          </div>
          <span className="self-start inline-block px-3.5 py-1.5 rounded-xl bg-secondary/25 border border-secondary/40 font-sans text-xs sm:text-sm font-bold text-primary">
            {experience.period}
          </span>
        </div>

        <ul className="space-y-3.5">
          {experience.bullets.map((bullet) => (
            <li key={bullet} className="flex items-start gap-3 text-base text-on-surface-variant leading-relaxed">
              <span className="w-2 h-2 rounded-full bg-accent-text shrink-0 mt-2.5" aria-hidden="true" />
              <span>{bullet}</span>
            </li>
          ))}
        </ul>
      </motion.article>
    </section>
  );
}
