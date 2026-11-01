import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/jetbrains-mono';

import { motion, useReducedMotion } from 'framer-motion';

import { ContactForm } from '~/components/sections/contact-form';
import { Section } from '~/components/layout/section';
import { m } from '~/paraglide/messages';

export function Contact() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      id="contact"
      eyebrow={m.contact_eyebrow()}
      eyebrowClassName="font-label text-sm font-semibold tracking-wider text-brand-900 uppercase"
      title={m.contact_title()}
      titleClassName="font-hanken text-brand-900"
      className="bg-brand-100"
    >
      <div className="mt-12 grid gap-12 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={shouldReduceMotion ? undefined : { y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.7, ease: 'easeOut' }}
          className="lg:pt-2"
        >
          <p className="max-w-md text-lg text-charcoal">{m.contact_subtitle()}</p>
          <p className="mt-6 max-w-md text-sm text-charcoal">{m.contact_response_note()}</p>
        </motion.div>

        <motion.div
          initial={shouldReduceMotion ? undefined : { y: 20 }}
          whileInView={shouldReduceMotion ? undefined : { y: 0 }}
          viewport={{ once: true, amount: 0 }}
          transition={{ duration: 0.7, delay: 0.1, ease: 'easeOut' }}
        >
          <ContactForm />
        </motion.div>
      </div>
    </Section>
  );
}
