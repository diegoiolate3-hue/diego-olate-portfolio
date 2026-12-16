import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function CollaborationSection() {
  const { collaboration } = portfolioContent;

  const scrollToContact = () => {
    document.getElementById('contacto')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section id="trabajar-conmigo" className="scroll-mt-24">
      <div className="mb-10 md:mb-12 max-w-3xl">
        <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
          {collaboration.eyebrow}
        </span>
        <h2 className="font-headline font-black text-3xl sm:text-4xl md:text-5xl tracking-tight text-primary leading-[1.05]">
          {collaboration.title}
        </h2>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* En tu equipo */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="bg-primary text-on-primary rounded-3xl p-7 sm:p-9 md:p-10 shadow-lg flex flex-col justify-between gap-8"
        >
          <div className="space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-white/10 text-secondary font-sans text-xs font-bold uppercase tracking-wider">
              {collaboration.inHouse.badge}
            </span>
            <h3 className="font-headline font-black text-2xl sm:text-3xl text-white">
              {collaboration.inHouse.title}
            </h3>
            <p className="font-sans text-base sm:text-lg text-white/85 leading-relaxed">
              {collaboration.inHouse.body}
            </p>
          </div>

          <div>
            <a
              href={collaboration.inHouse.ctaHref}
              onClick={(e) => {
                e.preventDefault();
                scrollToContact();
              }}
              className="inline-flex items-center justify-center gap-2 bg-secondary text-primary px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:brightness-95 transition-all active:scale-95 w-full sm:w-auto"
            >
              {collaboration.inHouse.ctaLabel}
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </motion.article>

        {/* Como cliente */}
        <motion.article
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ delay: 0.08 }}
          className="bg-surface-container-lowest rounded-3xl p-7 sm:p-9 md:p-10 border border-outline-variant/30 shadow-xs flex flex-col justify-between gap-8"
        >
          <div className="space-y-5">
            <span className="inline-block px-3 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans text-xs font-bold uppercase tracking-wider">
              {collaboration.client.badge}
            </span>
            <h3 className="font-headline font-black text-2xl sm:text-3xl text-primary">
              {collaboration.client.title}
            </h3>
            <p className="font-sans text-base text-on-surface-variant leading-relaxed">
              {collaboration.client.intro}
            </p>
            <ul className="space-y-3.5 pt-1">
              {collaboration.client.bullets.map((bullet) => (
                <li key={bullet.title} className="flex items-start gap-3 text-base text-on-surface-variant leading-relaxed">
                  <span className="material-symbols-outlined text-accent-text text-xl shrink-0 mt-0.5" aria-hidden="true">
                    check_circle
                  </span>
                  <span>
                    <strong className="text-primary font-bold">{bullet.title}:</strong> {bullet.detail}
                  </span>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <a
              href={collaboration.client.ctaHref}
              onClick={(e) => {
                e.preventDefault();
                scrollToContact();
              }}
              className="inline-flex items-center justify-center gap-2 bg-primary text-on-primary px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-primary/90 transition-all active:scale-95 w-full sm:w-auto"
            >
              {collaboration.client.ctaLabel}
              <span className="material-symbols-outlined text-lg" aria-hidden="true">
                arrow_forward
              </span>
            </a>
          </div>
        </motion.article>
      </div>
    </section>
  );
}
