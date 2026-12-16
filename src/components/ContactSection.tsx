import { useState } from 'react';
import { motion } from 'motion/react';
import { portfolioContent } from '../data/portfolioContent';

export default function ContactSection() {
  const { contact } = portfolioContent;
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(contact.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback silencioso si el navegador bloquea el portapapeles
    }
  };

  return (
    <section id="contacto" className="scroll-mt-24">
      <div className="max-w-5xl mx-auto">
        <div className="mb-10 md:mb-12 max-w-2xl">
          <span className="inline-block px-3.5 py-1 rounded-full bg-secondary/25 text-primary border border-secondary/40 font-sans font-bold tracking-[0.16em] text-xs uppercase mb-4">
            {contact.eyebrow}
          </span>
          <h2 className="font-headline font-black text-4xl sm:text-5xl md:text-6xl tracking-tight text-primary leading-[1.02] mb-5">
            {contact.title}
            <span className="text-secondary">.</span>
          </h2>
          <p className="font-sans text-base sm:text-lg md:text-xl text-on-surface-variant leading-relaxed">
            {contact.body}
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-5">
          {/* Email principal */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="md:col-span-12 bg-primary text-on-primary rounded-3xl p-7 sm:p-9 shadow-lg flex flex-col md:flex-row md:items-center justify-between gap-6"
          >
            <div className="space-y-2 min-w-0">
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-white/70">
                Correo profesional
              </p>
              <a
                href={`mailto:${contact.email}`}
                className="font-headline font-bold text-xl sm:text-2xl md:text-3xl text-white hover:text-secondary transition-colors break-all inline-block"
              >
                {contact.email}
              </a>
            </div>

            <div className="flex flex-col sm:flex-row gap-3 shrink-0">
              <a
                href={`mailto:${contact.email}`}
                className="inline-flex items-center justify-center gap-2 bg-secondary text-primary px-6 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:brightness-95 transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  mail
                </span>
                Escribir correo
              </a>
              <button
                type="button"
                onClick={handleCopyEmail}
                className="cursor-pointer inline-flex items-center justify-center gap-2 bg-white/10 text-white border border-white/20 px-5 py-3.5 rounded-xl font-bold text-sm sm:text-base hover:bg-white/15 transition-all active:scale-95"
              >
                <span className="material-symbols-outlined text-lg" aria-hidden="true">
                  {copied ? 'check' : 'content_copy'}
                </span>
                {copied ? 'Correo copiado' : 'Copiar correo'}
              </button>
            </div>
          </motion.div>

          {/* Threads */}
          <motion.a
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            href={contact.threads.url}
            target="_blank"
            rel="noopener"
            className="md:col-span-6 group bg-surface-container-lowest p-7 sm:p-8 rounded-3xl border border-outline-variant/30 hover:border-primary hover:shadow-md transition-all flex flex-col justify-between gap-6 min-h-[148px]"
          >
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-primary text-3xl" aria-hidden="true">
                alternate_email
              </span>
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true">
                north_east
              </span>
            </div>
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">
                {contact.threads.label}
              </p>
              <p className="font-headline font-bold text-xl sm:text-2xl text-primary">
                {contact.threads.handle}
              </p>
            </div>
          </motion.a>

          {/* LinkedIn */}
          <motion.a
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.06 }}
            href={contact.linkedin.url}
            target="_blank"
            rel="noopener"
            className="md:col-span-6 group bg-surface-container-lowest p-7 sm:p-8 rounded-3xl border border-outline-variant/30 hover:border-primary hover:shadow-md transition-all flex flex-col justify-between gap-6 min-h-[148px]"
          >
            <div className="flex items-center justify-between">
              <span className="material-symbols-outlined text-primary text-3xl" aria-hidden="true">
                link
              </span>
              <span className="material-symbols-outlined text-on-surface-variant group-hover:text-primary group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" aria-hidden="true">
                north_east
              </span>
            </div>
            <div>
              <p className="font-sans text-xs font-bold uppercase tracking-widest text-on-surface-variant mb-1">
                {contact.linkedin.label}
              </p>
              <p className="font-headline font-bold text-xl sm:text-2xl text-primary">
                {contact.linkedin.handle}
              </p>
            </div>
          </motion.a>
        </div>
      </div>
    </section>
  );
}
