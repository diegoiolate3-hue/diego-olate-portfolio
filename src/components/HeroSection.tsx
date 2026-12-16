import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function HeroSection() {
  const { hero } = portfolioContent;

  const scrollToHash = (href: string) => {
    const id = href.replace('#', '');
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="inicio" className="pt-8 sm:pt-12 md:pt-16 scroll-mt-24">
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45 }}
          className="lg:col-span-7 space-y-6"
        >
          <p className="inline-block px-3.5 py-1.5 rounded-full bg-secondary/25 border border-secondary/45 text-primary font-sans text-xs sm:text-sm font-bold tracking-tight">
            {hero.subtitle}
          </p>

          <h1 className="font-headline font-black text-5xl sm:text-6xl md:text-7xl lg:text-8xl leading-[0.95] tracking-tighter text-primary">
            {hero.name}
            <span className="text-secondary">.</span>
          </h1>

          <p className="font-sans text-base sm:text-lg md:text-xl leading-relaxed text-on-surface-variant max-w-2xl">
            {hero.body}
          </p>

          <p className="font-sans text-xs sm:text-sm font-semibold text-on-surface bg-surface-container-low border border-outline-variant/25 rounded-2xl px-4 py-3 inline-block leading-relaxed">
            {hero.metaLine}
          </p>

          <div className="pt-2 flex flex-col sm:flex-row flex-wrap gap-3 sm:gap-4">
            <a
              href={hero.primaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToHash(hero.primaryCta.href);
              }}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-7 py-4 rounded-xl font-bold text-sm sm:text-base hover:bg-primary/90 hover:-translate-y-0.5 transition-all active:scale-95 shadow-sm"
            >
              {hero.primaryCta.label}
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_downward
              </span>
            </a>
            <a
              href={hero.secondaryCta.href}
              onClick={(e) => {
                e.preventDefault();
                scrollToHash(hero.secondaryCta.href);
              }}
              className="inline-flex items-center justify-center gap-2 bg-secondary text-primary px-7 py-4 rounded-xl font-bold text-sm sm:text-base hover:brightness-95 hover:-translate-y-0.5 transition-all active:scale-95 shadow-sm"
            >
              {hero.secondaryCta.label}
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.08 }}
          className="lg:col-span-5 relative"
        >
          <div className="group aspect-[4/5] max-w-md mx-auto lg:max-w-none rounded-3xl overflow-hidden shadow-xl relative border border-outline-variant/25 bg-surface-container">
            <img
              src={hero.photo.src}
              alt={hero.photo.alt}
              className="w-full h-full object-cover group-hover:scale-[1.02] transition-transform duration-700"
            />
            <div className="absolute bottom-4 left-4 right-4 sm:bottom-5 sm:left-5 sm:right-5 glass-card p-4 sm:p-5 rounded-2xl shadow-md">
              <p className="text-[11px] font-sans font-bold uppercase tracking-[0.16em] text-on-surface-variant mb-0.5">
                {hero.photo.locationLabel}
              </p>
              <p className="font-headline font-bold text-base sm:text-lg text-primary">
                {hero.photo.locationValue}
              </p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
