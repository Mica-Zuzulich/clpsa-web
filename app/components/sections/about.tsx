import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/jetbrains-mono';

import { Check } from 'lucide-react';
import { motion, useReducedMotion } from 'framer-motion';

import { Section } from '~/components/layout/section';
import { m } from '~/paraglide/messages';

// Two of three accents are orange so it reads as a real secondary color
// here, not a single one-off highlight among blues.
const ACCENT_COLORS = [
  'var(--color-secondary-500)',
  'var(--color-brand-700)',
  'var(--color-secondary-600)',
];

const VALUES = [
  { title: () => m.about_value_1_title(), description: () => m.about_value_1_description() },
  { title: () => m.about_value_2_title(), description: () => m.about_value_2_description() },
  { title: () => m.about_value_3_title(), description: () => m.about_value_3_description() },
];

export function About() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      id="about"
      eyebrow={m.about_eyebrow()}
      eyebrowClassName="font-label text-sm font-semibold tracking-wider text-brand-800 uppercase"
      title={m.about_title()}
      titleClassName="font-hanken text-brand-900"
    >
      <div className="mt-12 grid gap-16 lg:grid-cols-[1.1fr_1fr] lg:gap-12">
        <motion.div
          className="space-y-6"
          initial={shouldReduceMotion ? undefined : { y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
        >
          <p className="font-hanken text-2xl leading-snug text-brand-900 sm:text-3xl">
            {m.about_body_1()}
          </p>
          <p className="max-w-md text-lg text-charcoal">{m.about_body_2()}</p>
        </motion.div>

        <ul className="space-y-4">
          {VALUES.map((value, index) => {
            const accent = ACCENT_COLORS[index % ACCENT_COLORS.length];
            return (
              <motion.li
                key={value.title()}
                initial={shouldReduceMotion ? undefined : { x: 20 }}
                whileInView={shouldReduceMotion ? undefined : { x: 0 }}
                viewport={{ once: true, amount: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1, ease: 'easeOut' }}
                className="flex gap-4 rounded-2xl border border-brand-200 bg-white p-6 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-lg hover:shadow-brand-700/10"
              >
                <span
                  className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full text-white"
                  style={{ backgroundColor: accent }}
                >
                  <Check className="h-4 w-4" aria-hidden />
                </span>
                <dl>
                  <div>
                    <dt className="font-hanken text-base font-semibold text-brand-900">
                      {value.title()}
                    </dt>
                    <dd className="mt-1 text-sm text-charcoal">{value.description()}</dd>
                  </div>
                </dl>
              </motion.li>
            );
          })}
        </ul>
      </div>
    </Section>
  );
}
