import '@fontsource-variable/hanken-grotesk';
import '@fontsource-variable/jetbrains-mono';

import { motion, useReducedMotion } from 'framer-motion';
import { Cloud, Globe, Puzzle, Server, Smartphone, type LucideIcon } from 'lucide-react';

import { Section } from '~/components/layout/section';
import { m } from '~/paraglide/messages';

type Service = {
  icon: LucideIcon;
  title: () => string;
  description: () => string;
  tags: Array<() => string>;
  // Drives the icon tile and card-top stripe gradient. Cycles through all
  // three living colors (brand/secondary/tertiary) so each gets real weight
  // in this grid, not just a two-way split.
  accent: 'brand' | 'secondary' | 'tertiary';
};

const SERVICES: Service[] = [
  {
    icon: Globe,
    title: () => m.service_web_title(),
    description: () => m.service_web_description(),
    tags: [() => m.service_web_tag_typescript()],
    accent: 'brand',
  },
  {
    icon: Smartphone,
    title: () => m.service_mobile_title(),
    description: () => m.service_mobile_description(),
    tags: [() => m.service_mobile_tag_react_native(), () => m.service_mobile_tag_expo()],
    accent: 'secondary',
  },
  {
    icon: Server,
    title: () => m.service_backend_title(),
    description: () => m.service_backend_description(),
    tags: [() => m.service_backend_tag_node(), () => m.service_backend_tag_django()],
    accent: 'tertiary',
  },
  {
    icon: Cloud,
    title: () => m.service_cloud_title(),
    description: () => m.service_cloud_description(),
    tags: [() => m.service_cloud_tag_aws(), () => m.service_cloud_tag_terraform()],
    accent: 'brand',
  },
  {
    icon: Puzzle,
    title: () => m.service_integrations_title(),
    description: () => m.service_integrations_description(),
    tags: [() => m.service_integrations_tag_rest(), () => m.service_integrations_tag_webhooks()],
    accent: 'secondary',
  },
];

const ACCENT_GRADIENT: Record<Service['accent'], string> = {
  brand: 'linear-gradient(135deg, var(--color-brand-400), var(--color-brand-500))',
  secondary: 'linear-gradient(135deg, var(--color-secondary-400), var(--color-secondary-500))',
  tertiary: 'linear-gradient(135deg, var(--color-tertiary-400), var(--color-tertiary-500))',
};

function Tag({ children }: { children: string }) {
  return (
    <span className="rounded-full bg-brand-200 px-2.5 py-1 font-label text-[10px] font-semibold tracking-wider text-brand-900 uppercase">
      {' '}
      {children}
    </span>
  );
}

export function Services() {
  const shouldReduceMotion = useReducedMotion();

  return (
    <Section
      id="services"
      eyebrow={m.services_eyebrow()}
      eyebrowClassName="font-label text-xs font-semibold tracking-wider text-brand-800"
      title={m.services_title()}
      titleClassName="font-hanken text-brand-900"
      className="relative overflow-hidden bg-brand-100"
      centered
    >
      {/* subtle color wash behind the title, same tones as the hero */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-x-0 top-0 -z-0 h-[28rem] opacity-40"
        style={{
          background:
            'radial-gradient(ellipse 60% 100% at 50% 0%, color-mix(in srgb, var(--color-brand-400) 20%, transparent), transparent 70%)',
        }}
      />

      <ul className="relative mt-20 grid gap-6 sm:grid-cols-2 lg:grid-cols-5 lg:gap-4">
        {SERVICES.map((service, index) => {
          const Icon = service.icon;

          return (
            <motion.li
              key={service.title()}
              initial={shouldReduceMotion ? undefined : { y: 20 }}
              whileInView={shouldReduceMotion ? undefined : { y: 0 }}
              viewport={{ once: true, amount: 0 }}
              transition={{ duration: 0.6, delay: index * 0.08, ease: 'easeOut' }}
              className="group overflow-hidden rounded-3xl border border-brand-200 bg-white transition-all duration-300 hover:-translate-y-1 hover:border-transparent hover:shadow-xl hover:shadow-brand-700/15"
            >
              {/* accent stripe at the top of the card */}
              <div
                aria-hidden
                className="h-2 w-full"
                style={{ background: ACCENT_GRADIENT[service.accent] }}
              />

              <div className="p-9 lg:p-10">
                <span
                  className="inline-flex h-16 w-16 items-center justify-center rounded-2xl text-white shadow-sm"
                  style={{ background: ACCENT_GRADIENT[service.accent] }}
                >
                  <Icon className="h-7 w-7" aria-hidden />
                </span>
                <h3 className="mt-7 font-hanken text-2xl font-semibold text-brand-900">
                  {service.title()}
                </h3>
                <p className="mt-3 text-base text-charcoal">{service.description()}</p>
                <div className="mt-7 flex flex-wrap gap-2">
                  {service.tags.map((tag) => (
                    <Tag key={tag()}>{tag()}</Tag>
                  ))}
                </div>
              </div>
            </motion.li>
          );
        })}
      </ul>
    </Section>
  );
}
