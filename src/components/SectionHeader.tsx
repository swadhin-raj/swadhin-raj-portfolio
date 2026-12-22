import { motion } from 'framer-motion';

interface SectionHeaderProps {
  index: string;
  eyebrow: string;
  title: string;
  subtitle: string;
  align?: 'left' | 'center';
}

export function SectionHeader({
  index,
  eyebrow,
  title,
  subtitle,
  align = 'left',
}: SectionHeaderProps) {
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.25 }}
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={isCentered ? 'mx-auto mb-12 max-w-2xl text-center' : 'mb-12 max-w-2xl'}
    >
      <div
        className={`mb-3 inline-flex items-center gap-2.5 rounded-full border border-[var(--border-subtle)] bg-[var(--bg-glass)] px-3.5 py-1 text-xs font-medium tracking-wider uppercase ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <span className="font-mono-tech text-[var(--accent-primary)]">{index}</span>
        <span className="h-1 w-1 rounded-full bg-[var(--accent-violet)]" aria-hidden="true" />
        <span className="font-mono-tech text-[var(--text-secondary)]">{eyebrow}</span>
      </div>

      <h2 className="font-display text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-4xl lg:text-[2.6rem] lg:leading-[1.12]">
        {title}
      </h2>

      <p className="mt-3 text-base leading-relaxed text-[var(--text-secondary)] sm:text-lg">
        {subtitle}
      </p>
    </motion.div>
  );
}
