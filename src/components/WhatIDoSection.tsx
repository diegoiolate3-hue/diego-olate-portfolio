import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function WhatIDoSection() {
  const { whatIDo } = portfolioContent;

  return (
    <section id="que-hago" className="scroll-mt-24">
      <div className="mb-10 md:mb-14">
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
          {whatIDo.eyebrow}
        </span>
        <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-primary leading-[1.05] max-w-3xl">
          {whatIDo.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {whatIDo.blocks.map((block, idx) => (
          <motion.article
            key={block.number}
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: idx * 0.06 }}
            className="bg-surface-container-lowest rounded-3xl p-7 sm:p-8 md:p-9 border border-outline-variant/25 hover:border-primary/35 hover:shadow-md transition-all flex flex-col justify-between gap-7"
          >
            <div className="space-y-5">
              <div className="flex items-center justify-between gap-4">
                <span className="w-12 h-12 rounded-2xl bg-primary text-secondary flex items-center justify-center shrink-0">
                  <span className="material-symbols-outlined text-2xl" aria-hidden="true">
                    {block.icon}
                  </span>
                </span>
                <span className="font-sans text-xs font-bold px-3 py-1 rounded-full bg-surface-container text-primary">
                  {block.number}
                </span>
              </div>

              <div>
                <h3 className="font-headline font-bold text-2xl text-primary mb-3 leading-snug">
                  {block.title}
                </h3>
                <p className="font-sans text-base text-on-surface-variant leading-relaxed">
                  {block.description}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-2 pt-2 border-t border-outline-variant/20">
              {block.tags.map((tag) => (
                <span
                  key={tag}
                  className="px-3 py-1.5 rounded-full bg-surface-container-low border border-outline-variant/25 font-sans text-xs font-semibold text-primary"
                >
                  {tag}
                </span>
              ))}
            </div>
          </motion.article>
        ))}
      </div>
    </section>
  );
}
