import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/jetbrains-mono';

import { motion, useReducedMotion } from 'framer-motion';

import { Section } from '~/components/layout/section';
import { m } from '~/paraglide/messages';

type Pillar = {
  title: () => string;
  description: () => string;
  // Drives the hover-fill gradient on the numbered circle. Alternated so
  // orange shares real weight with blue across the four pillars.
  accent: 'brand' | 'flame';
};

const PILLARS: Pillar[] = [
  {
    title: () => m.ethos_pillar_rigor_title(),
    description: () => m.ethos_pillar_rigor_description(),
    accent: 'brand',
  },
  {
    title: () => m.ethos_pillar_ownership_title(),
    description: () => m.ethos_pillar_ownership_description(),
    accent: 'flame',
  },
  {
    title: () => m.ethos_pillar_nearshore_title(),
    description: () => m.ethos_pillar_nearshore_description(),
    accent: 'brand',
  },
  {
    title: () => m.ethos_pillar_pricing_title(),
    description: () => m.ethos_pillar_pricing_description(),
    accent: 'flame',
  },
];

const ACCENT_GRADIENT: Record<Pillar['accent'], string> = {
  brand: 'linear-gradient(135deg, var(--color-brand-400), var(--color-brand-500))',
  flame: 'linear-gradient(135deg, var(--color-flame-400), var(--color-flame-500))',
};

export function Ethos() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      id="ethos"
      eyebrow={m.ethos_eyebrow()}
      eyebrowClassName="font-label text-xs font-semibold tracking-wider text-brand-900 uppercase"
      title={m.ethos_title()}
      titleClassName="font-hanken text-brand-900"
      className="bg-brand-100"
      centered
    >
      <div className="relative mt-20">
        {/* line connecting the 4 pillars, desktop only. Runs blue to orange
            and back so both brand colors are visibly present, not just blue. */}
        <div
          aria-hidden
          className="absolute top-8 right-0 left-0 hidden h-px md:block"
          style={{
            background:
              'linear-gradient(90deg, var(--color-brand-500), var(--color-flame-500), var(--color-brand-500))',
          }}
        />

        <ul className="grid gap-12 md:grid-cols-4 md:gap-8">
          {PILLARS.map((pillar, index) => (
            <motion.li
              key={pillar.title()}
              initial={shouldReduceMotion ? undefined : { y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
              className="group relative flex flex-col items-center text-center md:items-start md:text-left"
            >
              {/* number: gradient-bordered circle, fills in on hover */}
              <span className="relative z-10 flex h-16 w-16 shrink-0 items-center justify-center rounded-full bg-brand-100 font-hanken text-lg font-bold text-brand-900 ring-2 ring-brand-700/25 transition-all duration-300 group-hover:text-white group-hover:ring-transparent">
                <span
                  aria-hidden
                  className="absolute inset-0 rounded-full opacity-0 transition-opacity duration-300 group-hover:opacity-100"
                  style={{ background: ACCENT_GRADIENT[pillar.accent] }}
                />
                <span className="relative">{String(index + 1).padStart(2, '0')}</span>
              </span>

              <h3 className="mt-6 font-hanken text-lg font-semibold text-brand-900">
                {pillar.title()}
              </h3>
              <p className="mt-2 text-charcoal">{pillar.description()}</p>
            </motion.li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
