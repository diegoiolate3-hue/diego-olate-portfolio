import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function SkillsSection() {
  const { skills } = portfolioContent;
  const [primaryGroup, aiGroup, motionGroup, compactGroup] = skills.groups;

  return (
    <section id="habilidades" className="scroll-mt-24">
      <div className="mb-10 md:mb-12 max-w-3xl">
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
          {skills.eyebrow}
        </span>
        <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-primary leading-[1.05]">
          {skills.title}
        </h2>
      </div>

      <div className="space-y-5">
        {/* 1. Mayor protagonismo: Community management y contenido */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary text-on-primary rounded-3xl p-7 sm:p-9 md:p-10 shadow-lg"
        >
          <div className="flex items-center gap-3.5 mb-5">
            <span className="w-12 h-12 rounded-2xl bg-secondary text-primary flex items-center justify-center shrink-0">
              <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                {primaryGroup.icon}
              </span>
            </span>
            <h3 className="font-headline font-black text-2xl sm:text-3xl text-white">
              {primaryGroup.title}
            </h3>
          </div>
          <div className="flex flex-wrap gap-2.5">
            {primaryGroup.items.map((item) => (
              <span
                key={item}
                className="px-4 py-2 rounded-xl bg-white/12 border border-white/15 font-sans text-sm sm:text-base font-semibold text-white"
              >
                {item}
              </span>
            ))}
          </div>
        </motion.div>

        {/* 2 y 3. Automatización con IA y Motion graphics */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {[aiGroup, motionGroup].map((group, idx) => (
            <motion.div
              key={group.id}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.06 }}
              className="bg-surface-container-lowest rounded-3xl p-7 sm:p-8 border border-outline-variant/25 shadow-xs"
            >
              <div className="flex items-center gap-3 mb-5">
                <span className="w-10 h-10 rounded-xl bg-secondary/25 text-primary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-xl" aria-hidden="true">
                    {group.icon}
                  </span>
                </span>
                <h3 className="font-headline font-bold text-xl sm:text-2xl text-primary">
                  {group.title}
                </h3>
              </div>
              <div className="flex flex-wrap gap-2">
                {group.items.map((item) => (
                  <span
                    key={item}
                    className="px-3.5 py-1.5 rounded-xl bg-surface-container-low border border-outline-variant/25 font-sans text-sm font-medium text-primary"
                  >
                    {item}
                  </span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* 4. Bloque secundario más compacto: Desarrollo y audio */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-surface-container-low rounded-2xl p-5 sm:p-6 border border-outline-variant/25"
        >
          <div className="flex flex-col sm:flex-row sm:items-center gap-3 sm:gap-5">
            <div className="flex items-center gap-2.5 shrink-0">
              <span className="material-symbols-outlined text-lg text-on-surface-variant" aria-hidden="true">
                {compactGroup.icon}
              </span>
              <h3 className="font-headline font-bold text-base text-primary">
                {compactGroup.title}
              </h3>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {compactGroup.items.map((item) => (
                <span
                  key={item}
                  className="px-2.5 py-1 rounded-lg bg-surface-container-lowest border border-outline-variant/25 font-sans text-xs font-medium text-on-surface-variant"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
